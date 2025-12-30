/**
 * 스타일 프롬프트 빌더
 * 선택된 스타일과 옵션을 조합하여 최종 프롬프트 생성
 */

import { STYLE_CATEGORIES, SUB_OPTIONS_REALISM, COMMON_SUFFIX } from './stylePresets.js';

/**
 * 최종 프롬프트 생성
 * @param {string} categoryId - 카테고리 ID (realism, animation, artistic)
 * @param {string} styleId - 스타일 ID (real_movie, ghibli 등)
 * @param {string[]} subOptionIds - 서브 옵션 ID 배열 (실사 영화일 경우만)
 * @returns {string} 조합된 프롬프트
 */
export function buildPrompt(categoryId, styleId, subOptionIds = []) {
  const parts = [];
  
  // 1. 메인 스타일 Value 가져오기
  const category = STYLE_CATEGORIES[categoryId];
  if (!category) {
    console.error('Invalid category:', categoryId);
    return '';
  }
  
  const style = category.items.find(item => item.id === styleId);
  if (!style) {
    console.error('Invalid style:', styleId);
    return '';
  }
  
  parts.push(style.value);
  
  // 2. 서브 옵션 추가 (실사 영화 + 체크된 옵션들)
  if (style.hasSubOptions && subOptionIds.length > 0) {
    const subValues = [];
    
    // 모든 서브 옵션 카테고리 순회
    Object.values(SUB_OPTIONS_REALISM).forEach(group => {
      group.options.forEach(option => {
        if (subOptionIds.includes(option.id)) {
          subValues.push(option.value);
        }
      });
    });
    
    if (subValues.length > 0) {
      parts.push(...subValues);
    }
  }
  
  // 3. 공통 품질 향상 suffix 추가
  parts.push(COMMON_SUFFIX);
  
  // 4. 쉼표로 연결
  return parts.join(', ');
}

/**
 * 네거티브 프롬프트 생성
 * @param {string} categoryId - 카테고리 ID
 * @returns {string} 네거티브 프롬프트
 */
export function buildNegativePrompt(categoryId) {
  const category = STYLE_CATEGORIES[categoryId];
  return category ? category.negative : '';
}

/**
 * 스타일 정보 가져오기
 * @param {string} categoryId
 * @param {string} styleId
 * @returns {object|null}
 */
export function getStyleInfo(categoryId, styleId) {
  const category = STYLE_CATEGORIES[categoryId];
  if (!category) return null;
  
  const style = category.items.find(item => item.id === styleId);
  return style || null;
}

/**
 * 서브 옵션 사용 가능 여부 확인
 * @param {string} categoryId
 * @param {string} styleId
 * @returns {boolean}
 */
export function hasSubOptions(categoryId, styleId) {
  const style = getStyleInfo(categoryId, styleId);
  return style?.hasSubOptions === true;
}

/**
 * 모든 카테고리 목록 가져오기
 * @returns {Array}
 */
export function getAllCategories() {
  return Object.values(STYLE_CATEGORIES);
}

/**
 * 특정 카테고리의 스타일 목록 가져오기
 * @param {string} categoryId
 * @returns {Array}
 */
export function getStylesByCategory(categoryId) {
  const category = STYLE_CATEGORIES[categoryId];
  return category ? category.items : [];
}

/**
 * 서브 옵션 그룹 가져오기
 * @returns {object}
 */
export function getSubOptionGroups() {
  return SUB_OPTIONS_REALISM;
}
