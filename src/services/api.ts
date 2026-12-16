import axios from 'axios';

const configuredBaseUrl = import.meta.env.VITE_API_URL?.trim();
const api = axios.create({ baseURL: (configuredBaseUrl || 'http://localhost:8000/api').replace(/\/$/, '') });
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('nemo_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});
export default api;
