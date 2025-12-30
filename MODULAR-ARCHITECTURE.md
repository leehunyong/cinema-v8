# Cinema v8 - 모듈화 아키텍처

## 📁 디렉토리 구조

```
src/
├── App.jsx                          # 메인 앱 (최소화)
├── main.jsx
├── index.css
│
├── components/                      # UI 컴포넌트
│   ├── tabs/                        # 탭별 컴포넌트
│   │   ├── ScenarioTab.jsx         # 시나리오 탭 전체
│   │   ├── VisualTab.jsx           # 비주얼 탭 전체
│   │   └── RenderTab.jsx           # 렌더링 탭 전체
│   │
│   ├── visual/                      # 비주얼 탭 하위 컴포넌트
│   │   ├── MasterPromptEditor.jsx  # 마스터 프롬프트 편집
│   │   ├── GeminiPromptViewer.jsx  # Gemini 프롬프트 뷰어
│   │   ├── StyleSelector.jsx       # 스타일 선택기 (NEW!)
│   │   ├── DNAAssetManager.jsx     # DNA 자산 관리 (이미 만듦)
│   │   ├── DNAPanel.jsx            # DNA 좌측 패널
│   │   ├── GridGenerator.jsx       # 그리드 생성기
│   │   └── GridViewer.jsx          # 그리드 뷰어
│   │
│   ├── common/                      # 공통 컴포넌트
│   │   ├── AIModelSelector.jsx     # AI 모델 선택 (있음)
│   │   ├── LoadingSpinner.jsx      # 로딩
│   │   ├── ErrorBoundary.jsx       # 에러 처리
│   │   └── Modal.jsx               # 모달
│   │
│   └── ui/                          # 기본 UI 요소
│       ├── Button.jsx
│       ├── Input.jsx
│       ├── Select.jsx
│       └── Checkbox.jsx
│
├── lib/                             # 비즈니스 로직
│   ├── scenarioEngine.js           # 시나리오 생성 (있음)
│   ├── imageEngine.js              # 이미지 생성 (있음)
│   ├── videoEngine.js              # 비디오 생성 (있음)
│   ├── assetStorage.js             # 자산 저장 (있음)
│   ├── modelConfig.js              # AI 모델 설정 (있음)
│   │
│   ├── style/                       # 스타일 시스템 (NEW!)
│   │   ├── stylePresets.js         # 스타일 프리셋 데이터
│   │   ├── styleBuilder.js         # 프롬프트 조립기
│   │   └── styleValidator.js       # 유효성 검사
│   │
│   └── dna/                         # DNA 시스템 (NEW!)
│       ├── dnaExtractor.js         # 키워드 추출
│       ├── dnaMatcher.js           # 자동 매칭
│       ├── dnaStorage.js           # DNA 저장
│       └── dnaWeighting.js         # 1.2x 가중치
│
├── hooks/                           # Custom Hooks
│   ├── useScenario.js              # 시나리오 훅
│   ├── useImageGeneration.js       # 이미지 생성 훅
│   ├── useStyle.js                 # 스타일 훅 (NEW!)
│   ├── useDNA.js                   # DNA 훅 (NEW!)
│   └── useAssets.js                # 자산 관리 훅
│
├── utils/                           # 유틸리티
│   ├── fileParser.js               # 파일 파싱
│   ├── imageUtils.js               # 이미지 처리
│   └── validators.js               # 검증
│
└── constants/                       # 상수
    ├── config.js                   # 앱 설정
    └── messages.js                 # 메시지
```

---

## 🎯 모듈별 책임

### 1. App.jsx (최소화!)
```javascript
- 전역 상태 관리만
- 탭 전환
- API 키 관리
- 라우팅
```

### 2. Tabs (탭 컴포넌트)
```javascript
ScenarioTab.jsx
- 시나리오 입력 폼
- AI 생성 버튼
- 결과 표시

VisualTab.jsx
- 하위 컴포넌트 조합
- 레이아웃만 관리

RenderTab.jsx
- 비디오 생성 UI
```

### 3. Visual 하위 컴포넌트
```javascript
StyleSelector.jsx
- 스타일 선택 UI
- 체크박스 관리
- styleBuilder 사용

DNAAssetManager.jsx
- 자산 업로드
- 자동 매칭
- 대표 이미지 지정

GridGenerator.jsx
- 그리드 생성 폼
- 진행률 표시
```

### 4. Lib (비즈니스 로직)
```javascript
styleBuilder.js
- buildPrompt(selections)
- buildNegativePrompt(style)

dnaMatcher.js
- autoMatch(keywords, assets)
- getPrimaryAssets(keyword)
- getWeight(asset)
```

### 5. Hooks (상태 관리)
```javascript
useStyle.js
- const [style, setStyle, buildPrompt] = useStyle()

useDNA.js
- const [assets, upload, match] = useDNA()
```

---

## 📦 작업 순서

### Phase 1: 인프라
1. 디렉토리 구조 생성
2. 공통 컴포넌트 (Button, Input 등)
3. 유틸리티 함수

### Phase 2: 스타일 시스템
1. stylePresets.js - 데이터
2. styleBuilder.js - 로직
3. StyleSelector.jsx - UI
4. useStyle.js - 훅

### Phase 3: DNA 시스템
1. dnaExtractor.js - 추출
2. dnaMatcher.js - 매칭
3. dnaWeighting.js - 가중치
4. useDNA.js - 훅

### Phase 4: 탭 리팩토링
1. VisualTab.jsx
2. ScenarioTab.jsx
3. RenderTab.jsx

### Phase 5: App.jsx 간소화
1. 탭 컴포넌트로 교체
2. 전역 상태만 관리

---

## ✅ 모듈화 원칙

1. **단일 책임**: 한 파일 = 한 가지 일
2. **재사용성**: 어디서든 import 가능
3. **테스트 가능**: 독립적으로 테스트
4. **명확한 인터페이스**: props/return 명확
5. **최소 의존성**: 필요한 것만 import

---

## 🚀 시작!
