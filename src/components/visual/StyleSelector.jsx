/**
 * StyleSelector Component
 * 스타일 선택 UI (한글 표시, 영어 프롬프트 생성)
 */

import React from 'react';
import { useStyle } from '../../hooks/useStyle.js';
import { getSubOptionGroups } from '../../lib/style/styleBuilder.js';

export default function StyleSelector({ onStyleChange }) {
  const {
    selectedCategory,
    selectedStyle,
    selectedSubOptions,
    setCategory,
    setStyle,
    toggleSubOption,
    categories,
    currentStyles,
    canUseSubOptions,
    finalPrompt,
    negativePrompt
  } = useStyle();
  
  // 부모 컴포넌트에 프롬프트 전달
  React.useEffect(() => {
    if (onStyleChange) {
      onStyleChange({
        prompt: finalPrompt,
        negative: negativePrompt,
        category: selectedCategory,
        style: selectedStyle,
        subOptions: selectedSubOptions
      });
    }
  }, [finalPrompt, negativePrompt, selectedCategory, selectedStyle, selectedSubOptions, onStyleChange]);
  
  const subOptionGroups = getSubOptionGroups();
  
  return (
    <div style={{
      marginBottom: '20px',
      padding: '16px',
      background: 'rgba(139, 92, 246, 0.1)',
      border: '1px solid rgba(139, 92, 246, 0.3)',
      borderRadius: '12px'
    }}>
      <h4 style={{ 
        fontSize: '14px', 
        fontWeight: '600', 
        color: '#8b5cf6', 
        marginBottom: '12px',
        display: 'flex',
        alignItems: 'center',
        gap: '8px'
      }}>
        🎨 스타일 프리셋
      </h4>
      
      {/* 카테고리 선택 */}
      <div style={{ marginBottom: '16px' }}>
        <div style={{ fontSize: '12px', color: '#c4b5fd', marginBottom: '8px' }}>
          카테고리
        </div>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {categories.map(category => (
            <button
              key={category.id}
              onClick={() => setCategory(category.id)}
              style={{
                padding: '8px 16px',
                background: selectedCategory === category.id 
                  ? 'rgba(139, 92, 246, 0.3)' 
                  : 'rgba(255, 255, 255, 0.05)',
                border: selectedCategory === category.id
                  ? '2px solid #8b5cf6'
                  : '1px solid rgba(255, 255, 255, 0.1)',
                borderRadius: '8px',
                color: selectedCategory === category.id ? '#c4b5fd' : '#fff',
                fontSize: '13px',
                cursor: 'pointer',
                fontWeight: selectedCategory === category.id ? '600' : '400',
                transition: 'all 0.2s'
              }}
              onMouseEnter={(e) => {
                if (selectedCategory !== category.id) {
                  e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
                }
              }}
              onMouseLeave={(e) => {
                if (selectedCategory !== category.id) {
                  e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)';
                }
              }}
            >
              {category.displayName}
            </button>
          ))}
        </div>
      </div>
      
      {/* 스타일 선택 */}
      <div style={{ marginBottom: canUseSubOptions ? '16px' : '0' }}>
        <div style={{ fontSize: '12px', color: '#c4b5fd', marginBottom: '8px' }}>
          스타일
        </div>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {currentStyles.map(style => (
            <button
              key={style.id}
              onClick={() => setStyle(style.id)}
              style={{
                padding: '8px 16px',
                background: selectedStyle === style.id 
                  ? 'rgba(139, 92, 246, 0.3)' 
                  : 'rgba(255, 255, 255, 0.05)',
                border: selectedStyle === style.id
                  ? '2px solid #8b5cf6'
                  : '1px solid rgba(255, 255, 255, 0.1)',
                borderRadius: '8px',
                color: selectedStyle === style.id ? '#c4b5fd' : '#fff',
                fontSize: '13px',
                cursor: 'pointer',
                fontWeight: selectedStyle === style.id ? '600' : '400',
                transition: 'all 0.2s'
              }}
              onMouseEnter={(e) => {
                if (selectedStyle !== style.id) {
                  e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
                }
              }}
              onMouseLeave={(e) => {
                if (selectedStyle !== style.id) {
                  e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)';
                }
              }}
            >
              {style.display}
            </button>
          ))}
        </div>
      </div>
      
      {/* 서브 옵션 (실사 영화 선택 시만) */}
      {canUseSubOptions && (
        <div style={{
          padding: '12px',
          background: 'rgba(139, 92, 246, 0.05)',
          borderRadius: '8px',
          border: '1px solid rgba(139, 92, 246, 0.2)'
        }}>
          <div style={{ 
            fontSize: '12px', 
            color: '#c4b5fd', 
            marginBottom: '12px',
            fontWeight: '600'
          }}>
            ✨ 세부 효과 선택 (중복 가능)
          </div>
          
          {Object.entries(subOptionGroups).map(([groupKey, group]) => (
            <div key={groupKey} style={{ marginBottom: '12px' }}>
              <div style={{ 
                fontSize: '11px', 
                color: '#a78bfa', 
                marginBottom: '6px',
                fontWeight: '600'
              }}>
                {group.displayName}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                {group.options.map(option => (
                  <label
                    key={option.id}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      padding: '6px 8px',
                      background: selectedSubOptions.includes(option.id)
                        ? 'rgba(139, 92, 246, 0.2)'
                        : 'transparent',
                      borderRadius: '6px',
                      cursor: 'pointer',
                      fontSize: '12px',
                      transition: 'all 0.2s'
                    }}
                    onMouseEnter={(e) => {
                      if (!selectedSubOptions.includes(option.id)) {
                        e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)';
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (!selectedSubOptions.includes(option.id)) {
                        e.currentTarget.style.background = 'transparent';
                      }
                    }}
                  >
                    <input
                      type="checkbox"
                      checked={selectedSubOptions.includes(option.id)}
                      onChange={() => toggleSubOption(option.id)}
                      style={{ cursor: 'pointer' }}
                    />
                    <span style={{ color: '#202124' }}>{option.display}</span>
                  </label>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
      
      {/* 프롬프트 미리보기 */}
      <details style={{ marginTop: '12px' }}>
        <summary style={{
          fontSize: '11px',
          color: '#8b5cf6',
          cursor: 'pointer',
          padding: '6px 8px',
          background: 'rgba(139, 92, 246, 0.1)',
          borderRadius: '6px'
        }}>
          🔍 생성될 프롬프트 미리보기
        </summary>
        <div style={{
          marginTop: '8px',
          padding: '8px',
          background: 'rgba(0, 0, 0, 0.3)',
          borderRadius: '6px',
          fontSize: '10px',
          color: '#ccc',
          fontFamily: 'monospace',
          lineHeight: '1.5',
          maxHeight: '150px',
          overflowY: 'auto'
        }}>
          <div style={{ marginBottom: '8px' }}>
            <strong style={{ color: '#4ade80' }}>Positive:</strong>
            <div>{finalPrompt}</div>
          </div>
          <div>
            <strong style={{ color: '#f87171' }}>Negative:</strong>
            <div>{negativePrompt}</div>
          </div>
        </div>
      </details>
    </div>
  );
}
