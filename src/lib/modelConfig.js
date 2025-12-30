// lib/ai/modelConfig.js - AI 모델 설정

export const AI_MODELS = {
  // 1단계: 시나리오 분석
  scenario: {
    'gemini-flash': {
      id: 'gemini-flash',
      name: 'Gemini 2.0 Flash',
      provider: 'Google',
      cost: 0,
      costPer: '무료',
      endpoint: 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-exp:generateContent',
      free: true,
      recommended: true,
      speed: '빠름'
    },
    'claude-sonnet': {
      id: 'claude-sonnet',
      name: 'Claude Sonnet 4',
      provider: 'Anthropic',
      cost: 0.13,
      costPer: '$0.13/분석',
      endpoint: 'https://api.anthropic.com/v1/messages',
      model: 'claude-sonnet-4-20250514',
      speed: '중간'
    },
    'gpt-4o': {
      id: 'gpt-4o',
      name: 'GPT-4o',
      provider: 'OpenAI',
      cost: 0.10,
      costPer: '$0.10/분석',
      endpoint: 'https://api.openai.com/v1/chat/completions',
      model: 'gpt-4o',
      speed: '빠름'
    }
  },

  // 2단계A: 프리뷰 그리드 (무료, 빠름)
  previewGrid: {
    'gemini-flash': {
      id: 'gemini-flash',
      name: 'Gemini 2.5 Flash',
      provider: 'Google',
      cost: 0,
      costPer: '무료',
      endpoint: 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-exp:generateContent',
      free: true,
      recommended: true,
      speed: '매우 빠름 ⚡⚡',
      quality: '프리뷰',
      description: '빠른 스케치용 그리드 (마스터 선택용)'
    }
  },

  // 2단계B: 최종 그리드 (유료, 고품질)
  finalGrid: {
    'gemini-3-pro': {
      id: 'gemini-3-pro',
      name: 'Gemini 3 Pro',
      provider: 'Google',
      cost: 0.02,
      costPer: '$0.02/이미지',
      endpoint: 'https://generativelanguage.googleapis.com/v1beta/models/gemini-3.0-pro:generateImage',
      recommended: true,
      speed: '빠름',
      quality: '고품질 ⭐',
      description: '마스터 + DNA 기반 최종 그리드'
    },
    'imagen-3': {
      id: 'imagen-3',
      name: 'Imagen 3',
      provider: 'Google',
      cost: 0.04,
      costPer: '$0.04/이미지',
      endpoint: 'https://generativelanguage.googleapis.com/v1beta/models/imagen-3.0-generate-001:predict',
      speed: '중간',
      quality: '최고품질 💎',
      description: '최고 품질 Contact Sheet'
    }
  },

  // 3단계: 시퀀스 그리드 이미지 (⭐ 핵심!)
  sequenceImage: {
    'gemini-3': {
      id: 'gemini-3',
      name: 'Gemini 3',
      provider: 'Google',
      cost: 0,
      costPer: '무료 (베타)',
      endpoint: 'https://generativelanguage.googleapis.com/v1beta/models/gemini-3.0-exp:generateImage',
      free: true,
      recommended: true,
      default: true,
      description: '12장 그리드 이미지 생성',
      beta: true
    },
    'dalle-3': {
      id: 'dalle-3',
      name: 'DALL-E 3',
      provider: 'OpenAI',
      cost: 0.04,
      costPer: '$0.04/장',
      endpoint: 'https://api.openai.com/v1/images/generations',
      model: 'dall-e-3'
    },
    'midjourney': {
      id: 'midjourney',
      name: 'Midjourney',
      provider: 'Midjourney',
      cost: 0.05,
      costPer: '$0.05/장',
      endpoint: 'https://api.midjourney.com/v1/imagine',
      description: '별도 구독 필요'
    }
  },

  // 4단계: 영상 생성
  video: {
    'veo-fast': {
      id: 'veo-fast',
      name: 'VEO 3.1 Fast',
      provider: 'Google',
      cost: 0.05,
      costPer: '$0.05/초',
      endpoint: 'https://generativelanguage.googleapis.com/v1beta/models/veo-3.1-fast:generateVideo',
      recommended: true,
      speed: '빠름 ⚡',
      quality: '표준'
    },
    'veo-pro': {
      id: 'veo-pro',
      name: 'VEO 3.1 Pro',
      provider: 'Google',
      cost: 0.10,
      costPer: '$0.10/초',
      endpoint: 'https://generativelanguage.googleapis.com/v1beta/models/veo-3.1-pro:generateVideo',
      speed: '중간',
      quality: '최고 💎'
    },
    'sora': {
      id: 'sora',
      name: 'OpenAI Sora',
      provider: 'OpenAI',
      cost: 0.20,
      costPer: '$0.20/초',
      endpoint: 'https://api.openai.com/v1/videos/generations',
      speed: '느림',
      quality: '프리미엄'
    },
    'runway': {
      id: 'runway',
      name: 'Runway Gen-3',
      provider: 'Runway',
      cost: 0.15,
      costPer: '$0.15/초',
      endpoint: 'https://api.runwayml.com/v1/generate',
      speed: '중간',
      quality: '고급'
    }
  }
};

// 해상도 옵션
export const RESOLUTIONS = {
  '1080p': { 
    name: '1080p (Full HD)', 
    width: 1920, 
    height: 1080,
    recommended: true
  },
  '4k': { 
    name: '4K (Ultra HD)', 
    width: 3840, 
    height: 2160,
    premium: true
  }
};

// 비율 옵션
export const ASPECT_RATIOS = {
  '16:9': { 
    name: '16:9 (와이드)', 
    ratio: 1.778,
    recommended: true,
    use: '영화, 드라마'
  },
  '9:16': { 
    name: '9:16 (세로)', 
    ratio: 0.5625,
    use: '숏폼, 릴스'
  },
  '4:3': { 
    name: '4:3 (클래식)', 
    ratio: 1.333,
    use: '레트로, TV'
  },
  '1:1': { 
    name: '1:1 (정사각형)', 
    ratio: 1.0,
    use: 'SNS 포스트'
  }
};

// 기본 선택 모델
export const DEFAULT_MODELS = {
  scenario: 'gemini-flash',
  previewGrid: 'gemini-flash',
  finalGrid: 'gemini-3-pro',  // ⭐ Gemini 3 Pro 기본값!
  sequenceImage: 'gemini-3',
  video: 'veo-fast',
  resolution: '1080p',
  aspectRatio: '16:9'
};

// 비용 계산기
export function calculateCost(config, sequenceCount = 22, videoDuration = 8) {
  const costs = {
    scenario: AI_MODELS.scenario[config.scenario]?.cost || 0,
    previewGrid: 0, // 프리뷰는 무료
    finalGrid: AI_MODELS.finalGrid && AI_MODELS.finalGrid[config.finalGrid] ? AI_MODELS.finalGrid[config.finalGrid].cost : 0,
    sequenceImage: AI_MODELS.sequenceImage && AI_MODELS.sequenceImage[config.sequenceImage] ? (AI_MODELS.sequenceImage[config.sequenceImage].cost || 0) * sequenceCount : 0,
    video: AI_MODELS.video && AI_MODELS.video[config.video] ? (AI_MODELS.video[config.video].cost || 0) * sequenceCount * videoDuration : 0
  };

  return {
    ...costs,
    total: Object.values(costs).reduce((sum, cost) => sum + cost, 0),
    breakdown: costs
  };
}

// API 키 관리
export const API_KEYS = {
  google: null,
  anthropic: null,
  openai: null,
  midjourney: null,
  runway: null
};

export function setApiKey(provider, key) {
  API_KEYS[provider] = key;
  // localStorage에 저장 (보안 주의!)
  if (typeof window !== 'undefined') {
    localStorage.setItem(`api_key_${provider}`, key);
  }
}

export function getApiKey(provider) {
  if (API_KEYS[provider]) return API_KEYS[provider];
  
  // localStorage에서 불러오기
  if (typeof window !== 'undefined') {
    return localStorage.getItem(`api_key_${provider}`);
  }
  
  return null;
}

export function clearApiKeys() {
  Object.keys(API_KEYS).forEach(provider => {
    API_KEYS[provider] = null;
    if (typeof window !== 'undefined') {
      localStorage.removeItem(`api_key_${provider}`);
    }
  });
}

// 모델별 필요한 API 키 확인
export function getRequiredApiKey(modelId) {
  for (const category of Object.values(AI_MODELS)) {
    for (const model of Object.values(category)) {
      if (model.id === modelId) {
        return model.provider.toLowerCase();
      }
    }
  }
  return null;
}
