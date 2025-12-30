/**
 * 앱 전역 설정
 */

export const APP_CONFIG = {
  name: 'Cinema AI Studio',
  version: '8.0.0',
  subtitle: '완전 모듈화 버전'
};

export const GRID_CONFIG = {
  rows: 3,
  cols: 4,
  totalPanels: 12,
  aspectRatio: '16:9'
};

export const VIDEO_CONFIG = {
  defaultSpeed: 1.0,
  minSpeed: 0.5,
  maxSpeed: 2.0,
  defaultDuration: 8.0,
  resolution: '1080p'
};

export const API_PROVIDERS = {
  google: {
    name: 'Google AI',
    keyPrefix: 'AIza',
    models: ['gemini-2.0-flash-exp', 'gemini-exp-1206']
  },
  googleGemini: {
    name: 'Google Gemini Image',
    keyPrefix: 'AIza',
    models: ['imagen-3.0-generate-001']
  },
  openai: {
    name: 'OpenAI',
    keyPrefix: 'sk-',
    models: ['gpt-4', 'gpt-3.5-turbo']
  }
};

export const STORAGE_KEYS = {
  apiKeys: 'cinema_api_keys',
  settings: 'cinema_settings',
  recentProjects: 'cinema_recent_projects'
};

export const DEFAULT_SETTINGS = {
  autoSave: true,
  showTips: true,
  theme: 'dark',
  language: 'ko'
};
