/**
 * DNA 키워드 자동 추출기
 * 마스터 프롬프트에서 Characters, Locations, Key Props 추출
 */

/**
 * 마스터 프롬프트에서 DNA 키워드 추출
 * @param {object} masterPrompt - { characters: {}, locations: {}, keyProps: [] }
 * @returns {Array} - [{ name, type, source }]
 */
export function extractDNAKeywords(masterPrompt) {
  const keywords = [];
  
  if (!masterPrompt) return keywords;
  
  // 1. Characters 추출
  if (masterPrompt.characters) {
    Object.entries(masterPrompt.characters).forEach(([name, type]) => {
      keywords.push({
        name: name.trim(),
        type: 'character',
        category: 'Character',
        source: 'ai',
        aiType: type
      });
    });
  }
  
  // 2. Locations 추출
  if (masterPrompt.locations) {
    Object.entries(masterPrompt.locations).forEach(([name, description]) => {
      keywords.push({
        name: name.trim(),
        type: 'location',
        category: 'Location',
        source: 'ai',
        aiDescription: description
      });
    });
  }
  
  // 3. Key Props 추출
  if (masterPrompt.keyProps && Array.isArray(masterPrompt.keyProps)) {
    masterPrompt.keyProps.forEach(prop => {
      keywords.push({
        name: prop.trim(),
        type: 'prop',
        category: 'Prop',
        source: 'ai'
      });
    });
  }
  
  return keywords;
}

/**
 * 사용자 추가 키워드 생성
 * @param {string} name - 키워드 이름
 * @param {string} category - Character, Location, Prop
 * @returns {object}
 */
export function createCustomKeyword(name, category = 'Character') {
  return {
    name: name.trim(),
    type: category.toLowerCase(),
    category: category,
    source: 'custom'
  };
}

/**
 * 키워드 이름 업데이트
 * @param {Array} keywords - 키워드 배열
 * @param {string} oldName - 기존 이름
 * @param {string} newName - 새 이름
 * @returns {Array} - 업데이트된 키워드 배열
 */
export function updateKeywordName(keywords, oldName, newName) {
  return keywords.map(kw => 
    kw.name === oldName 
      ? { ...kw, name: newName.trim() }
      : kw
  );
}

/**
 * 키워드 삭제
 * @param {Array} keywords
 * @param {string} name
 * @returns {Array}
 */
export function deleteKeyword(keywords, name) {
  return keywords.filter(kw => kw.name !== name);
}

/**
 * 키워드별 그룹화
 * @param {Array} keywords
 * @returns {object} - { ai: [], custom: [] }
 */
export function groupKeywordsBySource(keywords) {
  return {
    ai: keywords.filter(kw => kw.source === 'ai'),
    custom: keywords.filter(kw => kw.source === 'custom')
  };
}
