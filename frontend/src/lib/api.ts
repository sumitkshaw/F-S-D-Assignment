import axios, { AxiosInstance, InternalAxiosRequestConfig, AxiosError } from 'axios';
import Cookies from 'js-cookie';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

// Create axios instance
const api: AxiosInstance = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
    withCredentials: true,
});

// Request interceptor to add auth token
api.interceptors.request.use(
    (config: InternalAxiosRequestConfig) => {
        const token = Cookies.get('token');
        if (token && config.headers) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error: AxiosError) => {
        return Promise.reject(error);
    }
);

// Response interceptor for error handling
api.interceptors.response.use(
    (response) => response,
    (error: AxiosError) => {
        if (error.response?.status === 401) {
            // Token expired or invalid - clear token
            Cookies.remove('token');
            // Redirect to login if not already there
            if (typeof window !== 'undefined' && !window.location.pathname.includes('/login')) {
                window.location.href = '/login';
            }
        }
        return Promise.reject(error);
    }
);

export default api;

// Auth API functions
export const authApi = {
    register: (data: { name: string; email: string; password: string; companyName?: string }) =>
        api.post('/auth/register', data),

    login: (data: { email: string; password: string }) =>
        api.post('/auth/login', data),

    logout: () =>
        api.post('/auth/logout'),

    getMe: () =>
        api.get('/auth/me'),

    updateProfile: (data: { name?: string; companyName?: string }) =>
        api.put('/auth/profile', data),
};

// Deals API functions
export const dealsApi = {
    getAll: (params?: {
        category?: string;
        accessLevel?: string;
        search?: string;
        featured?: string;
        page?: number;
        limit?: number;
    }) =>
        api.get('/deals', { params }),

    getById: (id: string) =>
        api.get(`/deals/${id}`),

    getFeatured: () =>
        api.get('/deals/featured'),

    getCategories: () =>
        api.get('/deals/categories'),
};

// Claims API functions
export const claimsApi = {
    claim: (dealId: string) =>
        api.post('/claims', { dealId }),

    getUserClaims: (params?: { status?: string; page?: number; limit?: number }) =>
        api.get('/claims/user', { params }),

    checkClaim: (dealId: string) =>
        api.get(`/claims/check/${dealId}`),

    getById: (id: string) =>
        api.get(`/claims/${id}`),
};
