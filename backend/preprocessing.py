import numpy as np
import pandas as pd

def process_csv_file(file_content: bytes) -> np.ndarray:
    """Reads CSV content and extracts the first numeric column as the ECG signal."""
    from io import BytesIO
    df = pd.read_csv(BytesIO(file_content))
    
    # Try to find the first numeric column
    numeric_cols = df.select_dtypes(include=[np.number]).columns
    if len(numeric_cols) == 0:
        raise ValueError("No numeric columns found in the CSV.")
    
    signal = df[numeric_cols[0]].values
    
    # Clean: remove NaNs
    signal = signal[~np.isnan(signal)]
    
    # Convert to float32
    signal = signal.astype(np.float32)
    return signal

def normalize_signal(signal: np.ndarray) -> np.ndarray:
    """Applies standard normalization (signal - mean) / std."""
    mean = np.mean(signal)
    std = np.std(signal)
    if std == 0:
        return signal
    return (signal - mean) / std

def add_noise(signal: np.ndarray, noise_types: list) -> np.ndarray:
    """Simulates noise based on user selection."""
    noisy_signal = np.copy(signal)
    n = len(signal)
    t = np.linspace(0, n / 360, n)  # Assuming 360Hz sampling rate for simulation purposes

    if "gaussian" in noise_types:
        # Gaussian noise
        noise = np.random.normal(0, 0.2, n)
        noisy_signal += noise
        
    if "baseline_wander" in noise_types:
        # Low frequency sine wave
        bw = 0.5 * np.sin(2 * np.pi * 0.5 * t)
        noisy_signal += bw
        
    if "powerline" in noise_types:
        # 50Hz sine wave
        pl = 0.3 * np.sin(2 * np.pi * 50 * t)
        noisy_signal += pl
        
    return noisy_signal

def window_signal(signal: np.ndarray, window_size: int = 512, stride: int = 256):
    """Windows the signal into segments of window_size with given stride."""
    n = len(signal)
    if n < window_size:
        # Pad if signal is too short
        pad_width = window_size - n
        signal = np.pad(signal, (0, pad_width), 'constant', constant_values=0)
        n = len(signal)
        
    windows = []
    for i in range(0, n - window_size + 1, stride):
        windows.append(signal[i:i+window_size])
        
    return np.array(windows)[..., np.newaxis]

def reconstruct_signal(windows: np.ndarray, original_len: int, window_size: int = 512, stride: int = 256) -> np.ndarray:
    """Reconstructs the full signal from overlapping windows."""
    if windows.ndim == 3:
        windows = np.squeeze(windows, axis=-1)
    elif windows.ndim == 1:
        windows = np.expand_dims(windows, axis=0)
    
    reconstructed = np.zeros(original_len)
    counts = np.zeros(original_len)
    
    for i, window in enumerate(windows):
        start = i * stride
        end = start + window_size
        
        # If the window goes beyond the original length, we only take the relevant part
        if end > original_len:
            actual_end = original_len
            window_len = actual_end - start
            reconstructed[start:actual_end] += window[:window_len]
            counts[start:actual_end] += 1
        else:
            reconstructed[start:end] += window
            counts[start:end] += 1
            
    # Average the overlapping regions
    # Avoid division by zero
    counts[counts == 0] = 1
    reconstructed /= counts
    return reconstructed
