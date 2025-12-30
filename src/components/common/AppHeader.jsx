/**
 * App Header
 * 앱 상단 헤더 (로고, 설정 등)
 */

import React from 'react';
import { IconButton } from '../ui/Button.jsx';
import { APP_CONFIG } from '../../constants/config.js';

export default function AppHeader({ onSettingsClick, onNewProject, hasProject }) {
  return (
    <header style={{
      padding: '20px 24px',
      background: '#ffffff',
      borderRadius: '12px',
      boxShadow: '0 1px 2px 0 rgba(60, 64, 67, 0.3), 0 1px 3px 1px rgba(60, 64, 67, 0.15)',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '24px'
    }}>
      {/* 로고 */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <div style={{ 
          fontSize: '32px',
          color: '#4285f4'
        }}>
          🎬
        </div>
        <div>
          <h1 style={{ 
            fontSize: '20px', 
            fontWeight: '700', 
            margin: 0,
            color: '#4285f4'
          }}>
            {APP_CONFIG.name}
          </h1>
          <div style={{ 
            fontSize: '11px', 
            color: '#5f6368',
            marginTop: '2px'
          }}>
            {APP_CONFIG.subtitle} v{APP_CONFIG.version}
          </div>
        </div>
      </div>
      
      {/* 액션 버튼 */}
      <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
        {hasProject && (
          <button
            onClick={onNewProject}
            style={{
              padding: '8px 16px',
              background: '#4285f4',
              border: 'none',
              borderRadius: '8px',
              color: 'white',
              fontSize: '13px',
              fontWeight: '600',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              transition: 'all 100ms'
            }}
            onMouseOver={(e) => e.target.style.background = '#1a73e8'}
            onMouseOut={(e) => e.target.style.background = '#4285f4'}
          >
            ✨ 새 프로젝트
          </button>
        )}
        
        <IconButton
          icon="⚙️"
          onClick={onSettingsClick}
          title="설정"
          style={{
            fontSize: '18px',
            padding: '10px',
            background: '#f1f3f4',
            color: '#5f6368',
            borderRadius: '50%',
            width: '40px',
            height: '40px'
          }}
        />
      </div>
    </header>
  );
}
