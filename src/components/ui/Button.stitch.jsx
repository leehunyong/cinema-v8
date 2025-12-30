/**
 * Button Component - Google Stitch Style
 * Material Design 3.0 기반
 */

import React from 'react';

export function Button({ 
  children, 
  variant = 'filled',  // 'filled' | 'outlined' | 'text'
  size = 'medium',     // 'small' | 'medium' | 'large'
  color = 'blue',      // 'blue' | 'red' | 'green' | 'yellow'
  disabled = false,
  fullWidth = false,
  onClick,
  type = 'button',
  style,
  className = ''
}) {
  const baseStyles = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    border: 'none',
    borderRadius: '8px',
    fontFamily: "'Google Sans', 'Roboto', sans-serif",
    fontWeight: '500',
    cursor: disabled ? 'not-allowed' : 'pointer',
    transition: 'all 100ms cubic-bezier(0.4, 0.0, 0.2, 1)',
    opacity: disabled ? '0.38' : '1',
    width: fullWidth ? '100%' : 'auto',
    whiteSpace: 'nowrap'
  };
  
  // Size variants
  const sizes = {
    small: {
      padding: '6px 12px',
      fontSize: '13px',
      height: '32px'
    },
    medium: {
      padding: '8px 16px',
      fontSize: '14px',
      height: '40px'
    },
    large: {
      padding: '12px 24px',
      fontSize: '16px',
      height: '48px'
    }
  };
  
  // Color variants
  const colors = {
    blue: '#4285f4',
    red: '#ea4335',
    green: '#34a853',
    yellow: '#fbbc04'
  };
  
  // Variant styles
  const variants = {
    filled: {
      background: colors[color],
      color: 'white',
      ':hover': {
        background: color === 'blue' ? '#1a73e8' : colors[color],
        boxShadow: '0 1px 2px 0 rgba(60, 64, 67, 0.3), 0 1px 3px 1px rgba(60, 64, 67, 0.15)'
      }
    },
    outlined: {
      background: 'transparent',
      color: colors[color],
      border: `1px solid #dadce0`,
      ':hover': {
        background: `rgba(${color === 'blue' ? '66, 133, 244' : '0, 0, 0'}, 0.04)`,
        borderColor: colors[color]
      }
    },
    text: {
      background: 'transparent',
      color: colors[color],
      padding: '8px 12px',
      ':hover': {
        background: `rgba(${color === 'blue' ? '66, 133, 244' : '0, 0, 0'}, 0.04)`
      }
    }
  };
  
  const buttonStyles = {
    ...baseStyles,
    ...sizes[size],
    ...variants[variant],
    ...style
  };
  
  const [isHovered, setIsHovered] = React.useState(false);
  const [isActive, setIsActive] = React.useState(false);
  
  const hoverStyles = isHovered && !disabled ? variants[variant][':hover'] : {};
  const activeStyles = isActive && !disabled ? { transform: 'scale(0.98)' } : {};
  
  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={className}
      style={{
        ...buttonStyles,
        ...hoverStyles,
        ...activeStyles
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setIsActive(false);
      }}
      onMouseDown={() => setIsActive(true)}
      onMouseUp={() => setIsActive(false)}
    >
      {children}
    </button>
  );
}

export function IconButton({ 
  icon, 
  onClick, 
  disabled = false,
  title,
  size = 40,
  color = 'blue'
}) {
  const [isHovered, setIsHovered] = React.useState(false);
  
  const colors = {
    blue: '#4285f4',
    red: '#ea4335',
    green: '#34a853',
    yellow: '#fbbc04'
  };
  
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      title={title}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        width: size,
        height: size,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        border: 'none',
        borderRadius: '50%',
        background: isHovered ? 'rgba(60, 64, 67, 0.08)' : 'transparent',
        color: colors[color],
        fontSize: '18px',
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? '0.38' : '1',
        transition: 'all 100ms cubic-bezier(0.4, 0.0, 0.2, 1)'
      }}
    >
      {icon}
    </button>
  );
}

export default Button;
