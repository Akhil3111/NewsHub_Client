import React from 'react';

const Button = ({ children, onClick, variant = 'primary', type = 'button', style }) => {
    return (
        <button
            type={type}
            onClick={onClick}
            className={`btn btn-${variant}`}
            style={style}
        >
            {children}
        </button>
    );
};

export default Button;
