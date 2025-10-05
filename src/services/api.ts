import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

// Axios instance oluştur
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    console.log(`🚀 API Request: ${config.method?.toUpperCase()} ${config.url}`);
    return config;
  },
  (error) => {
    console.error('❌ Request error:', error);
    return Promise.reject(error);
  }
);

// Response interceptor
api.interceptors.response.use(
  (response) => {
    console.log(`✅ API Response: ${response.status} ${response.config.url}`);
    return response;
  },
  (error) => {
    console.error('❌ Response error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

// Users API
export const usersAPI = {
  getAll: () => api.get('/users'),
  getById: (id: number) => api.get(`/users/${id}`),
  create: (user: any) => api.post('/users', user),
  update: (id: number, user: any) => api.put(`/users/${id}`, user),
  delete: (id: number) => api.delete(`/users/${id}`),
};

// Sales API
export const salesAPI = {
  getAll: () => api.get('/sales'),
  create: (sale: any) => api.post('/sales', sale),
};

// Analytics API
export const analyticsAPI = {
  getSalesSummary: () => api.get('/analytics/sales-summary'),
  getSalesByCategory: () => api.get('/analytics/sales-by-category'),
  getSalesByRegion: () => api.get('/analytics/sales-by-region'),
  getDepartmentSummary: () => api.get('/analytics/department-summary'),
};

// Health check
export const healthAPI = {
  check: () => api.get('/health'),
};

export default api;
