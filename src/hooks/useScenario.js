/**
 * Scenario 관리 Custom Hook
 */

import { useState, useCallback } from 'react';
import { generateScenario } from '../lib/scenarioEngine.js';

/**
 * 시나리오 생성 Hook
 * @param {object} apiKeys - API 키 객체
 * @returns {object}
 */
export function useScenario(apiKeys) {
  const [analysisResult, setAnalysisResult] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState({ stage: '', status: '', percentage: 0 });
  const [error, setError] = useState(null);
  
  /**
   * 시나리오 생성
   */
  const generateScenarioHandler = useCallback(async ({ script, episodeCount, episodeLength, model }) => {
    setIsProcessing(true);
    setError(null);
    setProgress({ stage: 'scenario', status: '시나리오 분석 중...', percentage: 10 });
    
    try {
      // API 키 확인
      const requiredKey = 'google';
      if (!apiKeys[requiredKey]) {
        throw new Error(`${requiredKey} API 키가 필요합니다. 설정에서 API 키를 입력해주세요.`);
      }
      
      setProgress({ stage: 'scenario', status: 'AI 분석 시작...', percentage: 30 });
      
      // 설정 객체 생성
      const config = {
        episodes: episodeCount,
        episodeLength: episodeLength
      };
      
      // AI 시나리오 생성
      const result = await generateScenario(
        script,              // scenario
        '',                  // guideline (빈 문자열)
        config,              // config
        apiKeys[requiredKey], // apiKey
        (progressData) => {   // onProgress
          setProgress({
            stage: 'scenario',
            status: progressData.status || '처리 중...',
            percentage: progressData.percentage || 50
          });
        }
      );
      
      setProgress({ stage: 'scenario', status: '완료!', percentage: 100 });
      setAnalysisResult(result);
      
      return result;
      
    } catch (err) {
      console.error('시나리오 생성 실패:', err);
      setError(err.message || '시나리오 생성에 실패했습니다.');
      throw err;
    } finally {
      setIsProcessing(false);
      setTimeout(() => {
        setProgress({ stage: '', status: '', percentage: 0 });
      }, 1000);
    }
  }, [apiKeys]);
  
  /**
   * 초기화
   */
  const reset = useCallback(() => {
    setAnalysisResult(null);
    setError(null);
    setProgress({ stage: '', status: '', percentage: 0 });
  }, []);
  
  return {
    // 상태
    analysisResult,
    isProcessing,
    progress,
    error,
    
    // 액션
    generateScenario: generateScenarioHandler,
    reset,
    
    // 헬퍼
    hasResult: analysisResult !== null
  };
}
