import axios from 'axios';

const api = axios.create({
    baseURL:
        import.meta.env.VITE_API_URL ||
        'http://localhost:5000/api',

    headers: {
        'Content-Type': 'application/json'
    },

    timeout: 15000
});

api.interceptors.request.use((config) => {
    const token = localStorage.getItem('stocksmart_token');

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});

api.interceptors.response.use(
    response => response,

    error => {
        const url = error.config?.url || '';

        if (
            error.response?.status === 401 &&
            !url.includes('/auth/login') &&
            !url.includes('/auth/register')
        ) {
            localStorage.removeItem('stocksmart_token');
            localStorage.removeItem('stocksmart_user');

            window.location.href = '/login';
        }

        return Promise.reject(error);
    }
);

export function getErrorMessage(error) {
    return (
        error.response?.data?.message ||
        error.message ||
        'Something went wrong'
    );
}

export default api;