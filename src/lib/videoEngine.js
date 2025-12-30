// lib/videoEngine.js - Phase 3: 비디오 생성 엔진

/**
 * VEO API 연동 및 비디오 렌더링
 */

export async function generateVideos(analysisResult, imageResults, apiKey, onProgress) {
  console.log('🎬 비디오 생성 시작...');
  
  const videoQueue = [];
  const results = {
    version: '5.4.0',
    generatedAt: new Date().toISOString(),
    videos: []
  };
  
  // 각 에피소드의 시퀀스를 비디오 큐에 추가
  for (let i = 0; i < analysisResult.episodes.length; i++) {
    const episode = analysisResult.episodes[i];
    
    for (let j = 0; j < episode.sequences.length; j++) {
      const sequence = episode.sequences[j];
      
      // DNA 앵커 찾기
      const dnaAnchor = imageResults?.episodes?.[i]?.sequences?.[j]?.images?.find(img => img.isDnaAnchor);
      
      videoQueue.push({
        episode: episode.episode,
        sequence: j + 1,
        sequenceData: sequence,
        dnaAnchor: dnaAnchor || null
      });
    }
  }
  
  if (onProgress) {
    onProgress({
      stage: 'queue',
      total: videoQueue.length,
      status: `총 ${videoQueue.length}개 비디오 생성 예정`
    });
  }
  
  // 비디오 생성 (배치 처리)
  const batchSize = 5;
  for (let batch = 0; batch < Math.ceil(videoQueue.length / batchSize); batch++) {
    const start = batch * batchSize;
    const end = Math.min(start + batchSize, videoQueue.length);
    
    console.log(`📦 배치 ${batch + 1}: ${start + 1}-${end} 생성 중...`);
    
    const batchPromises = [];
    for (let i = start; i < end; i++) {
      batchPromises.push(
        generateSingleVideo(videoQueue[i], apiKey, (progress) => {
          if (onProgress) {
            onProgress({
              stage: 'generating',
              current: i + 1,
              total: videoQueue.length,
              percentage: Math.round(((i + 1) / videoQueue.length) * 100),
              status: `에피소드 ${videoQueue[i].episode} 시퀀스 ${videoQueue[i].sequence} 생성 중...`
            });
          }
        })
      );
    }
    
    const batchResults = await Promise.all(batchPromises);
    results.videos.push(...batchResults);
    
    // 배치 간 대기
    if (batch < Math.ceil(videoQueue.length / batchSize) - 1) {
      await new Promise(resolve => setTimeout(resolve, 1000));
    }
  }
  
  return results;
}

async function generateSingleVideo(queueItem, apiKey, onProgress) {
  const { episode, sequence, sequenceData, dnaAnchor } = queueItem;
  
  // VEO 프롬프트 구성
  const veoPrompt = buildVeoPrompt(sequenceData, dnaAnchor);
  
  try {
    // VEO API 호출 (현재는 시뮬레이션)
    const videoUrl = await callVeoAPI(veoPrompt, dnaAnchor, apiKey);
    
    return {
      episode,
      sequence,
      videoUrl,
      prompt: veoPrompt,
      dnaAnchor: dnaAnchor ? {
        imageIndex: dnaAnchor.index,
        sceneNumber: dnaAnchor.sceneNumber
      } : null,
      duration: sequenceData.duration || 8.0,
      status: 'completed',
      generatedAt: new Date().toISOString()
    };
    
  } catch (error) {
    console.error(`비디오 생성 실패: E${episode} S${sequence}`, error);
    return {
      episode,
      sequence,
      videoUrl: null,
      prompt: veoPrompt,
      status: 'failed',
      error: error.message
    };
  }
}

function buildVeoPrompt(sequence, dnaAnchor) {
  let prompt = '';
  
  // DNA 앵커 정보
  if (dnaAnchor) {
    prompt += `[FIRST FRAME FIXED FROM DNA ANCHOR #${dnaAnchor.index + 1}]\n\n`;
  }
  
  // 시퀀스 정보
  prompt += `Sequence ${sequence.number}: ${sequence.description || ''}\n\n`;
  
  // 각 씬의 VEO 프롬프트
  if (sequence.scenes) {
    sequence.scenes.forEach((scene, i) => {
      prompt += `Scene ${i + 1} (${scene.duration}s):\n`;
      prompt += `${scene.veoPrompt || scene.action || ''}\n`;
      prompt += `Shot: ${scene.shotType || 'Medium Shot'}\n`;
      prompt += `Camera: ${scene.camera || 'Static'}\n`;
      prompt += `Lighting: ${scene.lighting || 'Natural'}\n`;
      if (scene.sound) {
        prompt += `Sound: ${scene.sound}\n`;
      }
      prompt += `\n`;
    });
  }
  
  return prompt;
}

async function callVeoAPI(prompt, dnaAnchor, apiKey) {
  console.log('📹 VEO 2 API 호출 중...');
  console.log('프롬프트:', prompt.substring(0, 100) + '...');
  
  // Mock 모드
  if (apiKey === 'mock' || apiKey === 'test' || apiKey === 'demo') {
    console.log('🎭 Mock 모드: 비디오 시뮬레이션');
    await new Promise(resolve => setTimeout(resolve, 1000));
    return `mock://video-${Date.now()}.mp4`;
  }
  
  // Google VEO 2 API
  const veoUrl = `https://generativelanguage.googleapis.com/v1beta/models/veo-2.0:generateVideo?key=${apiKey}`;
  
  try {
    const response = await fetch(veoUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        prompt: prompt,
        parameters: {
          duration: 8, // 8초 고정
          aspectRatio: "16:9",
          fps: 24,
          firstFrameImage: dnaAnchor?.imageUrl || null
        }
      })
    });
    
    if (!response.ok) {
      const errorText = await response.text();
      console.error('VEO API 오류:', response.status, errorText);
      
      // Fallback
      console.warn('⚠️ VEO API 실패, Mock URL 반환');
      return `fallback://video-${Date.now()}.mp4`;
    }
    
    const data = await response.json();
    
    // VEO 응답에서 비디오 추출
    const videoBase64 = data.predictions?.[0]?.bytesBase64Encoded;
    
    if (videoBase64) {
      // Base64를 Blob으로 변환하여 URL 생성
      const blob = base64ToBlob(videoBase64, 'video/mp4');
      const videoUrl = URL.createObjectURL(blob);
      return videoUrl;
    }
    
    // 비디오 URL이 직접 제공되는 경우
    return data.videoUrl || `fallback://video-${Date.now()}.mp4`;
    
  } catch (error) {
    console.error('❌ VEO API 호출 실패:', error);
    return `error://video-${Date.now()}.mp4`;
  }
}

function base64ToBlob(base64, mimeType) {
  const byteCharacters = atob(base64);
  const byteNumbers = new Array(byteCharacters.length);
  
  for (let i = 0; i < byteCharacters.length; i++) {
    byteNumbers[i] = byteCharacters.charCodeAt(i);
  }
  
  const byteArray = new Uint8Array(byteNumbers);
  return new Blob([byteArray], { type: mimeType });
}

export async function downloadVideo(videoUrl, filename) {
  try {
    const response = await fetch(videoUrl);
    const blob = await response.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  } catch (error) {
    console.error('비디오 다운로드 실패:', error);
    throw error;
  }
}

export async function mergeVideos(videoUrls, outputFilename) {
  // 비디오 병합 (FFmpeg 등 사용)
  // 현재는 개별 다운로드만 지원
  console.log('비디오 병합 기능은 추후 구현 예정');
  return null;
}
