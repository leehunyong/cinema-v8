/**
 * Tab Navigation
 * 앱 메인 탭 네비게이션
 */

import React from 'react';

const TABS = [
  { id: 'scenario', icon: '📝', label: '시나리오', color: '#4285f4' },  // Google Blue
  { id: 'visual', icon: '🎨', label: '비주얼', color: '#8b5cf6' },      // Purple (유지)
  { id: 'render', icon: '🎬', label: '렌더링', color: '#ea4335' }      // Google Red
];

export default function TabNavigation({ currentTab, onChange, analysisResult, imageResults }) {
  return (
    <div style={{
      display: 'flex',
      gap: '12px',
      marginBottom: '24px',
      padding: '8px',
      background: '#ffffff',
      borderRadius: '12px',
      boxShadow: '0 1px 2px 0 rgba(60, 64, 67, 0.3), 0 1px 3px 1px rgba(60, 64, 67, 0.15)'
    }}>
      {TABS.map((tab, index) => {
        const isActive = currentTab === tab.id;
        const isDisabled = 
          (tab.id === 'visual' && !analysisResult) ||
          (tab.id === 'render' && !imageResults);
        
        return (
          <button
            key={tab.id}
            onClick={() => !isDisabled && onChange(tab.id)}
            disabled={isDisabled}
            style={{
              flex: 1,
              padding: '16px',
              background: isActive 
                ? '#e8f0fe'  // Google Blue tint
                : 'transparent',
              border: isActive 
                ? `2px solid ${tab.color}` 
                : '2px solid transparent',
              borderRadius: '8px',
              color: isActive ? tab.color : isDisabled ? '#dadce0' : '#5f6368',
              fontSize: '14px',
              fontWeight: '600',
              cursor: isDisabled ? 'not-allowed' : 'pointer',
              transition: 'all 0.2s',
              position: 'relative',
              opacity: isDisabled ? 0.5 : 1
            }}
            onMouseEnter={(e) => {
              if (!isDisabled && !isActive) {
                e.currentTarget.style.background = '#f1f3f4';  // Google hover
              }
            }}
            onMouseLeave={(e) => {
              if (!isActive) {
                e.currentTarget.style.background = 'transparent';
              }
            }}
          >
            <div style={{ fontSize: '24px', marginBottom: '4px' }}>
              {tab.icon}
            </div>
            <div>
              {tab.label}
            </div>
            
            {/* 완료 표시 */}
            {tab.id === 'scenario' && analysisResult && (
              <div style={{
                position: 'absolute',
                top: '8px',
                right: '8px',
                fontSize: '16px'
              }}>
                ✅
              </div>
            )}
            {tab.id === 'visual' && imageResults && (
              <div style={{
                position: 'absolute',
                top: '8px',
                right: '8px',
                fontSize: '16px'
              }}>
                ✅
              </div>
            )}
            
            {/* 잠금 표시 */}
            {isDisabled && (
              <div style={{
                position: 'absolute',
                top: '8px',
                right: '8px',
                fontSize: '16px'
              }}>
                🔒
              </div>
            )}
          </button>
        );
      })}
    </div>
  );
}
