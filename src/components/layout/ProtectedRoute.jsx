// client/src/components/layout/ProtectedRoute.js
import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const ProtectedRoute = ({ children }) => {
    const { isLoggedIn, loading } = useAuth();
    
    // Show a loading spinner or message while checking auth status
    if (loading) {
        return <div>Checking Authentication...</div>; 
    }

    // If not logged in, redirect them to the home page (where they can open the login modal)
    if (!isLoggedIn) {
        alert("You must be logged in to access this page.");
        return <Navigate to="/" replace />;
    }

    return children ? children : <Outlet />;
};

export default ProtectedRoute;