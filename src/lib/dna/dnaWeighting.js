/**
 * DNA 자산 가중치 시스템
 * 대표(Primary) 자산은 1.2x 가중치 적용
 */

const PRIMARY_WEIGHT = 1.2;
const NORMAL_WEIGHT = 1.0;

/**
 * 자산 가중치 가져오기
 * @param {object} asset - { isPrimary, dnaText, ... }
 * @returns {number}
 */
export function getAssetWeight(asset) {
  return asset.isPrimary ? PRIMARY_WEIGHT : NORMAL_WEIGHT;
}

/**
 * 가중치 적용된 프롬프트 생성
 * @param {Array} assets - 자산 배열
 * @param {string} keyword - 키워드
 * @returns {string} - 조합된 프롬프트
 */
export function buildWeightedPrompt(assets, keyword) {
  if (!assets || assets.length === 0) return '';
  
  const parts = [];
  
  // 대표 자산 먼저 (1.2x 강조)
  const primaryAssets = assets.filter(a => a.isPrimary && a.dnaText);
  if (primaryAssets.length > 0) {
    const primaryTexts = primaryAssets.map(a => a.dnaText).join(', ');
    parts.push(`[EMPHASIS 1.2x]: ${primaryTexts}`);
  }
  
  // 일반 자산
  const normalAssets = assets.filter(a => !a.isPrimary && a.dnaText);
  if (normalAssets.length > 0) {
    const normalTexts = normalAssets.map(a => a.dnaText).join(', ');
    parts.push(normalTexts);
  }
  
  return parts.join(', ');
}

/**
 * 모든 키워드의 DNA 프롬프트 조합
 * @param {Array} matchedKeywords - [{ keyword, assets: [...] }]
 * @returns {string}
 */
export function buildFullDNAPrompt(matchedKeywords) {
  const parts = [];
  
  matchedKeywords.forEach(({ keyword, assets }) => {
    if (assets && assets.length > 0) {
      const prompt = buildWeightedPrompt(assets, keyword);
      if (prompt) {
        parts.push(prompt);
      }
    }
  });
  
  return parts.join(', ');
}

/**
 * 대표 자산 개수 세기
 * @param {Array} assets
 * @returns {number}
 */
export function countPrimaryAssets(assets) {
  return assets.filter(a => a.isPrimary).length;
}

/**
 * 자산 통계
 * @param {Array} matchedKeywords
 * @returns {object}
 */
export function getAssetStats(matchedKeywords) {
  let totalAssets = 0;
  let totalPrimary = 0;
  let keywordsWithAssets = 0;
  let keywordsWithPrimary = 0;
  
  matchedKeywords.forEach(({ assets }) => {
    if (assets && assets.length > 0) {
      keywordsWithAssets++;
      totalAssets += assets.length;
      
      const primaryCount = countPrimaryAssets(assets);
      if (primaryCount > 0) {
        keywordsWithPrimary++;
        totalPrimary += primaryCount;
      }
    }
  });
  
  return {
    totalAssets,
    totalPrimary,
    keywordsWithAssets,
    keywordsWithPrimary,
    totalKeywords: matchedKeywords.length
  };
}

/**
 * 가중치 설명 텍스트
 * @param {boolean} isPrimary
 * @returns {string}
 */
export function getWeightDescription(isPrimary) {
  return isPrimary 
    ? '대표 이미지 (1.2배 강조)' 
    : '일반 이미지';
}
