/**
 * Grid Viewer Component
 * 생성된 스토리보드 그리드 표시
 */

import React, { useState } from 'react';
import { IconButton } from '../ui/Button.jsx';

export default function GridViewer({ imageResults, onRegenerate, onDownload }) {
  const [selectedImage, setSelectedImage] = useState(null);
  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'list'
  
  if (!imageResults || !imageResults.images) {
    return (
      <div style={{
        padding: '40px',
        textAlign: 'center',
        background: 'rgba(96, 165, 250, 0.05)',
        borderRadius: '12px',
        border: '1px dashed rgba(96, 165, 250, 0.3)'
      }}>
        <div style={{ fontSize: '48px', marginBottom: '16px' }}>🖼️</div>
        <div style={{ fontSize: '14px', color: '#5f6368' }}>
          그리드를 생성하면 여기에 표시됩니다
        </div>
      </div>
    );
  }
  
  const images = imageResults.images;
  const gridSize = imageResults.gridSize || { rows: 3, cols: 4 };
  
  return (
    <div>
      {/* 헤더 */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '16px',
        padding: '12px',
        background: 'rgba(96, 165, 250, 0.1)',
        borderRadius: '8px'
      }}>
        <div style={{ fontSize: '14px', fontWeight: '600', color: '#4285f4' }}>
          📸 스토리보드 그리드 ({images.length}개 씬)
        </div>
        
        <div style={{ display: 'flex', gap: '8px' }}>
          <IconButton
            icon={viewMode === 'grid' ? '🔲' : '📋'}
            onClick={() => setViewMode(viewMode === 'grid' ? 'list' : 'grid')}
            title={viewMode === 'grid' ? '리스트 보기' : '그리드 보기'}
          />
          
          {onDownload && (
            <IconButton
              icon="💾"
              onClick={onDownload}
              title="전체 다운로드"
            />
          )}
          
          {onRegenerate && (
            <IconButton
              icon="🔄"
              onClick={onRegenerate}
              title="재생성"
            />
          )}
        </div>
      </div>
      
      {/* 그리드 보기 */}
      {viewMode === 'grid' && (
        <div style={{
          display: 'grid',
          gridTemplateColumns: `repeat(${gridSize.cols}, 1fr)`,
          gap: '12px'
        }}>
          {images.map((img, index) => (
            <div
              key={index}
              onClick={() => setSelectedImage(img)}
              style={{
                position: 'relative',
                aspectRatio: '16/9',
                borderRadius: '8px',
                overflow: 'hidden',
                cursor: 'pointer',
                border: '2px solid rgba(96, 165, 250, 0.3)',
                transition: 'all 0.2s'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'scale(1.05)';
                e.currentTarget.style.borderColor = '#4285f4';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'scale(1)';
                e.currentTarget.style.borderColor = 'rgba(96, 165, 250, 0.3)';
              }}
            >
              <img
                src={img.url}
                alt={`Scene ${index + 1}`}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover'
                }}
              />
              
              {/* 씬 번호 */}
              <div style={{
                position: 'absolute',
                top: '8px',
                left: '8px',
                background: 'rgba(0, 0, 0, 0.7)',
                color: '#4285f4',
                padding: '4px 8px',
                borderRadius: '4px',
                fontSize: '11px',
                fontWeight: '600'
              }}>
                #{index + 1}
              </div>
              
              {/* 씬 정보 */}
              {img.sceneInfo && (
                <div style={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  right: 0,
                  background: 'rgba(0, 0, 0, 0.8)',
                  color: '#202124',
                  padding: '8px',
                  fontSize: '10px',
                  lineHeight: '1.4'
                }}>
                  <div style={{ fontWeight: '600', marginBottom: '2px' }}>
                    S{img.sceneInfo.sequence}-{img.sceneInfo.scene}
                  </div>
                  <div style={{ opacity: 0.8 }}>
                    {img.sceneInfo.description?.substring(0, 50)}...
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
      
      {/* 리스트 보기 */}
      {viewMode === 'list' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {images.map((img, index) => (
            <div
              key={index}
              style={{
                display: 'flex',
                gap: '16px',
                padding: '12px',
                background: '#ffffff',
                borderRadius: '8px',
                border: '1px solid #e8eaed'
              }}
            >
              {/* 썸네일 */}
              <img
                src={img.url}
                alt={`Scene ${index + 1}`}
                onClick={() => setSelectedImage(img)}
                style={{
                  width: '160px',
                  height: '90px',
                  objectFit: 'cover',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  flexShrink: 0
                }}
              />
              
              {/* 정보 */}
              <div style={{ flex: 1 }}>
                <div style={{ 
                  fontSize: '13px', 
                  fontWeight: '600', 
                  color: '#4285f4',
                  marginBottom: '6px'
                }}>
                  Scene #{index + 1}
                  {img.sceneInfo && (
                    <span style={{ color: '#5f6368', marginLeft: '8px' }}>
                      S{img.sceneInfo.sequence}-{img.sceneInfo.scene}
                    </span>
                  )}
                </div>
                
                {img.sceneInfo?.description && (
                  <div style={{ 
                    fontSize: '12px', 
                    color: '#ccc',
                    lineHeight: '1.6',
                    marginBottom: '8px'
                  }}>
                    {img.sceneInfo.description}
                  </div>
                )}
                
                {img.prompt && (
                  <details style={{ fontSize: '11px', color: '#5f6368' }}>
                    <summary style={{ cursor: 'pointer', marginBottom: '4px' }}>
                      프롬프트 보기
                    </summary>
                    <div style={{
                      padding: '8px',
                      background: 'rgba(0, 0, 0, 0.3)',
                      borderRadius: '4px',
                      fontFamily: 'monospace',
                      lineHeight: '1.5'
                    }}>
                      {img.prompt}
                    </div>
                  </details>
                )}
              </div>
              
              {/* 액션 */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <IconButton
                  icon="🔍"
                  onClick={() => setSelectedImage(img)}
                  title="자세히 보기"
                />
                <IconButton
                  icon="💾"
                  onClick={() => {
                    const a = document.createElement('a');
                    a.href = img.url;
                    a.download = `scene-${index + 1}.png`;
                    a.click();
                  }}
                  title="다운로드"
                />
              </div>
            </div>
          ))}
        </div>
      )}
      
      {/* 이미지 상세 모달 */}
      {selectedImage && (
        <div
          onClick={() => setSelectedImage(null)}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0, 0, 0, 0.9)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
            padding: '20px'
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              maxWidth: '90vw',
              maxHeight: '90vh',
              display: 'flex',
              flexDirection: 'column',
              background: 'rgba(26, 26, 46, 0.95)',
              borderRadius: '12px',
              overflow: 'hidden'
            }}
          >
            <img
              src={selectedImage.url}
              alt="Selected"
              style={{
                maxWidth: '100%',
                maxHeight: '70vh',
                objectFit: 'contain'
              }}
            />
            
            {selectedImage.sceneInfo && (
              <div style={{ padding: '16px', color: '#202124' }}>
                <div style={{ fontSize: '14px', fontWeight: '600', marginBottom: '8px' }}>
                  {selectedImage.sceneInfo.description}
                </div>
                {selectedImage.prompt && (
                  <div style={{ 
                    fontSize: '11px', 
                    color: '#5f6368',
                    fontFamily: 'monospace',
                    lineHeight: '1.6'
                  }}>
                    {selectedImage.prompt}
                  </div>
                )}
              </div>
            )}
            
            <div style={{ 
              padding: '12px', 
              display: 'flex', 
              gap: '8px',
              borderTop: '1px solid rgba(255, 255, 255, 0.1)'
            }}>
              <button
                onClick={() => {
                  const a = document.createElement('a');
                  a.href = selectedImage.url;
                  a.download = 'scene.png';
                  a.click();
                }}
                style={{
                  flex: 1,
                  padding: '10px',
                  background: 'rgba(96, 165, 250, 0.2)',
                  border: '1px solid rgba(96, 165, 250, 0.4)',
                  borderRadius: '6px',
                  color: '#4285f4',
                  fontSize: '13px',
                  cursor: 'pointer',
                  fontWeight: '600'
                }}
              >
                💾 다운로드
              </button>
              <button
                onClick={() => setSelectedImage(null)}
                style={{
                  padding: '10px 20px',
                  background: '#f1f3f4',
                  border: '1px solid #dadce0',
                  borderRadius: '6px',
                  color: '#202124',
                  fontSize: '13px',
                  cursor: 'pointer',
                  fontWeight: '600'
                }}
              >
                ✕ 닫기
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
