import numpy as np
import tensorflow as tf
from tensorflow.keras import layers, models
import os

def generate_dummy_ecg_data(num_samples=1000, window_size=512):
    # Generate simple sine wave-based "ECG-like" signals for dummy training
    t = np.linspace(0, 2*np.pi, window_size)
    
    clean_data = []
    noisy_data = []
    
    for _ in range(num_samples):
        # Base signal (simulating heart rate variations)
        freq = np.random.uniform(0.8, 1.2)
        base_signal = np.sin(freq * t) + 0.5 * np.sin(2 * freq * t)
        
        # Add random peaks (QRS complexes)
        peak_idx = np.random.randint(100, 400)
        base_signal[peak_idx:peak_idx+20] += np.hanning(20) * 3
        
        # Add noise
        noise = np.random.normal(0, 0.2, window_size)
        noisy_signal = base_signal + noise
        
        clean_data.append(base_signal)
        noisy_data.append(noisy_signal)
        
    clean_data = np.array(clean_data)[..., np.newaxis]
    noisy_data = np.array(noisy_data)[..., np.newaxis]
    
    return clean_data, noisy_data

def build_autoencoder(window_size=512):
    input_img = layers.Input(shape=(window_size, 1))
    
    # Encoder
    x = layers.Conv1D(32, 3, activation='relu', padding='same')(input_img)
    x = layers.MaxPooling1D(2, padding='same')(x)
    x = layers.Conv1D(16, 3, activation='relu', padding='same')(x)
    encoded = layers.MaxPooling1D(2, padding='same')(x)

    # Decoder
    x = layers.Conv1D(16, 3, activation='relu', padding='same')(encoded)
    x = layers.UpSampling1D(2)(x)
    x = layers.Conv1D(32, 3, activation='relu', padding='same')(x)
    x = layers.UpSampling1D(2)(x)
    decoded = layers.Conv1D(1, 3, activation='linear', padding='same')(x)

    autoencoder = models.Model(input_img, decoded)
    autoencoder.compile(optimizer='adam', loss='mse')
    return autoencoder

if __name__ == "__main__":
    print("Generating dummy ECG data...")
    clean_data, noisy_data = generate_dummy_ecg_data(num_samples=1000)
    
    print("Building 1D CNN Autoencoder...")
    autoencoder = build_autoencoder()
    
    print("Training model on dummy data (this will be quick)...")
    autoencoder.fit(noisy_data, clean_data, epochs=5, batch_size=32, validation_split=0.1)
    
    model_path = os.path.join(os.path.dirname(__file__), "model.keras")
    autoencoder.save(model_path)
    print(f"Dummy model saved successfully to {model_path}!")
