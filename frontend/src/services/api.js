import axios from 'axios';

// Đảm bảo client từ máy khác (Radmin VPN, LAN) luôn dùng relative path '/api' để đi qua Vite Reverse Proxy
let rawUrl = import.meta.env.VITE_API_URL;
if (!rawUrl || rawUrl.includes('localhost:5000') || rawUrl.includes('127.0.0.1:5000')) {
  rawUrl = '/api';
}
const API_BASE_URL = rawUrl;

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  },
  timeout: 10000
});

// Interceptor to inject JWT token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('fnb_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});


export default api;
