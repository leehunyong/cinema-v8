/**
 * Card Component - Google Stitch Style
 * Material Design 3.0 카드
 */

import React from 'react';

export function Card({ 
  children, 
  padding = 24,
  hoverable = false,
  onClick,
  style,
  className = ''
}) {
  const [isHovered, setIsHovered] = React.useState(false);
  
  const cardStyles = {
    background: '#ffffff',
    borderRadius: '12px',
    boxShadow: isHovered && hoverable 
      ? '0 1px 2px 0 rgba(60, 64, 67, 0.3), 0 2px 6px 2px rgba(60, 64, 67, 0.15)'
      : '0 1px 2px 0 rgba(60, 64, 67, 0.3), 0 1px 3px 1px rgba(60, 64, 67, 0.15)',
    padding: `${padding}px`,
    transition: 'box-shadow 200ms cubic-bezier(0.4, 0.0, 0.2, 1)',
    cursor: onClick ? 'pointer' : 'default',
    ...style
  };
  
  return (
    <div
      className={className}
      style={cardStyles}
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {children}
    </div>
  );
}

export function CardHeader({ title, subtitle, action, style }) {
  return (
    <div style={{
      display: 'flex',
      alignItems: 'flex-start',
      justifyContent: 'space-between',
      marginBottom: '16px',
      ...style
    }}>
      <div>
        <h3 style={{
          fontSize: '16px',
          fontWeight: '600',
          color: '#202124',
          margin: '0 0 4px 0'
        }}>
          {title}
        </h3>
        {subtitle && (
          <p style={{
            fontSize: '13px',
            color: '#5f6368',
            margin: 0
          }}>
            {subtitle}
          </p>
        )}
      </div>
      {action && <div>{action}</div>}
    </div>
  );
}

export function CardContent({ children, style }) {
  return (
    <div style={style}>
      {children}
    </div>
  );
}

export function CardActions({ children, align = 'right', style }) {
  return (
    <div style={{
      display: 'flex',
      gap: '8px',
      justifyContent: align === 'right' ? 'flex-end' : align === 'left' ? 'flex-start' : 'space-between',
      marginTop: '16px',
      ...style
    }}>
      {children}
    </div>
  );
}

export default Card;
