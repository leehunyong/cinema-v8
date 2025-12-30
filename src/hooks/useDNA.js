/**
 * DNA 관리 Custom Hook
 */

import { useState, useEffect, useCallback, useMemo } from 'react';
import { extractDNAKeywords, createCustomKeyword } from '../lib/dna/dnaExtractor.js';
import { autoMatchAssets, getAssetStatus } from '../lib/dna/dnaMatcher.js';
import { buildFullDNAPrompt, getAssetStats } from '../lib/dna/dnaWeighting.js';
import { getAllAssets } from '../lib/assetStorage.js';

/**
 * DNA 시스템 Hook
 * @param {object} masterPrompt - AI가 생성한 마스터 프롬프트
 * @returns {object}
 */
export function useDNA(masterPrompt = null) {
  const [keywords, setKeywords] = useState([]);
  const [assets, setAssets] = useState([]);
  const [loading, setLoading] = useState(false);
  
  // 마스터 프롬프트에서 키워드 자동 추출
  useEffect(() => {
    if (masterPrompt) {
      const extracted = extractDNAKeywords(masterPrompt);
      setKeywords(extracted);
    }
  }, [masterPrompt]);
  
  // 자산 로드
  const loadAssets = useCallback(async () => {
    setLoading(true);
    try {
      const allAssets = await getAllAssets();
      setAssets(allAssets);
    } catch (error) {
      console.error('자산 로드 실패:', error);
    } finally {
      setLoading(false);
    }
  }, []);
  
  useEffect(() => {
    loadAssets();
  }, [loadAssets]);
  
  // 커스텀 키워드 추가
  const addCustomKeyword = useCallback((name, category = 'Character') => {
    const newKeyword = createCustomKeyword(name, category);
    setKeywords(prev => [...prev, newKeyword]);
  }, []);
  
  // 키워드 삭제
  const removeKeyword = useCallback((name) => {
    setKeywords(prev => prev.filter(kw => kw.name !== name));
  }, []);
  
  // 자동 매칭 정보
  const matchedKeywords = useMemo(() => {
    return autoMatchAssets(keywords, assets);
  }, [keywords, assets]);
  
  // 최종 DNA 프롬프트
  const dnaPrompt = useMemo(() => {
    return buildFullDNAPrompt(matchedKeywords);
  }, [matchedKeywords]);
  
  // 통계
  const stats = useMemo(() => {
    return getAssetStats(matchedKeywords);
  }, [matchedKeywords]);
  
  // 각 키워드별 상태
  const keywordStatuses = useMemo(() => {
    const statuses = {};
    keywords.forEach(kw => {
      statuses[kw.name] = getAssetStatus(kw.name, assets);
    });
    return statuses;
  }, [keywords, assets]);
  
  return {
    // 상태
    keywords,
    assets,
    loading,
    
    // 액션
    addCustomKeyword,
    removeKeyword,
    refreshAssets: loadAssets,
    
    // 데이터
    matchedKeywords,
    dnaPrompt,
    stats,
    keywordStatuses,
    
    // 헬퍼
    hasAssets: stats.totalAssets > 0,
    isFullyMatched: keywords.length > 0 && stats.keywordsWithAssets === keywords.length
  };
}
