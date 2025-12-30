/**
 * DNA 자동 매칭 시스템
 * 업로드된 자산과 DNA 키워드 자동 매칭
 */

/**
 * 파일명에서 키워드 추출
 * 예: "Character_치치_01.jpg" → { keyword: "치치", category: "Character" }
 * @param {string} fileName
 * @returns {object|null} - { keyword, category } or null
 */
export function parseFileName(fileName) {
  // 확장자 제거
  const nameWithoutExt = fileName.replace(/\.[^/.]+$/, '');
  
  // 패턴: Category_Keyword_Number
  const pattern = /^(Character|Location|Prop)_(.+?)(?:_\d+)?$/i;
  const match = nameWithoutExt.match(pattern);
  
  if (match) {
    return {
      keyword: match[2].trim(),
      category: match[1].charAt(0).toUpperCase() + match[1].slice(1).toLowerCase()
    };
  }
  
  return null;
}

/**
 * 키워드와 자산 자동 매칭
 * @param {Array} keywords - DNA 키워드 배열
 * @param {Array} assets - 자산 배열 (from IndexedDB)
 * @returns {Array} - 매칭 정보 배열
 */
export function autoMatchAssets(keywords, assets) {
  return keywords.map(keyword => {
    // 해당 키워드에 매칭되는 자산 찾기
    const matchedAssets = assets.filter(asset => 
      asset.keyword.toLowerCase() === keyword.name.toLowerCase()
    );
    
    return {
      keyword: keyword.name,
      type: keyword.type,
      category: keyword.category,
      source: keyword.source,
      assets: matchedAssets,
      hasAssets: matchedAssets.length > 0,
      primaryAsset: matchedAssets.find(a => a.isPrimary) || null
    };
  });
}

/**
 * 미등록 키워드 찾기
 * @param {Array} keywords
 * @param {Array} assets
 * @returns {Array} - 자산이 없는 키워드들
 */
export function findUnregisteredKeywords(keywords, assets) {
  return keywords.filter(keyword => {
    const hasAsset = assets.some(asset => 
      asset.keyword.toLowerCase() === keyword.name.toLowerCase()
    );
    return !hasAsset;
  });
}

/**
 * 대표 자산 가져오기
 * @param {string} keyword
 * @param {Array} assets
 * @returns {Array} - 대표 자산들
 */
export function getPrimaryAssets(keyword, assets) {
  return assets.filter(asset => 
    asset.keyword.toLowerCase() === keyword.toLowerCase() &&
    asset.isPrimary === true
  );
}

/**
 * 일반 자산 가져오기
 * @param {string} keyword
 * @param {Array} assets
 * @returns {Array}
 */
export function getNormalAssets(keyword, assets) {
  return assets.filter(asset => 
    asset.keyword.toLowerCase() === keyword.toLowerCase() &&
    asset.isPrimary !== true
  );
}

/**
 * 자산 상태 확인
 * @param {string} keyword
 * @param {Array} assets
 * @returns {string} - 'matched', 'unregistered', 'partial'
 */
export function getAssetStatus(keyword, assets) {
  const matched = assets.filter(asset => 
    asset.keyword.toLowerCase() === keyword.toLowerCase()
  );
  
  if (matched.length === 0) return 'unregistered';
  
  const hasPrimary = matched.some(a => a.isPrimary);
  if (hasPrimary) return 'matched';
  
  return 'partial';
}

/**
 * 배치 업로드 시 자동 매칭
 * @param {FileList} files - 업로드된 파일들
 * @returns {Array} - { file, keyword, category, autoMatched }
 */
export function batchMatchFiles(files) {
  const results = [];
  
  Array.from(files).forEach(file => {
    const parsed = parseFileName(file.name);
    
    results.push({
      file: file,
      keyword: parsed?.keyword || null,
      category: parsed?.category || 'Character',
      autoMatched: parsed !== null,
      fileName: file.name
    });
  });
  
  return results;
}
