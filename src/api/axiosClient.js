// client/src/api/axiosClient.js
import axios from 'axios';

// 1. Define the base URL for your Express backend
const BASE_URL = import.meta.env.VITE_API_URL;

const axiosClient = axios.create({
    baseURL: BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// 2. Request Interceptor: Attach JWT Token to Protected Requests
axiosClient.interceptors.request.use(
    (config) => {
        // Get the token from localStorage (where we will store it after login)
        const token = localStorage.getItem('token');

        if (token) {
            // Set the Authorization header for protected routes
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Optional: Response Interceptor for handling 401/expired tokens globally
axiosClient.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response && error.response.status === 401) {
            // Token expired or invalid. Clear storage and maybe redirect to login.
            localStorage.removeItem('token');
            // In a real app, you'd trigger a global state update to force logout/redirect
            // window.location.href = '/login'; 
        }
        return Promise.reject(error);
    }
);

export default axiosClient;