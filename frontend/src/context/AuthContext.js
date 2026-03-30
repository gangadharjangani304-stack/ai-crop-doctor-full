import React, { createContext, useState, useEffect } from 'react';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);

    useEffect(() => {
        // Check if user is already logged in when app loads
        const token = localStorage.getItem('farmerToken');
        if (token) {
            setUser({ token, role: 'farmer' }); // Mock user data
        }
    }, []);

    const login = (token) => {
        localStorage.setItem('farmerToken', token);
        setUser({ token, role: 'farmer' });
    };

    const logout = () => {
        localStorage.removeItem('farmerToken');
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};