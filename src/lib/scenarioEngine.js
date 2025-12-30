// lib/scenarioEngine.js - 8초 무결성 + 가변 씬 밀도 (1~12개)

/**
 * Cinema AI Studio - Phase 1 완성판
 * 
 * 핵심 물리 로직:
 * 1. 8.00초 무결성: 모든 시퀀스는 정확히 8.00초
 * 2. 가변 씬 밀도: 시나리오 긴박도에 따라 1~12개 씬 자동 결정
 * 3. Dynamic N-Value: 키워드 분석으로 씬 개수 자동 조절
 * 4. Final Frame Lock: 마지막 씬이 나머지 시간 흡수
 * 5. Elastic Recovery: 씬 최소 0.40초 보장
 */

const TARGET_TIME = 8.00;
const MIN_SCENE_DURATION = 0.40;
const MAX_SCENES = 12;
const MIN_SCENES = 1;

export async function generateScenario(scenario, guideline, config, apiKey, onProgress) {
  console.log('🎬 시나리오 생성 시작...');
  
  // config에 시나리오 추가
  const configWithScenario = {
    ...config,
    scenario: scenario
  };
  
  // ========================================
  // STEP 1: 전체 개요 생성 (짧음!)
  // ========================================
  console.log('\n📋 STEP 1: 에피소드 개요 생성 중...');
  
  const outlinePrompt = `당신은 시나리오 작가입니다.

<사용자_시나리오>
${scenario}
</사용자_시나리오>

<제작_지침>
${guideline || '없음'}
</제작_지침>

위 내용을 바탕으로 ${config.episodes}개 에피소드의 개요를 생성하세요.

각 에피소드마다:
- episode: 에피소드 번호 (1~${config.episodes})
- title: 에피소드 제목 (한국어, 5-10자)
- summary: 핵심 줄거리 (2-3문장)

출력 형식 (JSON만):
\`\`\`json
{
  "episodes": [
    {"episode": 1, "title": "...", "summary": "..."},
    {"episode": 2, "title": "...", "summary": "..."}
  ]
}
\`\`\``;

  let episodeOutlines = [];
  
  try {
    const outlineResponse = await callGeminiAPI(outlinePrompt, apiKey);
    const outlineData = parseOutlineResponse(outlineResponse, config.episodes);
    episodeOutlines = outlineData.episodes;
    console.log('✅ 개요 생성 완료:', episodeOutlines.map(e => e.title));
  } catch (error) {
    console.warn('⚠️ 개요 생성 실패, 기본값 사용');
    for (let i = 0; i < config.episodes; i++) {
      episodeOutlines.push({
        episode: i + 1,
        title: `Episode ${i + 1}`,
        summary: `에피소드 ${i + 1}의 이야기`
      });
    }
  }
  
  // ========================================
  // STEP 2: 에피소드 1만 상세 생성
  // ========================================
  console.log('\n📝 STEP 2: 에피소드 1 상세 생성 중...');
  
  const episodes = [];
  const outline = episodeOutlines[0]; // 첫 번째 에피소드만
  
  const episode1 = await generateEpisode(
    outline.episode,
    outline.title,
    outline.summary,
    configWithScenario,
    guideline,
    apiKey,
    onProgress
  );
  
  episodes.push(episode1);
  
  if (onProgress) {
    onProgress({
      current: 1,
      total: 1,
      percentage: 100,
      status: `에피소드 1 완료 (나머지는 나중에 생성)`
    });
  }
  
  return {
    version: '5.5.0',
    generatedAt: new Date().toISOString(),
    config: configWithScenario,
    outlines: episodeOutlines,  // 전체 개요 저장!
    episodes: episodes,
    statistics: calculateStatistics(episodes)
  };
}

async function generateEpisode(episodeNumber, menu, summary, config, guideline, apiKey, onProgress) {
  const sequenceCount = Math.floor((config.duration * 60) / 8);
  
  console.log(`📊 에피소드 ${episodeNumber}: ${sequenceCount}개 시퀀스 생성 목표`);
  
  if (onProgress) {
    onProgress({
      current: episodeNumber - 1,
      total: config.episodes,
      percentage: Math.round(((episodeNumber - 1) / config.episodes) * 100),
      status: `에피소드 ${episodeNumber} 생성 중...`,
      detail: `${menu} 시나리오 작성 (시퀀스 ${sequenceCount}개)`
    });
  }
  
  const prompt = buildEpisodePrompt(episodeNumber, menu, summary, sequenceCount, guideline, config);
  
  try {
    const response = await callGeminiAPI(prompt, apiKey);
    const episodeData = parseEpisodeResponse(response, episodeNumber, menu, sequenceCount);
    
    // 8초 무결성 검증 및 보정
    episodeData.sequences = ensureEightSecondIntegrity(episodeData.sequences);
    
    // 시퀀스 개수 검증 및 보충
    if (episodeData.sequences.length < sequenceCount) {
      console.warn(`⚠️ 부족한 시퀀스 보충: ${episodeData.sequences.length} → ${sequenceCount}`);
      episodeData.sequences = fillMissingSequences(episodeData.sequences, sequenceCount);
    }
    
    console.log(`✅ 에피소드 ${episodeNumber}: ${menu} - ${episodeData.sequences.length}/${sequenceCount}개 시퀀스`);
    
    return episodeData;
    
  } catch (error) {
    console.error(`❌ 에피소드 ${episodeNumber} 실패:`, error);
    return createFallbackEpisode(episodeNumber, menu, sequenceCount);
  }
}

function buildEpisodePrompt(episodeNumber, menu, summary, sequenceCount, guideline, config) {
  const userScenario = config.scenario || '';
  
  return `<role>You are an award-winning trailer director + cinematographer + storyboard artist.</role>

<episode_outline>
에피소드 번호: ${episodeNumber}
제목: ${menu}
줄거리: ${summary}
</episode_outline>

<CRITICAL_INSTRUCTION>
🚨 절대 규칙:

1. 사용자가 입력필드에 입력한 시나리오와 적용된 지침을 기반으로
2. 에피소드 ${episodeNumber}의 창의적인 스토리보드 시나리오를 작성하세요
3. 지침의 모든 제약 조건, 금지 사항, 사용 규칙을 100% 준수하면서 작성

중요:
- 지침을 그대로 복사하지 마세요
- 지침을 따르는 구체적인 장면과 액션을 창작하세요
- 모든 제약 조건을 지키면서 생동감 있는 시나리오를 만드세요

어떤 제약 조건도 임의로 변경하거나 무시하지 마세요!
</CRITICAL_INSTRUCTION>

<user_input_scenario>
${userScenario}
</user_input_scenario>

<applied_guideline>
${guideline || '없음'}
</applied_guideline>

<task>
위의 사용자 입력 시나리오와 적용된 지침을 기반으로 에피소드 ${episodeNumber}의 스토리보드를 작성하세요.
에피소드 제목: ${menu}

중요: 
- **사용자 입력 시나리오와 적용된 지침을 100% 정확히 반영하세요!**
- 시나리오에 등장하는 캐릭터와 사건만 사용하세요
- 임의로 내용을 추가하거나 변경하지 마세요

**DNA 키워드 분석 (중요!):**
시나리오에 등장하는 모든 피사체를 파악해서 characters 배열에 넣어주세요:
1. 캐릭터/동물: 사람 이름, 동물 이름 (예: 치치, 쏭쏭, 강아지, 고양이)
2. 중요 소품: 자주 등장하거나 중요한 물건
3. 제외 대상: 일반 명사 (예: 사람, 물건, 곳), 장소 (예: 공원, 집)

**핵심 규칙 - 절대 줄이지 마세요:**
- 소품/물건의 색상, 크기, 재질 등 모든 형용사와 수식어를 포함해야 합니다
- 시나리오에서 사용된 표현을 정확히 그대로 사용하세요
- 단순화하거나 요약하지 마세요

예시:
- 시나리오: "귀여운 분홍색 다섯 손가락 요리 장갑" 
  → characters: "귀여운 분홍색 다섯 손가락 요리 장갑" ✅
  → characters: "분홍 장갑" ❌ (형용사 생략)
  → characters: "장갑" ❌ (과도한 단순화)

- 시나리오: "빨간 리본이 달린 곰 인형"
  → characters: "빨간 리본이 달린 곰 인형" ✅
  → characters: "곰 인형" ❌

- 시나리오: "오래된 나무 액자"
  → characters: "오래된 나무 액자" ✅
  → characters: "액자" ❌
</task>

<specifications>
- **총 ${sequenceCount}개 시퀀스 (필수!)**
- 각 시퀀스: 정확히 8.00초
- 장르: ${config.genre || 'Drama'}
- 스타일: ${config.visualStyle || 'Cinematic'}

⚠️ 중요: 반드시 ${sequenceCount}개의 시퀀스를 모두 생성해야 합니다!
시퀀스가 부족하면 안 됩니다. 정확히 ${sequenceCount}개를 만들어주세요.
</specifications>

<step_4_keyframes>
각 시퀀스마다 씬 개수(N)를 1~12개 사이로 자율 결정하세요.

긴박한 시퀀스 (액션, 추격): N = 7~12개
서사적 시퀀스 (대화, 회상): N = 1~3개

중요: 모든 씬의 duration 합계는 반드시 8.00초!

Format: [씬# | duration | shot type] - Action, Camera, Lighting, Sound
</step_4_keyframes>

**출력 형식 (2개 JSON 분리):**

먼저 메타데이터 JSON (짧게):
\`\`\`json
{
  "characters": ["캐릭터1", "동물1", "소품1", "소품2", "..."]
}
\`\`\`

그 다음 시나리오 JSON (메인):
\`\`\`json
{
  "episode": ${episodeNumber},
  "title": "시나리오를 분석해서 매력적인 에피소드 제목을 만들어주세요 (15자 이내)",
  "sequences": [
    {
      "number": 1,
      "duration": 8.0,
      "type": "intro",
      "description": "시퀀스 설명",
      "sceneCount": 3,
      "scenes": [
        {
          "number": 1,
          "duration": 2.5,
          "shotType": "Wide Shot",
          "action": "핵심 동작만 간결하게 (10-15단어)",
          "camera": "Static",
          "lighting": "Natural",
          "sound": "Ambient"
        }
      ]
    }
  ]
}
\`\`\`

🚨 중요: 
1. 반드시 2개의 JSON을 각각 \`\`\`json ... \`\`\` 블록으로 분리해서 출력하세요
2. 첫 번째는 characters만, 두 번째는 episode + sequences
3. veoPrompt 필드는 생성하지 마세요! (action, camera, lighting만)
4. action은 핵심만 간결하게 작성 (10-15단어)
5. 각 시퀀스의 씬 개수는 자유롭게 조절하되, 합계는 정확히 8.00초!

⚠️ 절대 JSON을 중간에 끊지 마세요! 반드시 22개 시퀀스 모두 완성하세요!`;
}

function ensureEightSecondIntegrity(sequences) {
  return sequences.map(seq => {
    let scenes = seq.scenes || [];
    
    // 씬이 없으면 기본 1개 생성
    if (scenes.length === 0) {
      scenes = [{
        number: 1,
        duration: 8.0,
        shotType: "Wide Shot",
        action: seq.description || "시퀀스 내용",
        camera: "Static",
        lighting: "Natural",
        sound: "Ambient"
      }];
    }
    
    // 총 시간 계산
    let totalTime = scenes.reduce((sum, scene) => sum + (scene.duration || 0), 0);
    
    // 8초와 차이 계산
    const diff = TARGET_TIME - totalTime;
    
    if (Math.abs(diff) > 0.01) {
      console.log(`⚠️ 시퀀스 ${seq.number} 보정: ${totalTime.toFixed(2)}s → 8.00s`);
      
      // Final Frame Lock: 마지막 씬이 차이 흡수
      const lastScene = scenes[scenes.length - 1];
      lastScene.duration = Math.max(MIN_SCENE_DURATION, (lastScene.duration || 0) + diff);
      
      // 재계산
      totalTime = scenes.reduce((sum, scene) => sum + scene.duration, 0);
    }
    
    // Elastic Recovery: 최소 시간 보장
    scenes = scenes.map(scene => ({
      ...scene,
      duration: Math.max(MIN_SCENE_DURATION, scene.duration)
    }));
    
    return {
      ...seq,
      duration: TARGET_TIME,
      sceneCount: scenes.length,
      scenes: scenes
    };
  });
}

async function callGeminiAPI(prompt, apiKey) {
  // Mock 모드
  if (apiKey === 'mock' || apiKey === 'test' || apiKey === 'demo') {
    console.log('🎭 Mock 모드: 폴백 데이터 사용');
    await new Promise(resolve => setTimeout(resolve, 500));
    throw new Error('Mock mode - using fallback');
  }
  
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-exp:generateContent?key=${apiKey}`;
  
  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
          temperature: 0.8,
          maxOutputTokens: 8192  // 원래 작동하던 값
        }
      })
    });
    
    if (!response.ok) {
      const errorText = await response.text();
      console.error('Gemini API 오류:', response.status, errorText);
      
      // 429 등 오류 시 폴백으로 처리
      throw new Error(`Gemini API Error: ${response.status}`);
    }
    
    const data = await response.json();
    return data.candidates?.[0]?.content?.parts?.[0]?.text || '';
    
  } catch (error) {
    console.warn('⚠️ API 실패, 폴백 데이터 사용');
    throw error; // parseEpisodeResponse에서 폴백 처리
  }
}

function parseOutlineResponse(response, episodeCount) {
  console.log('📝 개요 응답 (처음 300자):', response.substring(0, 300));
  
  try {
    // Markdown JSON 블록
    let jsonMatch = response.match(/```json\s*([\s\S]*?)\s*```/);
    if (jsonMatch) {
      const parsed = JSON.parse(jsonMatch[1]);
      return parsed;
    }
    
    // 일반 JSON
    jsonMatch = response.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      const parsed = JSON.parse(jsonMatch[0]);
      return parsed;
    }
  } catch (e) {
    console.warn('⚠️ 개요 파싱 실패:', e.message);
  }
  
  // Fallback
  const episodes = [];
  for (let i = 0; i < episodeCount; i++) {
    episodes.push({
      episode: i + 1,
      title: `Episode ${i + 1}`,
      summary: `에피소드 ${i + 1}의 이야기`
    });
  }
  
  return { episodes };
}

function parseEpisodeResponse(response, episodeNumber, menu, sequenceCount) {
  console.log('📝 Gemini 응답 길이:', response.length, '자');
  console.log('📝 Gemini 응답 (처음 500자):', response.substring(0, 500));
  
  try {
    // 1. 모든 JSON 블록 찾기 (2개 있어야 함)
    const allJsonBlocks = [];
    const regex = /```json\s*([\s\S]*?)\s*```/g;
    let match;
    
    while ((match = regex.exec(response)) !== null) {
      allJsonBlocks.push(match[1]);
    }
    
    console.log(`📊 발견된 JSON 블록: ${allJsonBlocks.length}개`);
    
    if (allJsonBlocks.length >= 2) {
      console.log(`✅ ${allJsonBlocks.length}개 JSON 블록 발견`);
      
      // 첫 번째 JSON: characters (메타데이터)
      const metaData = JSON.parse(allJsonBlocks[0]);
      console.log('✅ 메타데이터 파싱 성공:', metaData.characters?.length, '개 캐릭터');
      
      // 두 번째 JSON: 시나리오 (메인)
      const scenarioData = JSON.parse(allJsonBlocks[1]);
      console.log('✅ 시나리오 파싱 성공!');
      
      // 3. 합치기 (characters를 내부 속성으로)
      scenarioData._characters = metaData.characters || [];
      
      return scenarioData;
    }
    
    console.warn('⚠️ 2개 JSON 블록 없음, 구버전 체크');
    
    // 2. Fallback: 단일 Markdown 블록 (구버전, characters 포함)
    const singleMarkdownMatch = response.match(/```json\s*([\s\S]*?)\s*```/);
    if (singleMarkdownMatch) {
      console.log('⚠️ 구버전 Markdown JSON 발견');
      const parsed = JSON.parse(singleMarkdownMatch[1]);
      
      // characters 추출
      if (parsed.characters) {
        parsed._characters = parsed.characters;
        delete parsed.characters;
      }
      
      console.log('✅ 파싱 성공!');
      return parsed;
    }
    
    // 3. Fallback: 일반 JSON 찾기
    const jsonMatch = response.match(/\{[\s\S]*?\}/);
    if (jsonMatch) {
      console.log('⚠️ 일반 JSON 발견');
      
      // JSON 정리
      let jsonText = jsonMatch[0]
        .replace(/,(\s*[}\]])/g, '$1')
        .replace(/\r\n/g, '\n');
      
      const parsed = JSON.parse(jsonText);
      
      // characters 추출
      if (parsed.characters) {
        parsed._characters = parsed.characters;
        delete parsed.characters;
      }
      
      console.log('✅ 파싱 성공!');
      return parsed;
    }
    
    console.warn('⚠️ JSON 형식 없음');
  } catch (e) {
    console.warn('❌ JSON 파싱 실패:', e.message);
    console.warn('❌ 실패 위치 주변:', response.substring(Math.max(0, e.message.match(/\d+/)?.[0] - 100 || 0), Math.max(0, e.message.match(/\d+/)?.[0] + 100 || 500)));
  }
  
  console.warn('🔄 Fallback 모드 사용');
  return createFallbackEpisode(episodeNumber, menu, sequenceCount);
}

function createFallbackEpisode(episodeNumber, menu, sequenceCount) {
  const sequences = [];
  
  for (let i = 0; i < sequenceCount; i++) {
    // Dynamic N-Value: 서사적 씬은 1~3개
    const sceneCount = i === 0 ? 3 : (i < sequenceCount - 1 ? 2 : 3);
    const scenes = [];
    
    const timePerScene = TARGET_TIME / sceneCount;
    
    for (let j = 0; j < sceneCount; j++) {
      scenes.push({
        number: j + 1,
        duration: j === sceneCount - 1 ? 
          TARGET_TIME - (timePerScene * (sceneCount - 1)) : 
          timePerScene,
        shotType: ["Wide Shot", "Medium Shot", "Close-up"][j % 3],
        action: `${menu} 조리 과정 ${j + 1}`,
        camera: "Static",
        lighting: "Natural",
        sound: "ASMR"
      });
    }
    
    sequences.push({
      number: i + 1,
      duration: TARGET_TIME,
      type: i === 0 ? 'intro' : (i < sequenceCount - 1 ? 'cooking' : 'ending'),
      description: `${menu} 시퀀스 ${i + 1}`,
      sceneCount: sceneCount,
      scenes: scenes
    });
  }
  
  return {
    episode: episodeNumber,
    title: `${menu} 만들기`,
    menu: menu,
    sequences: sequences
  };
}

// 부족한 시퀀스 채우기
function fillMissingSequences(sequences, targetCount) {
  const filled = [...sequences];
  
  while (filled.length < targetCount) {
    const lastSeq = filled[filled.length - 1] || {
      number: 0,
      duration: 8.0,
      type: 'scene',
      description: '시퀀스',
      sceneCount: 3,
      scenes: []
    };
    
    // 기본 씬 생성
    const scenes = [];
    const sceneCount = 3;
    const sceneDuration = 8.0 / sceneCount;
    
    for (let i = 0; i < sceneCount; i++) {
      scenes.push({
        number: i + 1,
        duration: sceneDuration,
        shotType: i === 0 ? 'Wide Shot' : i === sceneCount - 1 ? 'Close-up' : 'Medium Shot',
        action: `씬 ${i + 1}`,
        camera: 'Static',
        lighting: 'Natural',
        sound: 'Ambient'
      });
    }
    
    filled.push({
      number: filled.length + 1,
      duration: 8.0,
      type: 'scene',
      description: `시퀀스 ${filled.length + 1}`,
      sceneCount: sceneCount,
      scenes: scenes
    });
  }
  
  return filled;
}

function calculateStatistics(episodes) {
  const totalSequences = episodes.reduce((sum, ep) => sum + (ep.sequences?.length || 0), 0);
  const totalScenes = episodes.reduce((sum, ep) => 
    sum + ep.sequences.reduce((s, seq) => s + (seq.scenes?.length || 0), 0), 0
  );
  const totalDuration = episodes.reduce((sum, ep) => 
    sum + ep.sequences.reduce((s, seq) => s + (seq.duration || 0), 0), 0
  );
  
  return {
    totalEpisodes: episodes.length,
    totalSequences,
    totalScenes,
    totalDuration: Math.round(totalDuration / 60),
    averageScenesPerSequence: (totalScenes / totalSequences).toFixed(1)
  };
}
