// components/AIModelSelector.jsx - AI 모델 선택 UI

import { useState, useEffect } from 'react';
import { Sparkles, Zap, Crown, DollarSign, Info } from 'lucide-react';
import { AI_MODELS, DEFAULT_MODELS, calculateCost } from '../lib/modelConfig';

export default function AIModelSelector({ selectedModels, onModelChange, sequenceCount = 22 }) {
  const [showCostBreakdown, setShowCostBreakdown] = useState(false);
  const cost = calculateCost(selectedModels, sequenceCount);

  return (
    <div className="model-selector">
      <h3 className="selector-title">🤖 AI 모델 설정</h3>

      {/* 1단계: 시나리오 분석 */}
      <div className="model-stage">
        <div className="stage-header">
          <span className="stage-number">1️⃣</span>
          <h4>시나리오 분석</h4>
        </div>
        <div className="model-options">
          {Object.values(AI_MODELS.scenario).map(model => (
            <label key={model.id} className="model-option">
              <input
                type="radio"
                name="scenario"
                value={model.id}
                checked={selectedModels.scenario === model.id}
                onChange={() => onModelChange('scenario', model.id)}
              />
              <div className="model-card">
                <div className="model-header">
                  <span className="model-name">{model.name}</span>
                  {model.free && <span className="badge-free">무료 🎁</span>}
                  {model.recommended && <span className="badge-recommended">추천</span>}
                </div>
                <div className="model-info">
                  <span className="model-cost">{model.costPer}</span>
                  <span className="model-speed">{model.speed}</span>
                </div>
              </div>
            </label>
          ))}
        </div>
      </div>

      {/* 2단계: 이미지 생성 */}
      <div className="model-stage">
        <div className="stage-header">
          <span className="stage-number">2️⃣</span>
          <h4>이미지 생성</h4>
        </div>

        {/* 시퀀스 그리드 ⭐ */}
        <div className="subsection highlight">
          <div className="subsection-label">
            <Crown size={14} />
            <span>시퀀스 그리드 ({sequenceCount}개 생성)</span>
          </div>
          <div className="model-options">
            {Object.values(AI_MODELS.sequenceImage).map(model => (
              <label key={model.id} className="model-option">
                <input
                  type="radio"
                  name="sequenceImage"
                  value={model.id}
                  checked={selectedModels.sequenceImage === model.id}
                  onChange={() => onModelChange('sequenceImage', model.id)}
                />
                <div className="model-card">
                  <div className="model-header">
                    <span className="model-name">{model.name}</span>
                    {model.free && <span className="badge-free">무료 (베타)</span>}
                    {model.default && <span className="badge-default">기본값</span>}
                  </div>
                  <div className="model-info">
                    <span className="model-cost">{model.costPer}</span>
                    {model.description && (
                      <span className="model-desc">{model.description}</span>
                    )}
                  </div>
                </div>
              </label>
            ))}
          </div>
        </div>
      </div>

      {/* 3단계: 영상 생성 */}
      <div className="model-stage">
        <div className="stage-header">
          <span className="stage-number">3️⃣</span>
          <h4>영상 생성 ({sequenceCount}개 × 8초)</h4>
        </div>
        <div className="model-options">
          {Object.values(AI_MODELS.video).map(model => (
            <label key={model.id} className="model-option">
              <input
                type="radio"
                name="video"
                value={model.id}
                checked={selectedModels.video === model.id}
                onChange={() => onModelChange('video', model.id)}
              />
              <div className="model-card">
                <div className="model-header">
                  <span className="model-name">{model.name}</span>
                  {model.recommended && <span className="badge-recommended">추천</span>}
                </div>
                <div className="model-info">
                  <span className="model-cost">{model.costPer}</span>
                  <span className="model-quality">{model.quality}</span>
                  <span className="model-speed">{model.speed}</span>
                </div>
              </div>
            </label>
          ))}
        </div>
      </div>

      {/* 비용 계산기 */}
      <div className="cost-calculator">
        <button 
          className="cost-toggle"
          onClick={() => setShowCostBreakdown(!showCostBreakdown)}
        >
          <DollarSign size={16} />
          <span>예상 총 비용: ${cost.total.toFixed(2)}</span>
          <span className="cost-krw">(약 {(cost.total * 1320).toLocaleString()}원)</span>
        </button>

        {showCostBreakdown && (
          <div className="cost-breakdown">
            <div className="cost-item">
              <span>시나리오 분석:</span>
              <span>${cost.scenario.toFixed(2)}</span>
            </div>
            <div className="cost-item">
              <span>마스터 이미지:</span>
              <span>${cost.masterImage.toFixed(2)}</span>
            </div>
            <div className="cost-item highlight">
              <span>시퀀스 그리드 ({sequenceCount}개):</span>
              <span>${cost.sequenceImage.toFixed(2)}</span>
            </div>
            <div className="cost-item">
              <span>영상 생성 ({sequenceCount}개):</span>
              <span>${cost.video.toFixed(2)}</span>
            </div>
            <div className="cost-divider"></div>
            <div className="cost-total">
              <span>총합:</span>
              <span>${cost.total.toFixed(2)}</span>
            </div>
          </div>
        )}
      </div>

      {/* 무료 조합 안내 */}
      {cost.total === 0 && (
        <div className="free-notice">
          <Sparkles size={16} />
          <span>완전 무료 조합! 🎉</span>
        </div>
      )}
    </div>
  );
}
