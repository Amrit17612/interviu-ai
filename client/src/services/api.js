import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor: Attach JWT Token if present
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

// Response interceptor: Global error handler
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Scaffold: Handle global errors like token expiration (401)
    if (error.response && error.response.status === 401) {
      console.warn('Unauthorized request. Logging out user...');
      localStorage.removeItem('token');
      // Optional redirection or dispatch event could be handled here
    }
    return Promise.reject(error);
  }
);

export default api;
