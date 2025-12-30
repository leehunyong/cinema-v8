/**
 * Error Boundary Component
 * React 에러를 캐치하고 사용자 친화적으로 표시
 */

import React from 'react';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { 
      hasError: false,
      error: null,
      errorInfo: null
    };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Error caught by boundary:', error, errorInfo);
    this.setState({
      error,
      errorInfo
    });
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          padding: '20px'
        }}>
          <div style={{
            maxWidth: '600px',
            width: '100%',
            padding: '40px',
            background: '#f1f3f4',
            backdropFilter: 'blur(20px)',
            border: '1px solid #dadce0',
            borderRadius: '20px',
            color: '#202124',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '64px', marginBottom: '20px' }}>⚠️</div>
            
            <h1 style={{ 
              fontSize: '28px', 
              fontWeight: '700', 
              marginBottom: '16px' 
            }}>
              앗! 문제가 발생했습니다
            </h1>
            
            <p style={{ 
              fontSize: '16px', 
              marginBottom: '24px',
              opacity: 0.9
            }}>
              예상치 못한 오류가 발생했습니다. 페이지를 새로고침하면 대부분 해결됩니다.
            </p>
            
            {this.state.error && (
              <details style={{
                marginBottom: '24px',
                padding: '16px',
                background: 'rgba(0, 0, 0, 0.3)',
                borderRadius: '12px',
                textAlign: 'left',
                fontSize: '12px',
                fontFamily: 'monospace'
              }}>
                <summary style={{ 
                  cursor: 'pointer',
                  marginBottom: '8px',
                  fontWeight: '600'
                }}>
                  기술 정보 보기
                </summary>
                <div style={{ opacity: 0.8, lineHeight: '1.6' }}>
                  <strong>Error:</strong> {this.state.error.toString()}
                  <br /><br />
                  <strong>Stack:</strong>
                  <pre style={{ 
                    whiteSpace: 'pre-wrap',
                    wordBreak: 'break-all',
                    margin: '8px 0 0 0'
                  }}>
                    {this.state.errorInfo?.componentStack}
                  </pre>
                </div>
              </details>
            )}
            
            <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
              <button
                onClick={() => window.location.reload()}
                style={{
                  padding: '12px 24px',
                  background: '#fff',
                  color: '#667eea',
                  border: 'none',
                  borderRadius: '8px',
                  fontSize: '14px',
                  fontWeight: '600',
                  cursor: 'pointer'
                }}
              >
                🔄 페이지 새로고침
              </button>
              
              <button
                onClick={() => {
                  localStorage.clear();
                  window.location.reload();
                }}
                style={{
                  padding: '12px 24px',
                  background: 'rgba(255, 255, 255, 0.2)',
                  color: '#202124',
                  border: '1px solid rgba(255, 255, 255, 0.3)',
                  borderRadius: '8px',
                  fontSize: '14px',
                  fontWeight: '600',
                  cursor: 'pointer'
                }}
              >
                🗑️ 초기화 후 새로고침
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
