/**
 * 로딩 스피너 컴포넌트
 */

import React from 'react';

export function LoadingSpinner({ size = 40, color = '#4285f4', text = '' }) {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: '12px',
      padding: '20px'
    }}>
      <div
        style={{
          width: `${size}px`,
          height: `${size}px`,
          border: `3px solid rgba(96, 165, 250, 0.2)`,
          borderTop: `3px solid ${color}`,
          borderRadius: '50%',
          animation: 'spin 1s linear infinite'
        }}
      />
      {text && (
        <div style={{ fontSize: '14px', color: color }}>
          {text}
        </div>
      )}
      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}

export function ProgressBar({ percentage = 0, text = '', color = '#4285f4' }) {
  return (
    <div style={{ width: '100%' }}>
      {text && (
        <div style={{ 
          fontSize: '12px', 
          color: color, 
          marginBottom: '8px',
          textAlign: 'center'
        }}>
          {text}
        </div>
      )}
      <div style={{
        width: '100%',
        height: '8px',
        background: '#f1f3f4',
        borderRadius: '4px',
        overflow: 'hidden'
      }}>
        <div style={{
          width: `${percentage}%`,
          height: '100%',
          background: `linear-gradient(90deg, ${color} 0%, ${color}dd 100%)`,
          transition: 'width 0.3s ease',
          borderRadius: '4px'
        }} />
      </div>
      <div style={{
        fontSize: '11px',
        color: '#5f6368',
        marginTop: '4px',
        textAlign: 'right'
      }}>
        {percentage}%
      </div>
    </div>
  );
}
