import numpy as np

def calculate_mse(original: np.ndarray, denoised: np.ndarray) -> float:
    return float(np.mean((original - denoised) ** 2))

def calculate_mae(original: np.ndarray, denoised: np.ndarray) -> float:
    return float(np.mean(np.abs(original - denoised)))

def calculate_snr(signal: np.ndarray, noise: np.ndarray) -> float:
    power_signal = np.sum(signal ** 2)
    power_noise = np.sum(noise ** 2)
    if power_noise == 0:
        return float('inf')
    return float(10 * np.log10(power_signal / power_noise))

def calculate_snr_improvement(clean_signal: np.ndarray, noisy_signal: np.ndarray, denoised_signal: np.ndarray) -> float:
    noise_before = noisy_signal - clean_signal
    noise_after = denoised_signal - clean_signal
    
    snr_before = calculate_snr(clean_signal, noise_before)
    snr_after = calculate_snr(clean_signal, noise_after)
    
    return float(snr_after - snr_before)
