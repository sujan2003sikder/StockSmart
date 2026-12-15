import {
    createContext,
    useContext,
    useState,
    useEffect
} from 'react';

import api from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const token = localStorage.getItem(
            'stocksmart_token'
        );

        if (!token) {
            setLoading(false);
            return;
        }

        api.get('/auth/me')
            .then(({ data }) => {
                setUser(data.user);
            })
            .catch(() => {
                localStorage.removeItem('stocksmart_token');
                localStorage.removeItem('stocksmart_user');
                setUser(null);
            })
            .finally(() => {
                setLoading(false);
            });
    }, []);

    function saveSession(data) {
        localStorage.setItem(
            'stocksmart_token',
            data.token
        );

        localStorage.setItem(
            'stocksmart_user',
            JSON.stringify(data.user)
        );

        setUser(data.user);
    }

    async function login(credentials) {
        const { data } = await api.post(
            '/auth/login',
            credentials
        );

        saveSession(data);

        return data;
    }

    async function register(details) {
        const { data } = await api.post(
            '/auth/register',
            details
        );

        saveSession(data);

        return data;
    }

    function logout() {
        localStorage.removeItem('stocksmart_token');
        localStorage.removeItem('stocksmart_user');

        setUser(null);
    }

    return (
        <AuthContext.Provider
            value={{
                user,
                loading,
                login,
                register,
                logout
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    return useContext(AuthContext);
}