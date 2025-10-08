import axios from 'axios';

const API_URL = import.meta.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Create axios instance
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Handle responses
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  employeeLogin: (data) => api.post('/auth/employee-login', data),
};

// Payment API
// Payment API
export const paymentAPI = {
  create: (data) => api.post('/payments/create', data),
  getMyTransactions: () => api.get('/payments/my-transactions'),
  getBalance: () => api.get('/payments/balance'),
  getReceivedTransactions: () => api.get('/payments/received-transactions'),
};

// Employee API
export const employeeAPI = {
  getTransactions: () => api.get('/employee/transactions'),
  verifyTransaction: (transactionId) => api.put(`/employee/verify/${transactionId}`),
  submitToSwift: (transactionIds) => api.post('/employee/submit-to-swift', { transactionIds }),
};

export default api;