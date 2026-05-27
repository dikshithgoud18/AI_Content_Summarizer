import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('ostale_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', {
      url: error.config?.url,
      status: error.response?.status,
      data: error.response?.data,
      message: error.message,
    });
    return Promise.reject(error);
  }
);

export const loginUser = (credentials) => api.post('/auth/login', credentials).then((res) => res.data);
export const registerUser = (credentials) => api.post('/auth/register', credentials).then((res) => res.data);
export const getCurrentUser = () => api.get('/user/profile').then((res) => res.data);
export const submitSummary = (formData) => api.post('/summaries', formData, { headers: { 'Content-Type': 'multipart/form-data' } }).then((res) => res.data);
export const fetchSummaries = (search) => api.get('/summaries', { params: { search } }).then((res) => res.data);
export const fetchSummary = (id) => api.get(`/summaries/${id}`).then((res) => res.data);
export const deleteSummary = (id) => api.delete(`/summaries/${id}`).then((res) => res.data);
export const updateSummary = (id, body) => api.put(`/summaries/${id}`, body).then((res) => res.data);
export const fetchAnalytics = () => api.get('/summaries/analytics').then((res) => res.data);
