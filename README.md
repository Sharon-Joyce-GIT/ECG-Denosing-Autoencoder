# ECG Signal Denoising Autoencoder Dashboard

This is a complete full-stack AI project featuring a Deep Learning Based ECG Signal Denoising dashboard using a 1D CNN Autoencoder.

## Setup Instructions

### 1. Backend (FastAPI + Keras)

1. Navigate to the `backend` directory.
2. Create and activate a Python virtual environment:
   ```bash
   python -m venv venv
   # On Windows:
   venv\Scripts\activate
   # On macOS/Linux:
   source venv/bin/activate
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Generate the dummy model (required before starting the server):
   ```bash
   python train_dummy_model.py
   ```
   *Note: This will quickly train a basic 1D CNN on synthetic data and save `model.keras`. Replace this with your actual trained model later.*
5. Start the FastAPI server:
   ```bash
   uvicorn main:app --reload
   ```

### 2. Frontend (React + Vite)

1. Open a new terminal and navigate to the `frontend` directory.
2. Ensure you have Node.js and `npm` installed.
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```
5. Open your browser to the URL provided (usually `http://localhost:3000` or `http://localhost:5173`).

## Features
- **Upload CSV**: Upload your ECG signal data.
- **Sample Data**: Instantly generate sample data to test the dashboard.
- **Noise Simulation**: Toggle Gaussian, Baseline Wander, or Powerline noise.
- **Denoising Pipeline**: The backend runs the 1D CNN autoencoder and reconstructs the clean signal.
- **Interactive UI**: View original, noisy, and denoised signals side-by-side with Recharts.
- **Metrics**: Calculates MSE, MAE, and SNR Improvement automatically.
