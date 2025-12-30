/**
 * Settings Modal
 * 앱 설정 모달
 */

import React, { useState } from 'react';
import { Button } from '../ui/Button.jsx';
import ApiKeyManager from '../common/ApiKeyManager.jsx';
import { DEFAULT_SETTINGS } from '../../constants/config.js';

export default function SettingsModal({ isOpen, onClose, apiKeys, onApiKeysUpdate }) {
  const [activeTab, setActiveTab] = useState('api'); // 'api' | 'general'
  const [settings, setSettings] = useState(() => {
    try {
      const saved = localStorage.getItem('cinema_settings');
      return saved ? JSON.parse(saved) : DEFAULT_SETTINGS;
    } catch {
      return DEFAULT_SETTINGS;
    }
  });
  
  if (!isOpen) return null;
  
  const handleSettingChange = (key, value) => {
    const newSettings = { ...settings, [key]: value };
    setSettings(newSettings);
    localStorage.setItem('cinema_settings', JSON.stringify(newSettings));
  };
  
  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'rgba(0, 0, 0, 0.8)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 9999,
        padding: '20px'
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: '700px',
          maxHeight: '90vh',
          background: 'rgba(26, 26, 46, 0.98)',
          backdropFilter: 'blur(20px)',
          borderRadius: '16px',
          border: '1px solid #e8eaed',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column'
        }}
      >
        {/* 헤더 */}
        <div style={{
          padding: '20px',
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <h2 style={{ fontSize: '20px', fontWeight: '600', color: '#202124', margin: 0 }}>
            ⚙️ 설정
          </h2>
          <button
            onClick={onClose}
            style={{
              padding: '8px 12px',
              background: '#f1f3f4',
              border: '1px solid #dadce0',
              borderRadius: '6px',
              color: '#202124',
              cursor: 'pointer',
              fontSize: '14px'
            }}
          >
            ✕ 닫기
          </button>
        </div>
        
        {/* 탭 */}
        <div style={{
          display: 'flex',
          gap: '4px',
          padding: '16px 20px 0',
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)'
        }}>
          <button
            onClick={() => setActiveTab('api')}
            style={{
              padding: '10px 20px',
              background: activeTab === 'api' ? 'rgba(96, 165, 250, 0.2)' : 'transparent',
              border: 'none',
              borderBottom: activeTab === 'api' ? '2px solid #4285f4' : '2px solid transparent',
              color: activeTab === 'api' ? '#4285f4' : '#888',
              fontSize: '14px',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'all 0.2s'
            }}
          >
            🔑 API 키
          </button>
          <button
            onClick={() => setActiveTab('general')}
            style={{
              padding: '10px 20px',
              background: activeTab === 'general' ? 'rgba(96, 165, 250, 0.2)' : 'transparent',
              border: 'none',
              borderBottom: activeTab === 'general' ? '2px solid #4285f4' : '2px solid transparent',
              color: activeTab === 'general' ? '#4285f4' : '#888',
              fontSize: '14px',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'all 0.2s'
            }}
          >
            ⚙️ 일반
          </button>
        </div>
        
        {/* 컨텐츠 */}
        <div style={{
          flex: 1,
          overflowY: 'auto',
          padding: '20px'
        }}>
          {/* API 키 탭 */}
          {activeTab === 'api' && (
            <ApiKeyManager
              currentKeys={apiKeys}
              onKeysUpdate={onApiKeysUpdate}
            />
          )}
          
          {/* 일반 설정 탭 */}
          {activeTab === 'general' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {/* 자동 저장 */}
              <div>
                <label style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '12px',
                  background: '#ffffff',
                  borderRadius: '8px',
                  cursor: 'pointer'
                }}>
                  <input
                    type="checkbox"
                    checked={settings.autoSave}
                    onChange={(e) => handleSettingChange('autoSave', e.target.checked)}
                    style={{ width: '18px', height: '18px', cursor: 'pointer' }}
                  />
                  <div>
                    <div style={{ fontSize: '14px', fontWeight: '600', color: '#202124' }}>
                      💾 자동 저장
                    </div>
                    <div style={{ fontSize: '12px', color: '#5f6368' }}>
                      작업 내용을 자동으로 저장합니다
                    </div>
                  </div>
                </label>
              </div>
              
              {/* 팁 표시 */}
              <div>
                <label style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '12px',
                  background: '#ffffff',
                  borderRadius: '8px',
                  cursor: 'pointer'
                }}>
                  <input
                    type="checkbox"
                    checked={settings.showTips}
                    onChange={(e) => handleSettingChange('showTips', e.target.checked)}
                    style={{ width: '18px', height: '18px', cursor: 'pointer' }}
                  />
                  <div>
                    <div style={{ fontSize: '14px', fontWeight: '600', color: '#202124' }}>
                      💡 팁 표시
                    </div>
                    <div style={{ fontSize: '12px', color: '#5f6368' }}>
                      도움말 및 팁을 표시합니다
                    </div>
                  </div>
                </label>
              </div>
              
              {/* 테마 (미래 기능) */}
              <div>
                <label style={{ fontSize: '13px', color: '#5f6368', marginBottom: '8px', display: 'block', fontWeight: '600' }}>
                  🎨 테마
                </label>
                <select
                  value={settings.theme}
                  onChange={(e) => handleSettingChange('theme', e.target.value)}
                  style={{
                    width: '100%',
                    padding: '10px',
                    background: '#ffffff',
                    border: '1px solid #e8eaed',
                    borderRadius: '6px',
                    color: '#202124',
                    fontSize: '13px'
                  }}
                >
                  <option value="dark" style={{ background: '#1a1a2e' }}>다크 모드</option>
                  <option value="light" style={{ background: '#1a1a2e' }} disabled>라이트 모드 (준비중)</option>
                </select>
              </div>
              
              {/* 언어 */}
              <div>
                <label style={{ fontSize: '13px', color: '#5f6368', marginBottom: '8px', display: 'block', fontWeight: '600' }}>
                  🌐 언어
                </label>
                <select
                  value={settings.language}
                  onChange={(e) => handleSettingChange('language', e.target.value)}
                  style={{
                    width: '100%',
                    padding: '10px',
                    background: '#ffffff',
                    border: '1px solid #e8eaed',
                    borderRadius: '6px',
                    color: '#202124',
                    fontSize: '13px'
                  }}
                >
                  <option value="ko" style={{ background: '#1a1a2e' }}>한국어</option>
                  <option value="en" style={{ background: '#1a1a2e' }} disabled>English (준비중)</option>
                </select>
              </div>
              
              {/* 데이터 관리 */}
              <div style={{
                marginTop: '20px',
                padding: '16px',
                background: 'rgba(248, 113, 113, 0.1)',
                border: '1px solid rgba(248, 113, 113, 0.3)',
                borderRadius: '8px'
              }}>
                <div style={{ fontSize: '13px', fontWeight: '600', color: '#f87171', marginBottom: '12px' }}>
                  ⚠️ 데이터 관리
                </div>
                <Button
                  variant="danger"
                  fullWidth
                  onClick={() => {
                    if (confirm('모든 데이터를 삭제하시겠습니까?\n\n삭제 후 복구할 수 없습니다.')) {
                      localStorage.clear();
                      alert('✅ 모든 데이터가 삭제되었습니다.\n페이지를 새로고침합니다.');
                      window.location.reload();
                    }
                  }}
                >
                  🗑️ 모든 데이터 삭제
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
