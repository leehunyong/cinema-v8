/**
 * Grid Generator Component
 * 스토리보드 그리드 생성 UI
 */

import React, { useState } from 'react';

export default function GridGenerator({ 
  analysisResult, 
  masterPrompt,
  stylePrompt,
  dnaPrompt,
  onGenerate,
  isProcessing 
}) {
  const [selectedEpisode, setSelectedEpisode] = useState(1);
  const [selectedSequence, setSelectedSequence] = useState(null);
  
  if (!analysisResult) {
    return (
      <div style={{
        padding: '20px',
        textAlign: 'center',
        background: 'rgba(96, 165, 250, 0.05)',
        borderRadius: '12px',
        border: '1px dashed rgba(96, 165, 250, 0.3)'
      }}>
        <div style={{ fontSize: '32px', marginBottom: '8px' }}>📝</div>
        <div style={{ fontSize: '13px', color: '#5f6368' }}>
          먼저 시나리오를 생성해주세요
        </div>
      </div>
    );
  }
  
  // 씬 개수 계산
  let totalScenes = 0;
  const episode = analysisResult.episodes?.find(ep => ep.episode === selectedEpisode);
  
  if (episode && selectedSequence !== null) {
    const sequence = episode.sequences?.find(seq => seq.number === selectedSequence);
    if (sequence?.scenes) {
      totalScenes = Math.min(sequence.scenes.length, 12);
    }
  } else if (episode) {
    // 전체 에피소드
    for (const seq of episode.sequences || []) {
      if (totalScenes >= 12) break;
      for (const scene of seq.scenes || []) {
        if (totalScenes >= 12) break;
        totalScenes++;
      }
    }
  }
  
  const handleGenerate = () => {
    if (onGenerate) {
      onGenerate({
        episode: selectedEpisode,
        sequence: selectedSequence,
        totalScenes,
        masterPrompt,
        stylePrompt,
        dnaPrompt
      });
    }
  };
  
  return (
    <div style={{
      padding: '16px',
      background: 'rgba(96, 165, 250, 0.05)',
      borderRadius: '12px',
      border: '1px solid rgba(96, 165, 250, 0.2)',
      marginBottom: '16px'
    }}>
      <h4 style={{ 
        fontSize: '14px', 
        fontWeight: '600', 
        color: '#4285f4', 
        marginBottom: '12px' 
      }}>
        📋 스토리보드 그리드 생성
      </h4>
      
      {/* 에피소드 선택 */}
      <div style={{ marginBottom: '12px' }}>
        <div style={{ fontSize: '12px', color: '#5f6368', marginBottom: '6px' }}>
          에피소드
        </div>
        <select
          value={selectedEpisode}
          onChange={(e) => {
            setSelectedEpisode(Number(e.target.value));
            setSelectedSequence(null);
          }}
          style={{
            width: '100%',
            padding: '8px',
            background: '#ffffff',
            border: '1px solid rgba(96, 165, 250, 0.3)',
            borderRadius: '6px',
            color: '#202124',
            fontSize: '12px'
          }}
        >
          {analysisResult.episodes?.map((ep) => (
            <option key={ep.episode} value={ep.episode} style={{ background: '#1a1a2e' }}>
              {ep.episode}. {ep.title}
            </option>
          ))}
        </select>
      </div>
      
      {/* 시퀀스 선택 */}
      {episode && (
        <div style={{ marginBottom: '12px' }}>
          <div style={{ fontSize: '12px', color: '#5f6368', marginBottom: '6px' }}>
            시퀀스 (선택 안 하면 전체 에피소드)
          </div>
          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
            <button
              onClick={() => setSelectedSequence(null)}
              style={{
                padding: '6px 12px',
                background: selectedSequence === null ? 'rgba(96, 165, 250, 0.3)' : 'rgba(255, 255, 255, 0.05)',
                border: selectedSequence === null ? '2px solid #4285f4' : '1px solid rgba(255, 255, 255, 0.1)',
                borderRadius: '6px',
                color: '#202124',
                fontSize: '11px',
                cursor: 'pointer'
              }}
            >
              전체
            </button>
            {episode.sequences?.map((seq) => (
              <button
                key={seq.number}
                onClick={() => setSelectedSequence(seq.number)}
                style={{
                  padding: '6px 12px',
                  background: selectedSequence === seq.number ? 'rgba(96, 165, 250, 0.3)' : 'rgba(255, 255, 255, 0.05)',
                  border: selectedSequence === seq.number ? '2px solid #4285f4' : '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: '6px',
                  color: '#202124',
                  fontSize: '11px',
                  cursor: 'pointer'
                }}
              >
                S{seq.number}: {seq.type}
              </button>
            ))}
          </div>
        </div>
      )}
      
      {/* 정보 표시 */}
      <div style={{
        padding: '12px',
        background: 'rgba(96, 165, 250, 0.1)',
        borderRadius: '8px',
        marginBottom: '12px',
        fontSize: '12px'
      }}>
        <div style={{ marginBottom: '4px' }}>
          <strong>생성될 씬:</strong> {totalScenes}개 (최대 12개)
        </div>
        <div style={{ marginBottom: '4px' }}>
          <strong>그리드:</strong> 3×4 (12 프레임)
        </div>
        {stylePrompt && (
          <div style={{ marginBottom: '4px', color: '#c4b5fd' }}>
            ✅ 스타일 프리셋 적용됨
          </div>
        )}
        {dnaPrompt && (
          <div style={{ color: '#a78bfa' }}>
            ✅ DNA 자산 적용됨
          </div>
        )}
      </div>
      
      {/* 생성 버튼 */}
      <button
        onClick={handleGenerate}
        disabled={isProcessing || totalScenes === 0}
        style={{
          width: '100%',
          padding: '12px',
          background: totalScenes > 0 ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : 'rgba(255, 255, 255, 0.1)',
          border: 'none',
          borderRadius: '8px',
          color: '#202124',
          fontSize: '14px',
          fontWeight: '600',
          cursor: totalScenes > 0 ? 'pointer' : 'not-allowed',
          opacity: isProcessing ? 0.6 : 1,
          transition: 'all 0.2s'
        }}
      >
        {isProcessing ? '⏳ 생성 중...' : `🎨 스토리보드 그리드 생성 (${totalScenes}개 씬)`}
      </button>
    </div>
  );
}
