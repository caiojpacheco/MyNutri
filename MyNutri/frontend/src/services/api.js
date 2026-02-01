import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:8080/api',
});

api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export const login = async (username, password) => {
    const response = await api.post('/auth/login', { username, password });
    localStorage.setItem('token', response.data.token);
    return response.data;
};

export const register = async (username, password) => {
    return await api.post('/auth/register', { username, password, role: 'USER' });
};

export const getDashboardData = async () => {
    const response = await api.get('/dashboard');
    return response.data;
};

export const savePatientData = async (data) => {
    const response = await api.post('/patients', data);
    return response.data;
};

export default api;
