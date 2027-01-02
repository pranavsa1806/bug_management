
import { createContext, useState, useEffect } from 'react';
import api from '../services/api';

export const AuthContext = createContext();

export function AuthProvider({ children }) {

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    const isAuthenticated = Boolean(user);

    useEffect(() => {
        const restoreSession = async () => {

            const accessToken = localStorage.getItem('access_token');
            const refreshToken = localStorage.getItem('refresh_token');

            if (!accessToken && !refreshToken) {
                setLoading(false);
                return;
            }

            try {
                // Fetch the logged-in user's details
                const response = await api.get('users/me/');

                setUser(response.data);

            } catch (error) {
                setUser(null);
                localStorage.removeItem('access_token');
                localStorage.removeItem('refresh_token');
            }

            setLoading(false);
        };

        restoreSession();
    }, []);

    const logout = () => {
        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');

        setUser(null);
    };

    const value = {
        user,
        setUser,
        isAuthenticated,
        loading,
        logout
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
}
