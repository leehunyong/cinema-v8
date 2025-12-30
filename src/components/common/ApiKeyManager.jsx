/**
 * API Key Manager
 * API 키 입력/관리 UI
 */

import React, { useState, useEffect } from 'react';
import { Button } from '../ui/Button.jsx';
import { 
  validateApiKeyFormat, 
  maskApiKey,
  getApiKeyDisplayName,
  saveApiKeys,
  loadApiKeys 
} from '../../utils/apiValidator.js';
import { API_PROVIDERS } from '../../constants/config.js';

export default function ApiKeyManager({ onKeysUpdate, currentKeys = {} }) {
  const [keys, setKeys] = useState(currentKeys);
  const [showKeys, setShowKeys] = useState({});
  const [editMode, setEditMode] = useState(false);
  
  useEffect(() => {
    // 초기 로드
    const loaded = loadApiKeys();
    if (Object.keys(loaded).length > 0) {
      setKeys(loaded);
      if (onKeysUpdate) {
        onKeysUpdate(loaded);
      }
    }
  }, []);
  
  const handleKeyChange = (provider, value) => {
    setKeys(prev => ({
      ...prev,
      [provider]: value
    }));
  };
  
  const handleSave = () => {
    // 검증
    const invalidKeys = [];
    Object.entries(keys).forEach(([provider, key]) => {
      if (key && !validateApiKeyFormat(key, provider)) {
        invalidKeys.push(provider);
      }
    });
    
    if (invalidKeys.length > 0) {
      alert(`❌ 잘못된 API 키 형식:\n${invalidKeys.map(k => getApiKeyDisplayName(k)).join(', ')}`);
      return;
    }
    
    // 저장
    saveApiKeys(keys);
    if (onKeysUpdate) {
      onKeysUpdate(keys);
    }
    setEditMode(false);
    alert('✅ API 키가 저장되었습니다!');
  };
  
  const handleClear = (provider) => {
    if (!confirm(`${getApiKeyDisplayName(provider)} API 키를 삭제하시겠습니까?`)) return;
    
    const newKeys = { ...keys };
    delete newKeys[provider];
    setKeys(newKeys);
    saveApiKeys(newKeys);
    
    if (onKeysUpdate) {
      onKeysUpdate(newKeys);
    }
  };
  
  const toggleShowKey = (provider) => {
    setShowKeys(prev => ({
      ...prev,
      [provider]: !prev[provider]
    }));
  };
  
  return (
    <div style={{
      padding: '20px',
      background: 'rgba(96, 165, 250, 0.05)',
      borderRadius: '12px',
      border: '1px solid rgba(96, 165, 250, 0.2)'
    }}>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '16px'
      }}>
        <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#4285f4', margin: 0 }}>
          🔑 API 키 관리
        </h3>
        
        {!editMode ? (
          <Button
            variant="secondary"
            size="small"
            onClick={() => setEditMode(true)}
          >
            ✏️ 수정
          </Button>
        ) : (
          <div style={{ display: 'flex', gap: '8px' }}>
            <Button
              variant="success"
              size="small"
              onClick={handleSave}
            >
              ✓ 저장
            </Button>
            <Button
              variant="danger"
              size="small"
              onClick={() => {
                setKeys(currentKeys);
                setEditMode(false);
              }}
            >
              ✕ 취소
            </Button>
          </div>
        )}
      </div>
      
      {/* API 키 입력 필드 */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {Object.entries(API_PROVIDERS).map(([provider, info]) => {
          const hasKey = keys[provider] && keys[provider].length > 0;
          const isValid = hasKey && validateApiKeyFormat(keys[provider], provider);
          
          return (
            <div key={provider}>
              <label style={{
                fontSize: '12px',
                color: '#5f6368',
                marginBottom: '6px',
                display: 'block',
                fontWeight: '600'
              }}>
                {info.name}
                {hasKey && (
                  <span style={{
                    marginLeft: '8px',
                    fontSize: '10px',
                    padding: '2px 6px',
                    borderRadius: '4px',
                    background: isValid ? 'rgba(34, 197, 94, 0.2)' : 'rgba(248, 113, 113, 0.2)',
                    color: isValid ? '#34a853' : '#f87171'
                  }}>
                    {isValid ? '✓ 유효' : '✗ 무효'}
                  </span>
                )}
              </label>
              
              <div style={{ display: 'flex', gap: '8px' }}>
                <input
                  type={showKeys[provider] ? 'text' : 'password'}
                  value={keys[provider] || ''}
                  onChange={(e) => handleKeyChange(provider, e.target.value)}
                  placeholder={`${info.keyPrefix}... 형식의 API 키를 입력하세요`}
                  disabled={!editMode}
                  style={{
                    flex: 1,
                    padding: '10px',
                    background: editMode ? 'rgba(255, 255, 255, 0.1)' : 'rgba(255, 255, 255, 0.05)',
                    border: `1px solid ${isValid ? 'rgba(34, 197, 94, 0.3)' : 'rgba(96, 165, 250, 0.3)'}`,
                    borderRadius: '6px',
                    color: '#202124',
                    fontSize: '13px',
                    fontFamily: 'monospace'
                  }}
                />
                
                {hasKey && (
                  <>
                    <button
                      onClick={() => toggleShowKey(provider)}
                      title={showKeys[provider] ? '숨기기' : '보기'}
                      style={{
                        padding: '10px',
                        background: '#f1f3f4',
                        border: '1px solid #dadce0',
                        borderRadius: '6px',
                        color: '#202124',
                        cursor: 'pointer',
                        fontSize: '14px'
                      }}
                    >
                      {showKeys[provider] ? '🙈' : '👁️'}
                    </button>
                    
                    {editMode && (
                      <button
                        onClick={() => handleClear(provider)}
                        title="삭제"
                        style={{
                          padding: '10px',
                          background: 'rgba(248, 113, 113, 0.2)',
                          border: '1px solid rgba(248, 113, 113, 0.3)',
                          borderRadius: '6px',
                          color: '#f87171',
                          cursor: 'pointer',
                          fontSize: '14px'
                        }}
                      >
                        🗑️
                      </button>
                    )}
                  </>
                )}
              </div>
              
              {/* 도움말 */}
              <div style={{ 
                fontSize: '10px', 
                color: '#5f6368', 
                marginTop: '4px',
                fontStyle: 'italic'
              }}>
                사용 모델: {info.models.join(', ')}
              </div>
            </div>
          );
        })}
      </div>
      
      {/* 안내 */}
      <div style={{
        marginTop: '16px',
        padding: '12px',
        background: 'rgba(251, 191, 36, 0.1)',
        border: '1px solid rgba(251, 191, 36, 0.3)',
        borderRadius: '8px',
        fontSize: '11px',
        color: '#fbbc04'
      }}>
        <div style={{ fontWeight: '600', marginBottom: '6px' }}>
          💡 API 키 발급 안내
        </div>
        <ul style={{ margin: 0, paddingLeft: '16px', lineHeight: '1.8' }}>
          <li>
            <strong>Google AI:</strong> 
            <a 
              href="https://makersuite.google.com/app/apikey" 
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: '#fbbc04', marginLeft: '4px' }}
            >
              Google AI Studio
            </a>
          </li>
          <li>
            <strong>Google Gemini (이미지):</strong> Google AI API 키 동일 사용
          </li>
          <li>API 키는 브라우저 LocalStorage에 안전하게 저장됩니다</li>
        </ul>
      </div>
    </div>
  );
}
