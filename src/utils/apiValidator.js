/**
 * API 키 검증 유틸리티
 */

/**
 * API 키 형식 검증
 * @param {string} key - API 키
 * @param {string} provider - 제공자 (google, googleGemini, openai 등)
 * @returns {boolean}
 */
export function validateApiKeyFormat(key, provider) {
  if (!key || typeof key !== 'string') return false;
  
  // 기본 검증: 최소 길이
  if (key.length < 20) return false;
  
  // 제공자별 검증
  switch (provider) {
    case 'google':
    case 'googleGemini':
      // Google API 키는 AIza로 시작
      return key.startsWith('AIza');
      
    case 'openai':
      // OpenAI API 키는 sk-로 시작
      return key.startsWith('sk-');
      
    case 'anthropic':
      // Anthropic API 키는 sk-ant-로 시작
      return key.startsWith('sk-ant-');
      
    default:
      return true; // 알 수 없는 제공자는 기본 검증만
  }
}

/**
 * 필수 API 키 확인
 * @param {object} apiKeys - API 키 객체
 * @param {string[]} requiredKeys - 필수 키 목록
 * @returns {{ valid: boolean, missing: string[] }}
 */
export function checkRequiredKeys(apiKeys, requiredKeys) {
  const missing = [];
  
  for (const key of requiredKeys) {
    if (!apiKeys[key] || !validateApiKeyFormat(apiKeys[key], key)) {
      missing.push(key);
    }
  }
  
  return {
    valid: missing.length === 0,
    missing
  };
}

/**
 * API 키 이름을 사용자 친화적으로 변환
 * @param {string} key - API 키 이름
 * @returns {string}
 */
export function getApiKeyDisplayName(key) {
  const names = {
    'google': 'Google AI (Gemini)',
    'googleGemini': 'Google Gemini (이미지)',
    'openai': 'OpenAI (GPT)',
    'anthropic': 'Anthropic (Claude)'
  };
  
  return names[key] || key;
}

/**
 * API 키 마스킹 (보안)
 * @param {string} key - API 키
 * @returns {string}
 */
export function maskApiKey(key) {
  if (!key || key.length < 8) return '****';
  
  const start = key.substring(0, 4);
  const end = key.substring(key.length - 4);
  const middle = '*'.repeat(Math.min(key.length - 8, 20));
  
  return `${start}${middle}${end}`;
}

/**
 * LocalStorage에 API 키 저장 (암호화 권장)
 * @param {object} apiKeys - API 키 객체
 */
export function saveApiKeys(apiKeys) {
  try {
    localStorage.setItem('cinema_api_keys', JSON.stringify(apiKeys));
  } catch (error) {
    console.error('API 키 저장 실패:', error);
  }
}

/**
 * LocalStorage에서 API 키 불러오기
 * @returns {object}
 */
export function loadApiKeys() {
  try {
    const saved = localStorage.getItem('cinema_api_keys');
    return saved ? JSON.parse(saved) : {};
  } catch (error) {
    console.error('API 키 로드 실패:', error);
    return {};
  }
}
