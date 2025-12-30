/**
 * Cinema v8 - Main App
 * Google Stitch 스타일
 */

import { useState, useEffect } from 'react';
import './index.css';
import './stitch-style.css';

// Components
import ErrorBoundary from './components/common/ErrorBoundary';
import AppHeader from './components/common/AppHeader';
import TabNavigation from './components/common/TabNavigation';
import WelcomeScreen from './components/common/WelcomeScreen';
import SettingsModal from './components/common/SettingsModal';

import ScenarioTab from './components/tabs/ScenarioTab';
import VisualTab from './components/tabs/VisualTab';
import RenderTab from './components/tabs/RenderTab';

// Hooks
import { useScenario } from './hooks/useScenario';
import { useImageGeneration } from './hooks/useImageGeneration';

// Utils
import { loadApiKeys, saveApiKeys } from './utils/apiValidator';

function App() {
  // ========================================
  // 상태 관리
  // ========================================
  
  const [currentTab, setCurrentTab] = useState('scenario');
  const [hasStarted, setHasStarted] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [apiKeys, setApiKeys] = useState({});
  const [selectedModels, setSelectedModels] = useState({
    scenario: 'gemini-2.0-flash-exp',
    image: 'imagen-3.0-generate-001',
    video: 'veo'
  });
  
  // ========================================
  // Custom Hooks
  // ========================================
  
  const scenario = useScenario(apiKeys);
  const imageGen = useImageGeneration(apiKeys);
  
  // ========================================
  // 초기화
  // ========================================
  
  useEffect(() => {
    const loaded = loadApiKeys();
    if (loaded && Object.keys(loaded).length > 0) {
      setApiKeys(loaded);
    }
    
    try {
      const savedState = localStorage.getItem('cinema_has_started');
      if (savedState === 'true') {
        setHasStarted(true);
      }
    } catch (error) {
      console.error('상태 로드 실패:', error);
    }
  }, []);
  
  // ========================================
  // 핸들러
  // ========================================
  
  const handleApiKeysUpdate = (newKeys) => {
    setApiKeys(newKeys);
    saveApiKeys(newKeys);
  };
  
  const handleModelChange = (type, model) => {
    setSelectedModels(prev => ({
      ...prev,
      [type]: model
    }));
  };
  
  const handleGetStarted = () => {
    setHasStarted(true);
    localStorage.setItem('cinema_has_started', 'true');
  };
  
  const handleNewProject = () => {
    if (confirm('새 프로젝트를 시작하시겠습니까?\n\n현재 작업 내용이 초기화됩니다.')) {
      scenario.reset();
      imageGen.reset();
      setCurrentTab('scenario');
      localStorage.removeItem('cinema_has_started');
      window.location.reload();
    }
  };
  
  const handleGenerateScenario = async ({ script, episodeCount, episodeLength }) => {
    try {
      await scenario.generateScenario({
        script,
        episodeCount,
        episodeLength,
        model: selectedModels.scenario
      });
      setCurrentTab('visual');
    } catch (error) {
      console.error('시나리오 생성 실패:', error);
      alert('❌ 시나리오 생성에 실패했습니다.\n\n' + error.message);
    }
  };
  
  const handleGenerateGrid = async (config) => {
    try {
      await imageGen.generateGrid({
        ...config,
        analysisResult: scenario.analysisResult,
        model: selectedModels.image
      });
      setCurrentTab('render');
    } catch (error) {
      console.error('그리드 생성 실패:', error);
      alert('❌ 그리드 생성에 실패했습니다.\n\n' + error.message);
    }
  };
  
  const handleRenderVideo = async (config) => {
    try {
      alert('🎬 비디오 렌더링 기능은 준비 중입니다!');
    } catch (error) {
      console.error('비디오 렌더링 실패:', error);
      alert('❌ 비디오 렌더링에 실패했습니다.\n\n' + error.message);
    }
  };
  
  // ========================================
  // 렌더링
  // ========================================
  
  return (
    <ErrorBoundary>
      {/* Google Stitch 스타일 배경 */}
      <div style={{
        minHeight: '100vh',
        background: '#f8f9fa'
      }}>
        <div className="container" style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '24px'
        }}>
          {/* 헤더 */}
          <AppHeader
            onSettingsClick={() => setShowSettings(true)}
            onNewProject={handleNewProject}
            hasProject={scenario.hasResult}
          />
          
          {/* 메인 컨텐츠 */}
          {!hasStarted ? (
            <WelcomeScreen
              onGetStarted={handleGetStarted}
              hasApiKeys={Object.keys(apiKeys).length > 0}
            />
          ) : (
            <>
              {/* 탭 네비게이션 */}
              <TabNavigation
                currentTab={currentTab}
                onChange={setCurrentTab}
                analysisResult={scenario.analysisResult}
                imageResults={imageGen.imageResults}
              />
              
              {/* 탭 컨텐츠 - Card 스타일 */}
              <div className="card" style={{ marginTop: '24px' }}>
                {currentTab === 'scenario' && (
                  <ScenarioTab
                    onGenerate={handleGenerateScenario}
                    onReset={scenario.reset}
                    isProcessing={scenario.isProcessing}
                    progress={scenario.progress}
                    analysisResult={scenario.analysisResult}
                    selectedModels={selectedModels}
                    onModelChange={handleModelChange}
                  />
                )}
                
                {currentTab === 'visual' && (
                  <VisualTab
                    analysisResult={scenario.analysisResult}
                    imageResults={imageGen.imageResults}
                    onGenerateGrid={handleGenerateGrid}
                    isProcessing={imageGen.isProcessing}
                  />
                )}
                
                {currentTab === 'render' && (
                  <RenderTab
                    analysisResult={scenario.analysisResult}
                    imageResults={imageGen.imageResults}
                    onRenderVideo={handleRenderVideo}
                    isProcessing={false}
                    progress={null}
                    videoResults={null}
                    selectedModels={selectedModels}
                    onModelChange={handleModelChange}
                  />
                )}
              </div>
            </>
          )}
          
          {/* 설정 모달 */}
          <SettingsModal
            isOpen={showSettings}
            onClose={() => setShowSettings(false)}
            apiKeys={apiKeys}
            onApiKeysUpdate={handleApiKeysUpdate}
          />
        </div>
      </div>
    </ErrorBoundary>
  );
}

export default App;
