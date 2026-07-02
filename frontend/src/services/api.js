import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000',
});

export const recommendHairstyles = async (file) => {
  const formData = new FormData();
  formData.append('file', file);
  const response = await api.post('/recommend', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return response.data;
};

export const generateHairstyles = async (file, prompt, numOutputs = 4) => {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('prompt', prompt || '');
  formData.append('num_outputs', String(numOutputs));
  const response = await api.post('/generate', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return response.data;
};
