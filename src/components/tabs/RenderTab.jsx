/**
 * Render Tab
 * 비디오 렌더링 탭
 */

import React, { useState } from 'react';
import { Button } from '../ui/Button.jsx';
import { LoadingSpinner, ProgressBar } from '../common/LoadingSpinner.jsx';

export default function RenderTab({
  analysisResult,
  imageResults,
  onRenderVideo,
  isProcessing,
  progress,
  videoResults,
  selectedModels,
  onModelChange
}) {
  const [lipSyncText, setLipSyncText] = useState('');
  const [sfxTags, setSfxTags] = useState('');
  const [timelineSpeed, setTimelineSpeed] = useState(1.0);
  
  if (!analysisResult) {
    return (
      <div className="card">
        <div style={{
          padding: '40px',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '48px', marginBottom: '16px' }}>📝</div>
          <div style={{ fontSize: '16px', color: '#5f6368', marginBottom: '8px' }}>
            시나리오를 먼저 생성해주세요
          </div>
          <div style={{ fontSize: '13px', color: '#80868b' }}>
            시나리오 탭에서 AI 시나리오를 생성한 후 렌더링할 수 있습니다
          </div>
        </div>
      </div>
    );
  }
  
  const handleRender = () => {
    if (onRenderVideo) {
      onRenderVideo({
        lipSync: lipSyncText,
        sfx: sfxTags,
        speed: timelineSpeed
      });
    }
  };
  
  return (
    <div className="card">
      <h2 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '16px' }}>
        🎬 렌더링 엔진
      </h2>
      
      {/* 렌더링 설정 */}
      {!videoResults && (
        <>
          {/* Lip Sync */}
          <div style={{ marginBottom: '16px' }}>
            <label style={{ 
              fontSize: '13px', 
              color: '#5f6368', 
              marginBottom: '8px', 
              display: 'block',
              fontWeight: '600'
            }}>
              🎤 Lip Sync (입모양 동기화)
            </label>
            <textarea
              value={lipSyncText}
              onChange={(e) => setLipSyncText(e.target.value)}
              placeholder="대사를 입력하세요... (선택사항)

예:
안녕하세요, 오늘 날씨가 참 좋네요.
저녁은 뭐 먹을까요?"
              disabled={isProcessing}
              style={{
                width: '100%',
                minHeight: '100px',
                padding: '12px',
                background: '#ffffff',
                border: '1px solid #e8eaed',
                borderRadius: '8px',
                color: '#202124',
                fontSize: '13px',
                resize: 'vertical'
              }}
            />
          </div>
          
          {/* SFX Tags */}
          <div style={{ marginBottom: '16px' }}>
            <label style={{ 
              fontSize: '13px', 
              color: '#5f6368', 
              marginBottom: '8px', 
              display: 'block',
              fontWeight: '600'
            }}>
              🔊 SFX 태그 (효과음)
            </label>
            <input
              type="text"
              value={sfxTags}
              onChange={(e) => setSfxTags(e.target.value)}
              placeholder="ambient music, footsteps, door open (쉼표로 구분)"
              disabled={isProcessing}
              style={{
                width: '100%',
                padding: '12px',
                background: '#ffffff',
                border: '1px solid #e8eaed',
                borderRadius: '8px',
                color: '#202124',
                fontSize: '13px'
              }}
            />
          </div>
          
          {/* Timeline Speed */}
          <div style={{ marginBottom: '16px' }}>
            <label style={{ 
              fontSize: '13px', 
              color: '#5f6368', 
              marginBottom: '8px', 
              display: 'block',
              fontWeight: '600'
            }}>
              ⚡ 타임라인 속도
            </label>
            <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
              <input
                type="range"
                min="0.5"
                max="2.0"
                step="0.1"
                value={timelineSpeed}
                onChange={(e) => setTimelineSpeed(Number(e.target.value))}
                disabled={isProcessing}
                style={{ flex: 1 }}
              />
              <span style={{ 
                fontSize: '14px', 
                fontWeight: '600', 
                color: '#4285f4',
                minWidth: '50px',
                textAlign: 'right'
              }}>
                {timelineSpeed}x
              </span>
            </div>
            <div style={{ fontSize: '11px', color: '#5f6368', marginTop: '4px' }}>
              0.5x (느리게) ~ 2.0x (빠르게)
            </div>
          </div>
          
          {/* AI 모델 선택 */}
          {selectedModels && onModelChange && (
            <div style={{
              padding: '12px',
              background: 'rgba(139, 92, 246, 0.05)',
              borderRadius: '8px',
              marginBottom: '16px'
            }}>
              <div style={{ fontSize: '12px', color: '#a78bfa', marginBottom: '8px', fontWeight: '600' }}>
                🤖 비디오 AI 모델
              </div>
              <select
                value={selectedModels.video}
                onChange={(e) => onModelChange('video', e.target.value)}
                disabled={isProcessing}
                style={{
                  width: '100%',
                  padding: '8px',
                  background: '#ffffff',
                  border: '1px solid rgba(139, 92, 246, 0.3)',
                  borderRadius: '6px',
                  color: '#202124',
                  fontSize: '13px'
                }}
              >
                <option value="veo" style={{ background: '#1a1a2e' }}>
                  Google VEO 3.1
                </option>
                <option value="runway" style={{ background: '#1a1a2e' }}>
                  Runway Gen-3
                </option>
              </select>
            </div>
          )}
          
          {/* 진행 상태 */}
          {isProcessing && progress && (
            <div style={{ marginBottom: '16px' }}>
              <ProgressBar
                percentage={progress.percentage || 0}
                text={progress.status || '렌더링 중...'}
                color="#8b5cf6"
              />
            </div>
          )}
          
          {/* 렌더링 버튼 */}
          <Button
            variant="primary"
            size="large"
            fullWidth
            onClick={handleRender}
            disabled={isProcessing || !imageResults}
            style={{
              background: imageResults 
                ? 'linear-gradient(135deg, #8b5cf6 0%, #ea4335 100%)' 
                : undefined
            }}
          >
            {isProcessing ? '⏳ 렌더링 중...' : imageResults ? '🎬 비디오 렌더링 시작' : '⚠️ 먼저 스토리보드를 생성하세요'}
          </Button>
          
          {!imageResults && (
            <div style={{
              marginTop: '12px',
              padding: '12px',
              background: 'rgba(251, 191, 36, 0.1)',
              border: '1px solid rgba(251, 191, 36, 0.3)',
              borderRadius: '8px',
              fontSize: '12px',
              color: '#fbbc04',
              textAlign: 'center'
            }}>
              ⚠️ 비주얼 탭에서 스토리보드 그리드를 먼저 생성해주세요
            </div>
          )}
        </>
      )}
      
      {/* 렌더링 결과 */}
      {videoResults && (
        <div style={{
          padding: '20px',
          background: 'rgba(34, 197, 94, 0.1)',
          border: '1px solid rgba(34, 197, 94, 0.3)',
          borderRadius: '12px'
        }}>
          <h3 style={{ fontSize: '18px', color: '#34a853', marginBottom: '16px' }}>
            ✅ 렌더링 완료!
          </h3>
          
          <div style={{ marginBottom: '16px' }}>
            <video
              src={videoResults.videoUrl}
              controls
              style={{
                width: '100%',
                borderRadius: '8px',
                background: '#000'
              }}
            />
          </div>
          
          <div style={{ display: 'flex', gap: '8px' }}>
            <Button
              variant="success"
              fullWidth
              onClick={() => {
                const a = document.createElement('a');
                a.href = videoResults.videoUrl;
                a.download = `video-${Date.now()}.mp4`;
                a.click();
              }}
            >
              📥 다운로드
            </Button>
            
            <Button
              variant="secondary"
              onClick={() => window.location.reload()}
            >
              🔄 새로 만들기
            </Button>
          </div>
        </div>
      )}
      
      {/* 안내 */}
      {!videoResults && !isProcessing && imageResults && (
        <div style={{
          marginTop: '20px',
          padding: '16px',
          background: 'rgba(96, 165, 250, 0.05)',
          borderRadius: '12px',
          fontSize: '12px',
          color: '#5f6368'
        }}>
          <div style={{ fontWeight: '600', marginBottom: '8px' }}>
            💡 렌더링 팁
          </div>
          <ul style={{ margin: 0, paddingLeft: '20px', lineHeight: '1.8' }}>
            <li>Lip Sync를 입력하면 입모양이 자연스럽게 동기화됩니다</li>
            <li>SFX 태그로 배경음악과 효과음을 추가할 수 있습니다</li>
            <li>타임라인 속도를 조절하여 영상의 템포를 변경할 수 있습니다</li>
            <li>렌더링은 약 2-5분 정도 소요됩니다</li>
          </ul>
        </div>
      )}
    </div>
  );
}
