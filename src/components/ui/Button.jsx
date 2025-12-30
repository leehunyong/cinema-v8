/**
 * 공통 버튼 컴포넌트
 */

import React from 'react';

export function Button({ 
  children, 
  onClick, 
  variant = 'primary', // 'primary' | 'secondary' | 'danger' | 'success'
  size = 'medium',      // 'small' | 'medium' | 'large'
  disabled = false,
  fullWidth = false,
  ...props 
}) {
  const variants = {
    primary: {
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: '#202124',
      border: 'none'
    },
    secondary: {
      background: '#f1f3f4',
      color: '#202124',
      border: '1px solid #dadce0'
    },
    danger: {
      background: 'rgba(248, 113, 113, 0.2)',
      color: '#f87171',
      border: '1px solid rgba(248, 113, 113, 0.4)'
    },
    success: {
      background: 'rgba(34, 197, 94, 0.2)',
      color: '#34a853',
      border: '1px solid rgba(34, 197, 94, 0.4)'
    }
  };
  
  const sizes = {
    small: { padding: '6px 12px', fontSize: '12px' },
    medium: { padding: '10px 20px', fontSize: '14px' },
    large: { padding: '14px 28px', fontSize: '16px' }
  };
  
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      style={{
        ...variants[variant],
        ...sizes[size],
        width: fullWidth ? '100%' : 'auto',
        borderRadius: '8px',
        fontWeight: '600',
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.5 : 1,
        transition: 'all 0.2s',
        ...props.style
      }}
      {...props}
    >
      {children}
    </button>
  );
}

export function IconButton({ 
  icon, 
  onClick, 
  title,
  variant = 'secondary',
  ...props 
}) {
  return (
    <button
      onClick={onClick}
      title={title}
      style={{
        padding: '8px',
        background: '#f1f3f4',
        border: '1px solid #dadce0',
        borderRadius: '6px',
        color: '#202124',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '16px',
        transition: 'all 0.2s',
        ...props.style
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.background = 'rgba(255, 255, 255, 0.2)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
      }}
      {...props}
    >
      {icon}
    </button>
  );
}
