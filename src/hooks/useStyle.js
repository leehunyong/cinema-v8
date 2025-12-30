/**
 * 스타일 관리 Custom Hook
 */

import { useState, useCallback, useMemo } from 'react';
import { 
  buildPrompt, 
  buildNegativePrompt, 
  hasSubOptions,
  getAllCategories,
  getStylesByCategory 
} from '../lib/style/styleBuilder.js';

/**
 * 스타일 시스템 Hook
 * @param {string} initialCategory - 초기 카테고리
 * @param {string} initialStyle - 초기 스타일
 * @returns {object}
 */
export function useStyle(initialCategory = 'realism', initialStyle = 'real_movie') {
  // 선택된 카테고리/스타일
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedStyle, setSelectedStyle] = useState(initialStyle);
  const [selectedSubOptions, setSelectedSubOptions] = useState([]);
  
  // 카테고리 변경 시 스타일 초기화
  const handleCategoryChange = useCallback((categoryId) => {
    setSelectedCategory(categoryId);
    const styles = getStylesByCategory(categoryId);
    if (styles.length > 0) {
      setSelectedStyle(styles[0].id);
      setSelectedSubOptions([]);
    }
  }, []);
  
  // 스타일 변경
  const handleStyleChange = useCallback((styleId) => {
    setSelectedStyle(styleId);
    setSelectedSubOptions([]);
  }, []);
  
  // 서브 옵션 토글
  const toggleSubOption = useCallback((optionId) => {
    setSelectedSubOptions(prev => {
      if (prev.includes(optionId)) {
        return prev.filter(id => id !== optionId);
      } else {
        return [...prev, optionId];
      }
    });
  }, []);
  
  // 서브 옵션 사용 가능 여부
  const canUseSubOptions = useMemo(() => {
    return hasSubOptions(selectedCategory, selectedStyle);
  }, [selectedCategory, selectedStyle]);
  
  // 최종 프롬프트 생성
  const finalPrompt = useMemo(() => {
    return buildPrompt(selectedCategory, selectedStyle, selectedSubOptions);
  }, [selectedCategory, selectedStyle, selectedSubOptions]);
  
  // 네거티브 프롬프트 생성
  const negativePrompt = useMemo(() => {
    return buildNegativePrompt(selectedCategory);
  }, [selectedCategory]);
  
  // 모든 카테고리
  const categories = useMemo(() => getAllCategories(), []);
  
  // 현재 카테고리의 스타일들
  const currentStyles = useMemo(() => {
    return getStylesByCategory(selectedCategory);
  }, [selectedCategory]);
  
  return {
    // 상태
    selectedCategory,
    selectedStyle,
    selectedSubOptions,
    
    // 액션
    setCategory: handleCategoryChange,
    setStyle: handleStyleChange,
    toggleSubOption,
    
    // 데이터
    categories,
    currentStyles,
    canUseSubOptions,
    
    // 결과
    finalPrompt,
    negativePrompt
  };
}
