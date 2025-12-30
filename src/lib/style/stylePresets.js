/**
 * 스타일 프리셋 데이터
 * 사용자에게는 한글로 표시, AI에게는 영어 프롬프트 전달
 */

export const STYLE_CATEGORIES = {
  realism: {
    id: 'realism',
    displayName: '실사 및 시네마틱',
    negative: 'cartoon, anime, 3d render, sketch, drawing',
    items: [
      { 
        id: 'real_movie', 
        display: '실사 영화', 
        value: 'Photorealistic, Cinematic lighting, RAW photo, 8k UHD, Shot on 35mm lens, film grain',
        hasSubOptions: true 
      },
      { 
        id: 'commercial', 
        display: '광고 사진', 
        value: 'High-end commercial photography, Studio lighting, Sharp focus, Clean composition' 
      },
      { 
        id: 'noir', 
        display: '느와르 흑백', 
        value: 'Film Noir style, high contrast black and white, dramatic hard shadows, moody atmospheric' 
      },
      { 
        id: 'vintage', 
        display: '70s 빈티지', 
        value: '1970s cinema aesthetic, warm retro color grading, heavy film grain, technicolor' 
      },
      { 
        id: 'docu', 
        display: '다큐멘터리', 
        value: 'National Geographic style, natural unposed look, handheld camera, realistic lighting' 
      },
      { 
        id: 'cctv', 
        display: 'CCTV 모드', 
        value: 'CCTV footage, high angle fish-eye lens, grainy security cam, timestamp overlay' 
      },
      { 
        id: 'macro', 
        display: '초접사(Macro)', 
        value: 'Extreme close-up, macro photography, 100mm macro lens, ultra-detailed texture' 
      }
    ]
  },
  
  animation: {
    id: 'animation',
    displayName: '애니메이션 및 웹툰',
    negative: 'photorealistic, RAW photo, realistic',
    items: [
      { 
        id: 'ghibli', 
        display: '지브리 감성', 
        value: 'Studio Ghibli style, Hand-drawn animation, Watercolor textures, Vibrant soft colors' 
      },
      { 
        id: 'webtoon', 
        display: '한국 웹툰', 
        value: 'Korean webtoon style, Clean line art, Digital cell shading, Modern manhwa aesthetic' 
      },
      { 
        id: 'pixar', 
        display: '픽사 3D', 
        value: 'Disney Pixar style, 3D render, Unreal Engine 5, Cute stylized, Soft 3D lighting' 
      },
      { 
        id: 'retro', 
        display: '90s 레트로', 
        value: 'Vintage cel-shaded, Lo-fi aesthetic, VHS grain, 1990s classic anime style' 
      },
      { 
        id: 'shinkai', 
        display: '신카이 마코토', 
        value: 'Makoto Shinkai style, Hyper-detailed background, lens flare, glowing light' 
      },
      { 
        id: 'comics', 
        display: '미국 코믹스', 
        value: 'Marvel DC style, Hard ink lines, comic book halftone dots, dramatic shading' 
      }
    ]
  },
  
  artistic: {
    id: 'artistic',
    displayName: '예술 및 회화',
    negative: 'photorealistic, RAW photo, realistic',
    items: [
      { 
        id: 'watercolor', 
        display: '맑은 수채화', 
        value: 'Soft watercolor painting, Bleeding ink, Hand-drawn paper texture, Pastel tones' 
      },
      { 
        id: 'oil', 
        display: '클래식 유화', 
        value: 'Heavy brushstrokes, Textured canvas, Impasto, Rich oil colors, Classical art' 
      },
      { 
        id: 'pencil', 
        display: '연필 소묘', 
        value: 'Graphite shading, Hand-drawn lines, Charcoal highlights, Sketchbook aesthetic' 
      },
      { 
        id: 'wes', 
        display: '웨스 앤더슨', 
        value: 'Symmetrical composition, Pastel color palette, Whimsical, Flat perspective' 
      },
      { 
        id: 'clay', 
        display: '클레이 애니', 
        value: 'Stop-motion, Aardman style, plasticine texture, slight fingerprints, miniature' 
      },
      { 
        id: 'pop', 
        display: '팝아트', 
        value: 'Andy Warhol style, bold outlines, dot patterns, vibrant saturated colors' 
      }
    ]
  }
};

export const SUB_OPTIONS_REALISM = {
  lighting: {
    displayName: '조명 및 대기 효과',
    options: [
      { 
        id: 'golden_hour', 
        display: '🌅 골든 아워 (따뜻한 노을)', 
        value: 'warm sunset lighting, long shadows, soft orange glow' 
      },
      { 
        id: 'foggy', 
        display: '🌫️ 안개 효과 (몽환적)', 
        value: 'volumetric fog, hazy atmosphere, depth, mystical' 
      },
      { 
        id: 'rainy', 
        display: '☔ 비 내리는 날', 
        value: 'heavy rain, wet surfaces, reflections, water droplets on lens' 
      },
      { 
        id: 'neon', 
        display: '🌃 네온 광원 (도시 야경)', 
        value: 'colored artificial lights, cyber glow, vibrant highlights' 
      }
    ]
  },
  
  camera: {
    displayName: '카메라 렌즈 및 질감',
    options: [
      { 
        id: 'bokeh', 
        display: '📸 배경 흐림 (아웃포커싱)', 
        value: 'extreme bokeh, shallow depth of field, blurred background' 
      },
      { 
        id: 'film_grain', 
        display: '🎞️ 필름 그레인 (거친 질감)', 
        value: 'vintage film texture, analog noise, gritty look' 
      },
      { 
        id: 'flare', 
        display: '✨ 렌즈 플레어 (빛 번짐)', 
        value: 'bright light streaks, cinematic glints, sunlight refraction' 
      },
      { 
        id: 'motion_freeze', 
        display: '⚡ 고속 촬영 (순간 포착)', 
        value: 'fast shutter speed, sharp action, zero blur' 
      }
    ]
  },
  
  environment: {
    displayName: '장소 및 공간 디테일',
    options: [
      { 
        id: 'lived_in', 
        display: '🏠 생활 흔적 (현실감)', 
        value: 'lived-in home, steam rising from food, realistic mess, cluttered kitchen' 
      },
      { 
        id: 'dust', 
        display: '💨 미세 먼지/입자', 
        value: 'dust motes in sunbeams, floating particles, hyper-realistic air' 
      }
    ]
  }
};

export const COMMON_SUFFIX = 'Masterpiece, 8k resolution, highly detailed';
