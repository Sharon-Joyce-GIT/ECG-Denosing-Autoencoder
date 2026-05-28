import os
import uvicorn
from fastapi import FastAPI, File, UploadFile, Form, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
import numpy as np
import json

from preprocessing import process_csv_file, normalize_signal, add_noise, window_signal, reconstruct_signal
from model_loader import model_loader
from utils import calculate_mse, calculate_mae, calculate_snr_improvement
from train_dummy_model import generate_dummy_ecg_data

app = FastAPI(title="ECG Denoising API")

# Allow CORS for frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allows all origins, restrict in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("startup")
async def startup_event():
    # Attempt to load model on startup
    try:
        model_loader.load()
    except FileNotFoundError:
        print("Warning: Model file not found on startup. It will be created or must be loaded later.")

@app.get("/")
def read_root():
    return {"message": "Welcome to ECG Denoising API"}

@app.get("/api/sample")
def get_sample_data():
    """Returns a sample ECG signal."""
    # Generate a single dummy clean signal for testing
    clean_data, _ = generate_dummy_ecg_data(num_samples=1, window_size=512)
    signal = clean_data[0].flatten().tolist()
    return {"sample": signal}

@app.post("/api/denoise")
async def denoise_signal(
    file: UploadFile = File(None),
    use_sample: bool = Form(False),
    noise_types: str = Form("[]") # JSON string array of noise types
):
    try:
        # 1. Input Processing
        if use_sample:
            clean_data, _ = generate_dummy_ecg_data(num_samples=1, window_size=512)
            original_signal = clean_data[0].flatten().astype(np.float32)
        elif file:
            if not file.filename.endswith('.csv'):
                raise HTTPException(status_code=400, detail="Invalid file format. Please upload a CSV.")
            content = await file.read()
            original_signal = process_csv_file(content)
        else:
            raise HTTPException(status_code=400, detail="No file uploaded or sample requested.")

        if len(original_signal) < 512:
            raise HTTPException(status_code=400, detail="Signal too short. Minimum length is 512 samples.")

        # 2. Normalization
        normalized_signal = normalize_signal(original_signal)

        # 3. Noise Simulation
        try:
            noise_list = json.loads(noise_types)
        except json.JSONDecodeError:
            noise_list = []
            
        noisy_signal = add_noise(normalized_signal, noise_list)

        # 4. Model Prediction
        model = model_loader.load()
        
        # Windowing
        windows = window_signal(noisy_signal, window_size=512, stride=256)
        
        # Predict
        predicted_windows = model.predict(windows)
        
        # 5. Reconstruction
        denoised_signal = reconstruct_signal(predicted_windows, len(noisy_signal), window_size=512, stride=256)

        # 6. Metrics Calculation
        mse = calculate_mse(normalized_signal, denoised_signal)
        mae = calculate_mae(normalized_signal, denoised_signal)
        
        if noise_list:
            from utils import calculate_snr
            noise_before = noisy_signal - normalized_signal
            noise_after = denoised_signal - normalized_signal
            snr_before = calculate_snr(normalized_signal, noise_before)
            snr_after = calculate_snr(normalized_signal, noise_after)
            snr_imp = snr_after - snr_before
        else:
            snr_before = float('inf')
            snr_after = float('inf')
            snr_imp = 0.0

        # Noise level indicator based on SNR before
        if snr_before < 10:
            noise_level = "Very High"
        elif snr_before < 20:
            noise_level = "High"
        elif snr_before < 30:
            noise_level = "Medium"
        else:
            noise_level = "Low"

        # Signal Quality Score based on SNR after (mapping 0-40 dB to 0-100 score)
        if snr_after == float('inf'):
            sqs = 100
        else:
            sqs = max(0, min(100, int((snr_after / 40.0) * 100)))

        # Prepare response
        max_points = 2000
        original_out = original_signal[:max_points].tolist()
        noisy_out = noisy_signal[:max_points].tolist()
        denoised_out = denoised_signal[:max_points].tolist()

        return JSONResponse(content={
            "original": original_out,
            "noisy": noisy_out,
            "denoised": denoised_out,
            "metrics": {
                "mse": round(mse, 4),
                "mae": round(mae, 4),
                "snr_before": round(snr_before, 2) if snr_before != float('inf') else "inf",
                "snr_after": round(snr_after, 2) if snr_after != float('inf') else "inf",
                "snr_improvement": round(snr_imp, 2),
                "noise_level": noise_level,
                "signal_quality_score": sqs
            },
            "length": len(original_signal)
        })

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
