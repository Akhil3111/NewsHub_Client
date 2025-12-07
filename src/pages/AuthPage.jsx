import React from 'react';
import RegisterForm from '../components/auth/RegisterForm';
import LoginModal from '../components/auth/LoginModal'; // Or a separate LoginForm component

const AuthPage = () => {
    return (
        <div className="container">
            <h1>Authentication</h1>
            <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
                <div style={{ flex: 1 }}>
                    <h3>Login</h3>
                    <p>Already have an account? Log in to access your bookmarks and personalized features.</p>
                    {/* For simplicity, we might just show the login form here instead of a modal */}
                    <p>Click "Login" in the navbar to open the login modal.</p>
                </div>
                <div style={{ flex: 1 }}>
                    <RegisterForm />
                </div>
            </div>
        </div>
    );
};

export default AuthPage;
