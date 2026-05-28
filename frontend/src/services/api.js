import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000/api';

export const api = {
  getSampleData: async () => {
    const response = await axios.get(`${API_BASE_URL}/sample`);
    return response.data;
  },

  denoiseSignal: async (file, useSample, noiseTypes) => {
    const formData = new FormData();
    if (file) {
      formData.append('file', file);
    }
    formData.append('use_sample', useSample);
    formData.append('noise_types', JSON.stringify(noiseTypes));

    const response = await axios.post(`${API_BASE_URL}/denoise`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  }
};
