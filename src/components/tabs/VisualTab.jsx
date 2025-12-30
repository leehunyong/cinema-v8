/**
 * Visual Tab
 * 비주얼 탭 전체 (모든 하위 컴포넌트 통합)
 */

import React, { useState } from 'react';
import MasterPromptEditor from '../visual/MasterPromptEditor.jsx';
import StyleSelector from '../visual/StyleSelector.jsx';
import DNAAssetManager from '../visual/DNAAssetManager.jsx';
import GridGenerator from '../visual/GridGenerator.jsx';
import GridViewer from '../visual/GridViewer.jsx';
import { useDNA } from '../../hooks/useDNA.js';

export default function VisualTab({ 
  analysisResult,
  imageResults,
  onGenerateGrid,
  isProcessing 
}) {
  const [masterPrompt, setMasterPrompt] = useState(analysisResult?.masterPrompt || null);
  const [stylePrompt, setStylePrompt] = useState('');
  const [styleNegative, setStyleNegative] = useState('');
  
  // DNA Hook
  const {
    keywords,
    dnaPrompt,
    stats,
    refreshAssets
  } = useDNA(analysisResult?.masterPrompt);
  
  // 스타일 변경 핸들러
  const handleStyleChange = ({ prompt, negative }) => {
    setStylePrompt(prompt);
    setStyleNegative(negative);
  };
  
  // 마스터 프롬프트 수정
  const handleMasterPromptUpdate = (newPrompt) => {
    setMasterPrompt(newPrompt);
  };
  
  // 그리드 생성
  const handleGenerateGrid = (config) => {
    if (onGenerateGrid) {
      onGenerateGrid({
        ...config,
        masterPrompt,
        stylePrompt,
        styleNegative,
        dnaPrompt
      });
    }
  };
  
  return (
    <div style={{ display: 'flex', gap: '20px' }}>
      {/* 좌측 패널 - DNA 자산 */}
      <div style={{ width: '300px', flexShrink: 0 }}>
        <div className="card">
          <h3 style={{ fontSize: '16px', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span>🧬 DNA 자산 관리</span>
          </h3>
          
          {/* DNA 통계 */}
          {keywords.length > 0 && (
            <div style={{
              padding: '12px',
              background: 'rgba(96, 165, 250, 0.1)',
              borderRadius: '8px',
              marginBottom: '12px',
              fontSize: '12px'
            }}>
              <div>키워드: {keywords.length}개</div>
              <div>자산: {stats.totalAssets}개</div>
              <div>대표 이미지: {stats.totalPrimary}개</div>
            </div>
          )}
          
          <DNAAssetManager 
            keywords={keywords}
            onAssetsChange={refreshAssets}
          />
        </div>
      </div>
      
      {/* 중앙 - 메인 컨텐츠 */}
      <div style={{ flex: 1 }}>
        <div className="card">
          <h2 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '16px' }}>
            🎨 비주얼 마스터링
          </h2>
          
          {/* 마스터 프롬프트 */}
          <MasterPromptEditor 
            masterPrompt={masterPrompt}
            onUpdate={handleMasterPromptUpdate}
          />
          
          {/* 스타일 선택 */}
          <StyleSelector 
            onStyleChange={handleStyleChange}
          />
          
          {/* 그리드 생성기 */}
          <GridGenerator 
            analysisResult={analysisResult}
            masterPrompt={masterPrompt}
            stylePrompt={stylePrompt}
            dnaPrompt={dnaPrompt}
            onGenerate={handleGenerateGrid}
            isProcessing={isProcessing}
          />
        </div>
      </div>
      
      {/* 우측 패널 - 그리드 뷰어 */}
      <div style={{ width: '300px', flexShrink: 0 }}>
        <div className="card">
          <h3 style={{ fontSize: '16px', marginBottom: '16px' }}>
            👁️ 그리드 뷰어
          </h3>
          {imageResults ? (
            <GridViewer 
              imageResults={imageResults}
              onRegenerate={() => {
                // 재생성 로직
                alert('재생성 기능은 준비 중입니다!');
              }}
              onDownload={() => {
                // 다운로드 로직
                alert('다운로드 기능은 준비 중입니다!');
              }}
            />
          ) : (
            <div style={{
              padding: '20px',
              textAlign: 'center',
              color: '#5f6368',
              fontSize: '12px',
              fontStyle: 'italic'
            }}>
              그리드 생성 후<br />미리보기가 표시됩니다
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
