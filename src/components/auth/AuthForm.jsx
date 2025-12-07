// client/src/components/auth/AuthForm.js
import React, { useState } from 'react';
import styled from 'styled-components';
import { useAuth } from '../../context/AuthContext';
import { colors, sizes } from '../../styles/variables';

const AuthForm = ({ onSuccess }) => {
    const { login, register } = useAuth();
    const [isLogin, setIsLogin] = useState(true);
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: '',
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const { username, email, password } = formData;

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        setError(''); // Clear error on change
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        
        try {
            if (isLogin) {
                await login(email, password);
            } else {
                await register(username, email, password);
            }
            onSuccess(); // Close modal on success
        } catch (err) {
            setError(err.message || 'An unknown error occurred.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <Form onSubmit={handleSubmit}>
            <Title>{isLogin ? 'Welcome Back!' : 'Create Account'}</Title>
            
            {error && <ErrorMessage>{error}</ErrorMessage>}

            {!isLogin && (
                <Input
                    type="text"
                    name="username"
                    value={username}
                    onChange={handleChange}
                    placeholder="Username"
                    required
                />
            )}
            <Input
                type="email"
                name="email"
                value={email}
                onChange={handleChange}
                placeholder="Email Address"
                required
            />
            <Input
                type="password"
                name="password"
                value={password}
                onChange={handleChange}
                placeholder="Password"
                required
            />

            <SubmitButton type="submit" disabled={loading}>
                {loading ? 'Processing...' : isLogin ? 'Login' : 'Register'}
            </SubmitButton>

            <ToggleText>
                {isLogin ? "Don't have an account?" : "Already have an account?"}{' '}
                <ToggleButton type="button" onClick={() => setIsLogin(!isLogin)}>
                    {isLogin ? 'Register' : 'Login'}
                </ToggleButton>
            </ToggleText>
        </Form>
    );
};

// --- Styled Components ---

const Form = styled.form`
    display: flex;
    flex-direction: column;
    gap: 15px;
`;

const Title = styled.h3`
    text-align: center;
    margin-bottom: 5px;
    font-size: 1.3em;
`;

const Input = styled.input`
    padding: 12px;
    border: 1px solid ${colors.textSecondary};
    border-radius: ${sizes.borderRadius};
    font-size: 1em;
`;

const SubmitButton = styled.button`
    padding: 12px;
    background-color: ${colors.accentBlue};
    color: ${colors.white};
    border-radius: ${sizes.borderRadius};
    font-size: 1em;
    margin-top: 10px;

    &:hover {
        background-color: #0056B3;
    }

    &:disabled {
        background-color: ${colors.textSecondary};
        cursor: not-allowed;
    }
`;

const ToggleText = styled.p`
    text-align: center;
    font-size: 0.9em;
    color: ${colors.textSecondary};
    margin-top: 10px;
`;

const ToggleButton = styled.button`
    background: none;
    color: ${colors.accentBlue};
    font-weight: 600;
    cursor: pointer;
    padding: 0;
`;

const ErrorMessage = styled.div`
    padding: 10px;
    background-color: #FEE2E2; /* Light Red */
    color: ${colors.sentimentNegative};
    border-radius: ${sizes.borderRadius};
    text-align: center;
    font-size: 0.9em;
`;

export default AuthForm;