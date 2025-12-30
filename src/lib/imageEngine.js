// lib/imageEngine.js - 3×4 그리드 1장 생성

/**
 * Cinema AI Studio - Phase 2: 이미지 생성
 * 
 * 핵심:
 * 1. API 1번 호출 = 3×4 그리드 이미지 1장
 * 2. 그리드 내 12개 칸 (3 rows × 4 cols)
 * 3. 각 칸: KF# + shot type + duration
 * 4. 마스터 이미지 기반 일관성 유지
 */

export async function generateStoryboardGrid(episode, masterImage, apiKey, onProgress) {
  console.log('🎨 스토리보드 그리드 생성 시작...');
  
  if (onProgress) {
    onProgress({
      stage: 'grid',
      status: '스토리보드 그리드 생성 중...',
      percentage: 0
    });
  }
  
  // 첫 번째 시퀀스의 씬만 추출
  const firstSequence = episode.sequences?.[0];
  if (!firstSequence || !firstSequence.scenes) {
    throw new Error('시퀀스 데이터가 없습니다');
  }
  
  const scenes = firstSequence.scenes.map(scene => ({
    ...scene,
    sequenceNumber: firstSequence.number,
    sequenceType: firstSequence.type
  }));
  
  console.log(`📋 시퀀스 ${firstSequence.number}: 씬 ${scenes.length}개 추출`);
  
  // 그리드 프롬프트 생성
  const prompt = buildStoryboardGridPrompt(episode, scenes, masterImage);
  
  try {
    // Gemini API 호출 (이미지 생성)
    const response = await callGeminiImageAPI(prompt, apiKey);
    
    if (onProgress) {
      onProgress({
        stage: 'grid',
        status: '그리드 이미지 생성 완료!',
        percentage: 100
      });
    }
    
    return {
      type: 'storyboard_grid',
      episode: episode.episode,
      title: episode.title,
      sequenceNumber: firstSequence.number,
      layout: { rows: Math.ceil(scenes.length / 4), cols: Math.min(scenes.length, 4) },
      totalFrames: scenes.length,
      scenes: scenes.map((scene, i) => ({
        frameNumber: i + 1,
        duration: scene.duration,
        shotType: scene.shotType,
        description: scene.action || scene.description,
        prompt: scene.veoPrompt || scene.action,
        camera: scene.camera,
        lighting: scene.lighting
      })),
      gridImageUrl: response.imageUrl || null,
      gridPrompt: prompt,
      generatedAt: new Date().toISOString()
    };
    
  } catch (error) {
    console.error('❌ 그리드 이미지 생성 실패:', error);
    throw error;
  }
}

function extractScenesFromEpisode(episode, maxScenes = 12) {
  const allScenes = [];
  
  // 모든 시퀀스에서 씬 추출
  episode.sequences?.forEach(sequence => {
    sequence.scenes?.forEach(scene => {
      allScenes.push({
        ...scene,
        sequenceNumber: sequence.number,
        sequenceType: sequence.type
      });
    });
  });
  
  // 최대 12개로 제한
  return allScenes.slice(0, maxScenes);
}

function buildStoryboardGridPrompt(episode, scenes, masterImage) {
  let prompt = `<role>You are an award-winning storyboard artist.</role>

<task>Create ONE single storyboard grid image (contact sheet)</task>

<layout>
- Grid: 3 rows × 4 columns = 12 frames
- Each frame shows a keyframe from the story
- Labels: KF# + shot type + duration
</layout>

<project>
Episode ${episode.episode}: ${episode.title}
Total frames: ${scenes.length}
</project>

<frames>
`;

  scenes.forEach((scene, i) => {
    prompt += `
KF${i + 1} | ${scene.duration}s | ${scene.shotType}
- ${scene.action || scene.description || ''}
- Camera: ${scene.camera || 'Static'}
- Lighting: ${scene.lighting || 'Natural'}
`;
  });

  prompt += `
</frames>

`;

  if (masterImage) {
    prompt += `<master_reference>
Use the master image as reference for:
- Character consistency
- Visual style
- Color palette
- Composition approach
</master_reference>

`;
  }

  prompt += `<output>
Generate ONE single image showing all ${scenes.length} frames in a 3×4 grid layout.
Each cell should be clearly labeled with:
- Frame number (KF1, KF2, ...)
- Shot type (Wide Shot, Close-up, etc.)
- Duration (e.g., 2.5s)

Style: Cinematic storyboard sketches, professional layout, clean composition.
</output>`;

  return prompt;
}

// Imagen 3 API 호출 → Gemini 3 Pro Image Preview로 변경!
async function callImagen3API(prompt, apiKey, onProgress) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-pro-image-preview:generateContent?key=${apiKey}`;
  
  try {
    console.log('🎨 Gemini 3 Pro Image Preview 생성 요청...');
    
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{
          parts: [{
            text: `Create a high-quality professional storyboard grid (3 rows × 4 columns = 12 panels):\n\n${prompt}\n\nStyle: Professional film storyboard with clear scene numbers, shot types, durations, and detailed visual descriptions for each panel.`
          }]
        }],
        generationConfig: {
          temperature: 0.8,
          maxOutputTokens: 4096
        }
      })
    });
    
    if (!response.ok) {
      const errorText = await response.text();
      console.warn('⚠️ Gemini 3 Pro Image API 실패:', response.status, errorText);
      
      if (onProgress) {
        onProgress({ stage: 'complete', status: '폴백 모드 (SVG)', percentage: 100 });
      }
      return {
        type: 'final_grid',
        imageUrl: createPlaceholderGrid(prompt),
        prompt: prompt,
        model: 'gemini-3-pro-fallback',
        error: true
      };
    }
    
    const data = await response.json();
    console.log('✅ Gemini 3 Pro Image 응답:', data);
    
    // 이미지 데이터 추출
    const imagePart = data.candidates?.[0]?.content?.parts?.find(p => p.inlineData);
    const imageBase64 = imagePart?.inlineData?.data;
    const mimeType = imagePart?.inlineData?.mimeType || 'image/png';
    const imageUrl = imageBase64 ? `data:${mimeType};base64,${imageBase64}` : createPlaceholderGrid(prompt);
    
    if (onProgress) {
      onProgress({ stage: 'complete', status: '완료!', percentage: 100 });
    }
    
    return {
      type: 'final_grid',
      imageUrl: imageUrl,
      prompt: prompt,
      model: 'gemini-3-pro-image-preview'
    };
    
  } catch (error) {
    console.error('❌ Gemini 3 Pro Image API 오류:', error);
    return {
      type: 'final_grid',
      imageUrl: createPlaceholderGrid(prompt),
      prompt: prompt,
      model: 'error',
      error: true
    };
  }
}

async function callGeminiImageAPI(prompt, apiKey) {
  // Mock 모드 체크
  if (apiKey === 'mock' || apiKey === 'test' || apiKey === 'demo') {
    console.log('🎭 Mock 모드: SVG 플레이스홀더 반환');
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    return {
      text: 'Mock storyboard grid generated successfully',
      imageUrl: createPlaceholderGrid(prompt),
      model: 'mock'
    };
  }
  
  // 🎨 Gemini 2.5 Flash Image 사용! (마스터 이미지 선택용)
  const geminiImageUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-image:generateContent?key=${apiKey}`;
  
  try {
    console.log('🎨 Gemini 2.5 Flash Image 생성 요청...');
    
    const response = await fetch(geminiImageUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        contents: [{
          parts: [{
            text: `Create a professional 3x4 storyboard grid image (12 panels):\n\n${prompt}\n\nStyle: Clean, professional storyboard layout with scene numbers, shot types, and durations clearly labeled.`
          }]
        }],
        generationConfig: {
          temperature: 0.7,
          maxOutputTokens: 2048
        }
      })
    });
    
    if (!response.ok) {
      const errorText = await response.text();
      console.error('❌ Gemini 2.5 Flash Image API 오류:', response.status, errorText);
      
      // Fallback: SVG
      return {
        text: `Image generation failed: ${response.status}`,
        imageUrl: createPlaceholderGrid(prompt),
        model: 'gemini-2.5-flash-image-error',
        error: true
      };
    }
    
    const data = await response.json();
    console.log('✅ Gemini 2.5 Flash Image 응답:', data);
    
    // 이미지 데이터 추출
    const imagePart = data.candidates?.[0]?.content?.parts?.find(p => p.inlineData);
    const imageBase64 = imagePart?.inlineData?.data;
    const mimeType = imagePart?.inlineData?.mimeType || 'image/png';
    const imageUrl = imageBase64 ? `data:${mimeType};base64,${imageBase64}` : createPlaceholderGrid(prompt);
    
    return {
      text: 'Storyboard grid generated with Gemini 2.5 Flash Image',
      imageUrl: imageUrl,
      model: 'gemini-2.5-flash-image'
    };
    
  } catch (error) {
    console.error('❌ Gemini API 호출 실패:', error);
    
    return {
      text: 'Network error, using SVG fallback',
      imageUrl: createPlaceholderGrid(prompt),
      model: 'fallback',
      error: true
    };
  }
}

// 1단계: 프리뷰 그리드 생성 (무료, 빠름)
export async function generatePreviewGrid(scenes, apiKey, onProgress) {
  console.log('🎨 프리뷰 그리드 생성 시작 (Gemini 2.5 Flash)...');
  
  if (onProgress) {
    onProgress({ stage: 'start', status: '프리뷰 생성 중...', percentage: 0 });
  }
  
  const prompt = buildContactSheetPrompt(scenes, null, null, 'preview');
  
  // Mock 모드
  if (apiKey === 'mock' || apiKey === 'test' || apiKey === 'demo') {
    console.log('🎭 Mock 모드');
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    if (onProgress) {
      onProgress({ stage: 'complete', status: '완료!', percentage: 100 });
    }
    
    return {
      type: 'preview_grid',
      imageUrl: null,
      prompt: prompt,
      model: 'mock'
    };
  }
  
  // Gemini 2.5 Flash API
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-exp:generateContent?key=${apiKey}`;
  
  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
          temperature: 0.7,
          maxOutputTokens: 4096
        }
      })
    });
    
    if (!response.ok) {
      throw new Error(`Gemini API 오류: ${response.status}`);
    }
    
    const data = await response.json();
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text || '';
    
    if (onProgress) {
      onProgress({ stage: 'complete', status: '완료!', percentage: 100 });
    }
    
    return {
      type: 'preview_grid',
      imageUrl: null,
      text: text,
      prompt: prompt,
      model: 'gemini-2.5-flash'
    };
    
  } catch (error) {
    console.error('❌ 프리뷰 그리드 생성 실패:', error);
    throw error;
  }
}

// 2단계: 최종 그리드 생성 (유료, 고품질)
export async function generateFinalGrid(scenes, masterImage, dnaAnchor, modelId, apiKey, onProgress) {
  console.log(`🎨 최종 그리드 생성 시작 (${modelId})...`);
  
  if (onProgress) {
    onProgress({ stage: 'start', status: '최종 그리드 생성 중...', percentage: 0 });
  }
  
  const prompt = buildContactSheetPrompt(scenes, masterImage, dnaAnchor, 'final');
  
  // Mock 모드
  if (apiKey === 'mock' || apiKey === 'test' || apiKey === 'demo') {
    console.log('🎭 Mock 모드');
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    if (onProgress) {
      onProgress({ stage: 'complete', status: '완료!', percentage: 100 });
    }
    
    return {
      type: 'final_grid',
      imageUrl: null,
      prompt: prompt,
      model: 'mock'
    };
  }
  
  // Gemini 3 Pro 또는 Imagen 3
  if (modelId === 'gemini-3-pro') {
    return await callGemini3ProAPI(prompt, apiKey, onProgress);
  } else if (modelId === 'imagen-3') {
    return await callImagen3API(prompt, apiKey, onProgress);
  }
  
  throw new Error(`지원하지 않는 모델: ${modelId}`);
}

// Contact Sheet 프롬프트 생성
function buildContactSheetPrompt(scenes, masterImage, dnaAnchor, mode) {
  const N = scenes.length;
  const rows = 3;
  const cols = 4;
  
  let prompt = `<role>You are an award-winning trailer director + cinematographer + storyboard artist.</role>

<non-negotiable rules>
- Analyze composition
- Identify key subjects
- Spatial relationships
- Strict continuity
- Realistic DoF
- No new characters
</non-negotiable rules>

`;

  if (mode === 'final' && masterImage) {
    prompt += `<master_image_analysis>
${masterImage.description || 'Master reference image'}
Key subjects: ${masterImage.subjects || 'main characters'}
Visual style: ${masterImage.style || 'cinematic'}
</master_image_analysis>

`;
  }

  if (mode === 'final' && dnaAnchor) {
    prompt += `<DNA Anchor>
${dnaAnchor}
Maintain visual consistency with these elements across all frames.
</DNA Anchor>

`;
  }

  prompt += `<step 1-3>
Scene breakdown: ${N} total scenes
Theme/Story: Coherent narrative flow
Cinematic approach: Professional storyboard style
</step 1-3>

<step 4 - keyframes>
Output exactly ${N} frames with durations:

`;

  scenes.forEach((scene, i) => {
    prompt += `KF${i + 1} | ${scene.duration?.toFixed(1)}s | ${scene.shotType}
- ${scene.description}
- Camera: ${scene.camera}
- Lighting: ${scene.lighting}
- Sound: ${scene.sound || 'ambient'}

`;
  });

  prompt += `</step 4>

<step 5 - contact sheet>
Output ONE single master image (Storyboard Grid).
Layout: ${rows}×${cols} grid based on ${N} frames.
Labels: Each cell must show "KF# | shot type | duration"
Style: ${mode === 'final' ? 'Professional cinematic storyboard, high quality' : 'Quick sketch style, preview quality'}
</step 5>`;

  return prompt;
}

// Gemini 3 Pro API 호출
async function callGemini3ProAPI(prompt, apiKey, onProgress) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.0-pro:generateImage?key=${apiKey}`;
  
  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        prompt: prompt,
        parameters: {
          aspectRatio: "16:9",
          safetyFilterLevel: "block_some"
        }
      })
    });
    
    if (!response.ok) {
      console.warn('⚠️ Gemini 3 Pro API 실패, 폴백 사용');
      if (onProgress) {
        onProgress({ stage: 'complete', status: '폴백 모드', percentage: 100 });
      }
      return {
        type: 'final_grid',
        imageUrl: null,
        prompt: prompt,
        model: 'gemini-3-pro-fallback',
        error: true
      };
    }
    
    const data = await response.json();
    const imageBase64 = data.image?.bytesBase64Encoded;
    const imageUrl = imageBase64 ? `data:image/png;base64,${imageBase64}` : null;
    
    if (onProgress) {
      onProgress({ stage: 'complete', status: '완료!', percentage: 100 });
    }
    
    return {
      type: 'final_grid',
      imageUrl: imageUrl,
      prompt: prompt,
      model: 'gemini-3-pro'
    };
    
  } catch (error) {
    console.error('❌ Gemini 3 Pro API 오류:', error);
    return {
      type: 'final_grid',
      imageUrl: null,
      prompt: prompt,
      model: 'error',
      error: true
    };
  }
}

// Imagen 3 API 호출

// 레거시 함수 (하위 호환성)
export async function generateSequenceImages(episode, sequenceIndex, masterImage, apiKey, onProgress) {
  console.log('🎨 generateSequenceImages 호출됨');
  console.log('  - episode:', episode);
  console.log('  - sequenceIndex:', sequenceIndex);
  
  if (onProgress) {
    onProgress({
      stage: 'start',
      status: '씬 데이터 처리 중...',
      percentage: 30
    });
  }
  
  // Mock/Fallback 모드 - 즉시 빈 데이터 반환
  // App.jsx에서 selectedScenes를 이미 만들었으므로 여기서는 빈 구조만 반환
  
  await new Promise(resolve => setTimeout(resolve, 500)); // 로딩 효과
  
  if (onProgress) {
    onProgress({
      stage: 'complete',
      status: '완료',
      percentage: 100
    });
  }
  
  // 단순 응답 구조 (App.jsx에서 이미 scenes 만들었음)
  return {
    type: 'storyboard_grid',
    scenes: [] // 빈 배열 반환 (App.jsx가 직접 채움)
  };
}

export async function generateMasterImage(scenario, config, apiKey, onProgress) {
  console.log('🎨 마스터 이미지 생성...');
  
  const prompt = `Create a master reference image for: ${scenario}
  
Visual style: ${config.visualStyle}
Genre: ${config.genre}

This will be used as a reference for all subsequent storyboard frames.
Professional, high-quality, cinematic composition.`;

  try {
    const response = await callGeminiImageAPI(prompt, apiKey);
    
    return {
      type: 'master',
      prompt: prompt,
      imageUrl: response.imageUrl || null,
      generatedAt: new Date().toISOString()
    };
    
  } catch (error) {
    console.error('❌ 마스터 이미지 생성 실패:', error);
    throw error;
  }
}

// 프리뷰 그리드 이미지 생성 (Gemini Flash)
export async function generateGridImage(scenes, dnaAnchor, apiKey, onProgress) {
  console.log('🎨 프리뷰 그리드 이미지 생성 시작...');
  console.log(`  - 씬 개수: ${scenes.length}`);
  console.log(`  - DNA: ${dnaAnchor || 'none'}`);
  
  if (onProgress) {
    onProgress({ stage: 'start', status: '그리드 이미지 생성 중...', percentage: 0 });
  }
  
  // 그리드 레이아웃 계산
  const sceneCount = scenes.length;
  let rows, cols;
  
  if (sceneCount <= 3) {
    rows = 1;
    cols = sceneCount;
  } else if (sceneCount <= 4) {
    rows = 2;
    cols = 2;
  } else if (sceneCount <= 6) {
    rows = 2;
    cols = 3;
  } else if (sceneCount <= 9) {
    rows = 3;
    cols = 3;
  } else {
    rows = 3;
    cols = 4;
  }
  
  // 프롬프트 생성
  let prompt = `Create a ${rows}×${cols} storyboard grid with ${sceneCount} frames.\n\n`;
  
  if (dnaAnchor) {
    prompt += `Visual DNA (maintain consistency):\n${dnaAnchor}\n\n`;
  }
  
  prompt += `Frames:\n`;
  scenes.forEach((scene, i) => {
    prompt += `${i + 1}. ${scene.shotType || 'Medium Shot'} - ${scene.description || scene.action}\n`;
  });
  
  prompt += `\nCreate a professional ${rows}×${cols} grid layout with clear frame divisions.`;
  
  console.log('📝 프롬프트:', prompt.substring(0, 200) + '...');
  
  try {
    // Gemini Flash로 이미지 생성
    const response = await callGeminiImageAPI(prompt, apiKey);
    
    if (onProgress) {
      onProgress({ stage: 'complete', status: '완료!', percentage: 100 });
    }
    
    return {
      type: 'preview_grid',
      model: 'gemini-flash',
      imageUrl: response.imageUrl || null,
      sceneCount: sceneCount,
      gridLayout: { rows, cols }
    };
    
  } catch (error) {
    console.error('❌ 그리드 이미지 생성 실패:', error);
    // 실패해도 null 반환 (그리드는 표시)
    return {
      type: 'preview_grid',
      model: 'error',
      imageUrl: null,
      sceneCount: sceneCount,
      gridLayout: { rows, cols }
    };
  }
}

// SVG 플레이스홀더 그리드 생성
function createPlaceholderGrid(prompt) {
  // 프롬프트에서 씬 정보 추출 시도
  const sceneMatches = prompt.match(/Scene (\d+):/g) || [];
  const sceneCount = sceneMatches.length || 12;
  
  // 3×4 그리드 고정
  const rows = 3;
  const cols = 4;
  
  const cellWidth = 300;
  const cellHeight = 200;
  const padding = 10;
  const totalWidth = cols * (cellWidth + padding) + padding;
  const totalHeight = rows * (cellHeight + padding) + padding;
  
  let svgContent = `<svg width="${totalWidth}" height="${totalHeight}" xmlns="http://www.w3.org/2000/svg">
    <rect width="100%" height="100%" fill="#1a1a1a"/>
    <defs>
      <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
        <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#333" stroke-width="0.5"/>
      </pattern>
    </defs>`;
  
  // 프롬프트에서 씬 정보 추출
  const sceneRegex = /Scene (\d+):.*?Duration: ([\d.]+)s.*?Type: (\w+)/gs;
  const scenes = [];
  let match;
  
  while ((match = sceneRegex.exec(prompt)) !== null) {
    scenes.push({
      number: match[1],
      duration: match[2],
      shotType: match[3]
    });
  }
  
  // 그리드 셀 그리기
  for (let i = 0; i < Math.min(sceneCount, 12); i++) {
    const col = i % cols;
    const row = Math.floor(i / cols);
    const x = padding + col * (cellWidth + padding);
    const y = padding + row * (cellHeight + padding);
    
    const scene = scenes[i] || { number: i + 1, duration: '0.0', shotType: 'N/A' };
    
    svgContent += `
      <g>
        <rect x="${x}" y="${y}" width="${cellWidth}" height="${cellHeight}" 
              fill="url(#grid)" stroke="#555" stroke-width="2" rx="5"/>
        <text x="${x + 10}" y="${y + 25}" fill="#00ff00" font-size="16" font-weight="bold" font-family="monospace">
          KF#${scene.number}
        </text>
        <text x="${x + cellWidth - 10}" y="${y + 25}" fill="#ffaa00" font-size="14" 
              font-family="monospace" text-anchor="end">
          ${scene.shotType}
        </text>
        <text x="${x + cellWidth / 2}" y="${y + cellHeight / 2}" fill="#00aaff" 
              font-size="24" font-weight="bold" font-family="monospace" text-anchor="middle">
          ${scene.duration}s
        </text>
        <rect x="${x + cellWidth / 2 - 20}" y="${y + cellHeight - 40}" 
              width="40" height="25" fill="none" stroke="#888" stroke-width="2" rx="3"/>
        <circle cx="${x + cellWidth / 2}" cy="${y + cellHeight - 27}" r="8" 
                fill="none" stroke="#888" stroke-width="2"/>
      </g>`;
  }
  
  svgContent += `</svg>`;
  
  const base64 = btoa(unescape(encodeURIComponent(svgContent)));
  return `data:image/svg+xml;base64,${base64}`;
}
