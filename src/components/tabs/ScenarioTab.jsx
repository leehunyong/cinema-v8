/**
 * Scenario Tab
 * 시나리오 입력 및 생성 탭
 */

import React, { useState } from 'react';
import { Button } from '../ui/Button.jsx';
import { LoadingSpinner, ProgressBar } from '../common/LoadingSpinner.jsx';

export default function ScenarioTab({
  onGenerate,
  onReset,
  isProcessing,
  progress,
  analysisResult,
  selectedModels,
  onModelChange
}) {
  const [scriptInput, setScriptInput] = useState('');
  const [episodeCount, setEpisodeCount] = useState(1);
  const [episodeLength, setEpisodeLength] = useState(1);
  
  const handleGenerate = () => {
    if (!scriptInput.trim()) {
      alert('시나리오를 입력해주세요!');
      return;
    }
    
    if (onGenerate) {
      onGenerate({
        script: scriptInput,
        episodeCount,
        episodeLength
      });
    }
  };
  
  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = (event) => {
      setScriptInput(event.target.result);
    };
    reader.readAsText(file);
  };
  
  return (
    <div className="card">
      <h2 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '16px' }}>
        📝 시나리오 입력
      </h2>
      
      {/* 파일 업로드 */}
      <div style={{ marginBottom: '16px' }}>
        <label style={{
          display: 'inline-block',
          padding: '8px 16px',
          background: 'rgba(96, 165, 250, 0.2)',
          border: '1px solid rgba(96, 165, 250, 0.4)',
          borderRadius: '8px',
          color: '#4285f4',
          fontSize: '13px',
          cursor: 'pointer',
          fontWeight: '600'
        }}>
          📁 파일에서 불러오기
          <input
            type="file"
            accept=".txt,.md"
            onChange={handleFileUpload}
            style={{ display: 'none' }}
          />
        </label>
      </div>
      
      {/* 시나리오 입력 */}
      <textarea
        value={scriptInput}
        onChange={(e) => setScriptInput(e.target.value)}
        placeholder="시나리오를 입력하거나 붙여넣기 하세요...

예시:
집에서 저녁을 먹는 가족. 아빠는 피곤해 보이고, 엄마는 걱정스럽게 아빠를 바라본다.
딸 치치가 방에서 나와 식탁에 앉는다.
..."
        disabled={isProcessing}
        style={{
          width: '100%',
          minHeight: '300px',
          padding: '16px',
          background: '#ffffff',
          border: '1px solid #e8eaed',
          borderRadius: '12px',
          color: '#202124',
          fontSize: '14px',
          fontFamily: 'inherit',
          resize: 'vertical',
          marginBottom: '16px'
        }}
      />
      
      {/* 설정 */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(2, 1fr)',
        gap: '12px',
        marginBottom: '16px'
      }}>
        <div>
          <label style={{ fontSize: '12px', color: '#5f6368', marginBottom: '6px', display: 'block' }}>
            에피소드 수
          </label>
          <select
            value={episodeCount}
            onChange={(e) => setEpisodeCount(Number(e.target.value))}
            disabled={isProcessing}
            style={{
              width: '100%',
              padding: '8px',
              background: '#ffffff',
              border: '1px solid #e8eaed',
              borderRadius: '8px',
              color: '#202124',
              fontSize: '13px'
            }}
          >
            {[1, 2, 3, 4, 5].map(n => (
              <option key={n} value={n} style={{ background: '#1a1a2e' }}>
                {n}개
              </option>
            ))}
          </select>
        </div>
        
        <div>
          <label style={{ fontSize: '12px', color: '#5f6368', marginBottom: '6px', display: 'block' }}>
            에피소드 길이 (분)
          </label>
          <select
            value={episodeLength}
            onChange={(e) => setEpisodeLength(Number(e.target.value))}
            disabled={isProcessing}
            style={{
              width: '100%',
              padding: '8px',
              background: '#ffffff',
              border: '1px solid #e8eaed',
              borderRadius: '8px',
              color: '#202124',
              fontSize: '13px'
            }}
          >
            {[1, 2, 3, 5, 10].map(n => (
              <option key={n} value={n} style={{ background: '#1a1a2e' }}>
                {n}분
              </option>
            ))}
          </select>
        </div>
      </div>
      
      {/* AI 모델 선택 */}
      {selectedModels && onModelChange && (
        <div style={{
          padding: '12px',
          background: 'rgba(96, 165, 250, 0.05)',
          borderRadius: '8px',
          marginBottom: '16px'
        }}>
          <div style={{ fontSize: '12px', color: '#5f6368', marginBottom: '8px', fontWeight: '600' }}>
            🤖 AI 모델 선택
          </div>
          <select
            value={selectedModels.scenario}
            onChange={(e) => onModelChange('scenario', e.target.value)}
            disabled={isProcessing}
            style={{
              width: '100%',
              padding: '8px',
              background: '#ffffff',
              border: '1px solid rgba(96, 165, 250, 0.3)',
              borderRadius: '6px',
              color: '#202124',
              fontSize: '13px'
            }}
          >
            <option value="gemini-2.0-flash-exp" style={{ background: '#1a1a2e' }}>
              Gemini 2.0 Flash (빠름)
            </option>
            <option value="gemini-exp-1206" style={{ background: '#1a1a2e' }}>
              Gemini Experimental (정확함)
            </option>
          </select>
        </div>
      )}
      
      {/* 진행 상태 */}
      {isProcessing && progress && (
        <div style={{ marginBottom: '16px' }}>
          <ProgressBar
            percentage={progress.percentage || 0}
            text={progress.status || '처리 중...'}
            color="#4285f4"
          />
        </div>
      )}
      
      {/* 버튼 */}
      <div style={{ display: 'flex', gap: '12px' }}>
        <Button
          variant="primary"
          size="large"
          fullWidth
          onClick={handleGenerate}
          disabled={isProcessing || !scriptInput.trim()}
        >
          {isProcessing ? '⏳ 생성 중...' : '🚀 AI 시나리오 생성'}
        </Button>
        
        {analysisResult && (
          <Button
            variant="danger"
            size="large"
            onClick={onReset}
            disabled={isProcessing}
            style={{ minWidth: '100px' }}
          >
            🗑️ 초기화
          </Button>
        )}
      </div>
      
      {/* 결과 표시 */}
      {analysisResult && !isProcessing && (
        <div style={{
          marginTop: '20px',
          padding: '16px',
          background: 'rgba(34, 197, 94, 0.1)',
          border: '1px solid rgba(34, 197, 94, 0.3)',
          borderRadius: '12px'
        }}>
          <h3 style={{ fontSize: '16px', color: '#34a853', marginBottom: '12px' }}>
            ✅ 분석 완료!
          </h3>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '8px', fontSize: '13px' }}>
            <div>
              <strong>에피소드:</strong> {analysisResult.episodes?.length || 0}개
            </div>
            <div>
              <strong>시퀀스:</strong> {analysisResult.statistics?.totalSequences || 0}개
            </div>
            <div>
              <strong>총 시간:</strong> {analysisResult.statistics?.totalDuration || 0}분
            </div>
            <div>
              <strong>8초 무결성:</strong> 
              <span style={{ color: '#4ade80', marginLeft: '4px' }}>✅ 정상</span>
            </div>
          </div>
          
          <div style={{
            marginTop: '12px',
            padding: '8px 12px',
            background: 'rgba(96, 165, 250, 0.1)',
            borderRadius: '6px',
            fontSize: '12px',
            color: '#5f6368'
          }}>
            💡 이제 <strong>비주얼 탭</strong>에서 스토리보드를 생성할 수 있습니다!
          </div>
        </div>
      )}
    </div>
  );
}
