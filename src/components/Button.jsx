import React from 'react';

const Button = ({ children, onClick, variant = "primary", className = "", ...props }) => {
    const isPrimary = variant === "primary";

    const baseStyle = {
        padding: '0.75rem 1.5rem',
        borderRadius: 'var(--radius)',
        border: 'none',
        cursor: 'pointer',
        fontWeight: 600,
        transition: 'opacity 0.2s, transform 0.1s',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
    };

    const variantStyle = isPrimary ? {
        backgroundColor: 'var(--accent)',
        color: '#000', // Gold usually pairs well with dark text
    } : {
        backgroundColor: 'transparent',
        border: '1px solid var(--border)',
        color: 'var(--text-secondary)',
    };

    return (
        <button
            onClick={onClick}
            className={`custom-btn ${className}`}
            style={{ ...baseStyle, ...variantStyle }}
            onMouseOver={(e) => {
                if (isPrimary) e.target.style.backgroundColor = 'var(--accent-hover)';
                else e.target.style.borderColor = 'var(--text-primary)'; e.target.style.color = 'var(--text-primary)';
            }}
            onMouseOut={(e) => {
                if (isPrimary) e.target.style.backgroundColor = 'var(--accent)';
                else e.target.style.borderColor = 'var(--border)'; e.target.style.color = 'var(--text-secondary)';
            }}
            onMouseDown={(e) => e.target.style.transform = 'scale(0.98)'}
            onMouseUp={(e) => e.target.style.transform = 'scale(1)'}
            {...props}
        >
            {children}
        </button>
    );
};

export default Button;
