/**
 * Image Generation 관리 Custom Hook
 */

import { useState, useCallback } from 'react';
import { generateStoryboardGrid } from '../lib/imageEngine.js';

/**
 * 이미지 생성 Hook
 * @param {object} apiKeys - API 키 객체
 * @returns {object}
 */
export function useImageGeneration(apiKeys) {
  const [imageResults, setImageResults] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState({ stage: '', status: '', percentage: 0 });
  const [error, setError] = useState(null);
  
  /**
   * 스토리보드 그리드 생성
   */
  const generateGrid = useCallback(async (config) => {
    setIsProcessing(true);
    setError(null);
    setProgress({ stage: 'image', status: '이미지 생성 준비...', percentage: 10 });
    
    try {
      // API 키 확인
      const requiredKey = 'google';  // 'googleGemini'가 아니라 'google'
      if (!apiKeys[requiredKey]) {
        throw new Error(`Google AI API 키가 필요합니다. 설정에서 API 키를 입력해주세요.`);
      }
      
      // 프롬프트 조합 (masterImage로 전달)
      const masterPrompt = [
        config.masterPrompt,
        config.stylePrompt,
        config.dnaPrompt
      ].filter(Boolean).join(', ');
      
      setProgress({ stage: 'image', status: '그리드 생성 중...', percentage: 30 });
      
      // analysisResult에서 해당 에피소드 찾기
      const episode = config.analysisResult?.episodes?.find(
        ep => ep.episode === config.episode
      );
      
      if (!episode) {
        throw new Error('에피소드를 찾을 수 없습니다.');
      }
      
      // 그리드 생성
      const result = await generateStoryboardGrid(
        episode,           // episode 객체
        masterPrompt,      // masterImage (프롬프트)
        apiKeys[requiredKey], // apiKey
        (progressData) => {   // onProgress
          setProgress({
            stage: 'image',
            status: progressData.status || '처리 중...',
            percentage: progressData.percentage || 50
          });
        }
      );
      
      setProgress({ stage: 'image', status: '완료!', percentage: 100 });
      setImageResults(result);
      
      return result;
      
    } catch (err) {
      console.error('이미지 생성 실패:', err);
      setError(err.message || '이미지 생성에 실패했습니다.');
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
    setImageResults(null);
    setError(null);
    setProgress({ stage: '', status: '', percentage: 0 });
  }, []);
  
  return {
    // 상태
    imageResults,
    isProcessing,
    progress,
    error,
    
    // 액션
    generateGrid,
    reset,
    
    // 헬퍼
    hasResult: imageResults !== null
  };
}
