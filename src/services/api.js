import axios from 'axios';

const API_BASE = 'https://dummyjson.com';

const api = axios.create({
  baseURL: API_BASE,
  headers: { 'Content-Type': 'application/json' }
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('auth-storage');
    if (token) {
      try {
        const auth = JSON.parse(token);
        if (auth.state?.token) {
          config.headers.Authorization = `Bearer ${auth.state.token}`;
        }
      } catch (e) {
        console.error('Error parsing auth storage:', e);
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Auth endpoints
export const authAPI = {
  login: (username, password) =>
    api.post('/auth/login', { username, password }),
  getCurrentUser: (token) =>
    api.get('/auth/me', { headers: { Authorization: `Bearer ${token}` } }),
};

// Product endpoints
export const productAPI = {
  getAll: (skip = 0, limit = 30) =>
    api.get(`/products?skip=${skip}&limit=${limit}`),
  search: (q, skip = 0, limit = 30) =>
    api.get(`/products/search?q=${encodeURIComponent(q)}&skip=${skip}&limit=${limit}`),
  getById: (id) =>
    api.get(`/products/${id}`),
  create: (data) =>
    api.post('/products/add', data),
  update: (id, data) =>
    api.put(`/products/${id}`, data),
  delete: (id) =>
    api.delete(`/products/${id}`),
  getCategories: () =>
    api.get('/products/categories'),
};

export default api;
