/**
 * Master Prompt Editor
 * 마스터 프롬프트 편집 UI
 */

import React, { useState } from 'react';

export default function MasterPromptEditor({ 
  masterPrompt,
  onUpdate 
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedText, setEditedText] = useState('');
  
  if (!masterPrompt) {
    return (
      <div style={{
        padding: '16px',
        background: 'rgba(167, 139, 250, 0.05)',
        borderRadius: '12px',
        border: '1px dashed rgba(167, 139, 250, 0.3)',
        textAlign: 'center',
        marginBottom: '16px'
      }}>
        <div style={{ fontSize: '32px', marginBottom: '8px' }}>✨</div>
        <div style={{ fontSize: '13px', color: '#a78bfa' }}>
          시나리오 생성 후 마스터 프롬프트가 표시됩니다
        </div>
      </div>
    );
  }
  
  const handleEdit = () => {
    setEditedText(masterPrompt);
    setIsEditing(true);
  };
  
  const handleSave = () => {
    if (onUpdate) {
      onUpdate(editedText);
    }
    setIsEditing(false);
  };
  
  const handleCancel = () => {
    setEditedText('');
    setIsEditing(false);
  };
  
  return (
    <div style={{
      padding: '16px',
      background: 'rgba(167, 139, 250, 0.1)',
      border: '1px solid rgba(167, 139, 250, 0.3)',
      borderRadius: '12px',
      marginBottom: '16px'
    }}>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '12px'
      }}>
        <h4 style={{ 
          fontSize: '14px', 
          fontWeight: '600', 
          color: '#a78bfa', 
          margin: 0 
        }}>
          ✨ 마스터 프롬프트
        </h4>
        
        {!isEditing ? (
          <button
            onClick={handleEdit}
            style={{
              padding: '4px 12px',
              background: 'rgba(167, 139, 250, 0.2)',
              border: '1px solid rgba(167, 139, 250, 0.4)',
              borderRadius: '6px',
              color: '#a78bfa',
              fontSize: '11px',
              cursor: 'pointer',
              fontWeight: '600'
            }}
          >
            ✏️ 수정
          </button>
        ) : (
          <div style={{ display: 'flex', gap: '6px' }}>
            <button
              onClick={handleSave}
              style={{
                padding: '4px 12px',
                background: 'rgba(34, 197, 94, 0.2)',
                border: '1px solid rgba(34, 197, 94, 0.4)',
                borderRadius: '6px',
                color: '#34a853',
                fontSize: '11px',
                cursor: 'pointer',
                fontWeight: '600'
              }}
            >
              ✓ 저장
            </button>
            <button
              onClick={handleCancel}
              style={{
                padding: '4px 12px',
                background: 'rgba(248, 113, 113, 0.2)',
                border: '1px solid rgba(248, 113, 113, 0.4)',
                borderRadius: '6px',
                color: '#f87171',
                fontSize: '11px',
                cursor: 'pointer',
                fontWeight: '600'
              }}
            >
              ✕ 취소
            </button>
          </div>
        )}
      </div>
      
      {!isEditing ? (
        <div style={{
          padding: '12px',
          background: 'rgba(0, 0, 0, 0.2)',
          borderRadius: '8px',
          fontSize: '12px',
          color: '#c4b5fd',
          lineHeight: '1.6',
          whiteSpace: 'pre-wrap',
          maxHeight: '200px',
          overflowY: 'auto'
        }}>
          {masterPrompt}
        </div>
      ) : (
        <textarea
          value={editedText}
          onChange={(e) => setEditedText(e.target.value)}
          style={{
            width: '100%',
            minHeight: '150px',
            padding: '12px',
            background: 'rgba(0, 0, 0, 0.3)',
            border: '1px solid rgba(167, 139, 250, 0.3)',
            borderRadius: '8px',
            color: '#c4b5fd',
            fontSize: '12px',
            fontFamily: 'monospace',
            resize: 'vertical',
            lineHeight: '1.6'
          }}
        />
      )}
      
      <div style={{
        marginTop: '8px',
        fontSize: '10px',
        color: '#5f6368',
        fontStyle: 'italic'
      }}>
        💡 이 프롬프트는 모든 씬 생성의 기본 템플릿입니다
      </div>
    </div>
  );
}
