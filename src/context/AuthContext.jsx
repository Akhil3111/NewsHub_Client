// client/src/context/AuthContext.js
import React, { createContext, useState, useContext, useEffect } from 'react';
import axiosClient from '../api/axiosClient';

// 1. Create the Context object
const AuthContext = createContext(null);

// 2. Custom Hook for easy access
export const useAuth = () => useContext(AuthContext);

// 3. Auth Provider Component
export const AuthProvider = ({ children }) => {
    // State to hold user info and login status
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Check localStorage on mount for an existing token
    useEffect(() => {
        const token = localStorage.getItem('token');
        if (token) {
            // NOTE: In a production app, you'd verify the token is valid/unexpired here
            // For now, we assume token existence means logged in.
            // You might want to store user data (username, email) in localStorage too.
            const storedUser = JSON.parse(localStorage.getItem('user'));
            setUser(storedUser);
        }
        setLoading(false);
    }, []);

    // Function to handle login request
    const login = async (email, password) => {
        try {
            const response = await axiosClient.post('/auth/login', { email, password });
            
            // Extract data from the backend response
            const { token, _id, username, email: userEmail } = response.data;

            // Store token and user data
            localStorage.setItem('token', token);
            localStorage.setItem('user', JSON.stringify({ _id, username, email: userEmail }));
            
            setUser({ _id, username, email: userEmail });
            return true; // Login successful
        } catch (error) {
            console.error('Login failed:', error.response?.data?.message || error.message);
            // Throw error message for the UI to display
            throw new Error(error.response?.data?.message || 'Login failed due to network error.');
        }
    };

    // Function to handle registration request
    const register = async (username, email, password) => {
        try {
            const response = await axiosClient.post('/auth/register', { username, email, password });
            
            // Registration usually logs the user in immediately
            const { token, _id, username: newUsername, email: newUserEmail } = response.data;
            
            localStorage.setItem('token', token);
            localStorage.setItem('user', JSON.stringify({ _id, username: newUsername, email: newUserEmail }));
            
            setUser({ _id, username: newUsername, email: newUserEmail });
            return true;
        } catch (error) {
            console.error('Registration failed:', error.response?.data?.message || error.message);
            throw new Error(error.response?.data?.message || 'Registration failed.');
        }
    };

    // Function to handle logout
    const logout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setUser(null);
    };

    const value = {
        user,
        isLoggedIn: !!user,
        loading,
        login,
        register,
        logout,
    };

    return (
        <AuthContext.Provider value={value}>
            {!loading && children}
        </AuthContext.Provider>
    );
};