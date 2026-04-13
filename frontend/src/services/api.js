import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5000/api/v1',
  timeout: 10000
});

// Automatically attach JWT token to every request
API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor for centralized error handling
API.interceptors.response.use(
  (response) => response,
  (error) => {
    // If token is expired/invalid, clear auth state
    if (error.response?.status === 401) {
      const message = error.response?.data?.message || '';
      if (message.includes('expired') || message.includes('Invalid token')) {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

// ============ PRODUCT APIs ============
export const fetchAllProducts = (params = '') => API.get(`/products${params}`);
export const fetchProductById = (id) => API.get(`/products/${id}`);
export const createProduct = (data) => API.post('/products', data);
export const updateProduct = (id, data) => API.patch(`/products/${id}`, data);
export const deleteProduct = (id) => API.delete(`/products/${id}`);

// ============ CATEGORY APIs ============
export const fetchAllCategories = () => API.get('/categories');
export const createCategory = (data) => API.post('/categories', data);

// ============ ORDER APIs ============
export const placeOrder = (data) => API.post('/orders', data);
export const fetchAllOrders = () => API.get('/orders');
export const fetchDashboardStats = () => API.get('/orders/dashboard-stats');
export const fetchMyOrders = () => API.get('/orders/my');
export const updateOrderStatus = (id, status) => API.patch(`/orders/${id}`, { status });

// ============ AUTH APIs ============
export const loginUser = (data) => API.post('/users/login', data);
export const registerUser = (data) => API.post('/users/register', data);

export default API;
