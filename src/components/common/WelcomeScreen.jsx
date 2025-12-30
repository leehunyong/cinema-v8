/**
 * Welcome Screen
 * 앱 시작 시 보여지는 환영 화면
 */

import React from 'react';
import { Button } from '../ui/Button.jsx';

export default function WelcomeScreen({ onGetStarted, hasApiKeys }) {
  return (
    <div style={{
      minHeight: '60vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '40px'
    }}>
      <div style={{
        maxWidth: '600px',
        textAlign: 'center'
      }}>
        {/* 아이콘 */}
        <div style={{
          fontSize: '80px',
          marginBottom: '24px',
          animation: 'float 3s ease-in-out infinite'
        }}>
          🎬
        </div>
        
        {/* 타이틀 */}
        <h1 style={{
          fontSize: '36px',
          fontWeight: '700',
          marginBottom: '16px',
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent'
        }}>
          Cinema AI Studio에<br />오신 것을 환영합니다!
        </h1>
        
        {/* 설명 */}
        <p style={{
          fontSize: '16px',
          color: '#ccc',
          lineHeight: '1.8',
          marginBottom: '32px'
        }}>
          시나리오 입력부터 AI 영상 제작까지,<br />
          완전 자동화된 AI 영화 제작 스튜디오
        </p>
        
        {/* 기능 소개 */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '16px',
          marginBottom: '32px'
        }}>
          <div style={{
            padding: '20px',
            background: 'rgba(96, 165, 250, 0.1)',
            border: '1px solid rgba(96, 165, 250, 0.3)',
            borderRadius: '12px'
          }}>
            <div style={{ fontSize: '32px', marginBottom: '8px' }}>📝</div>
            <div style={{ fontSize: '14px', fontWeight: '600', color: '#4285f4', marginBottom: '4px' }}>
              시나리오
            </div>
            <div style={{ fontSize: '11px', color: '#5f6368' }}>
              AI 자동 분석<br />에피소드 구조화
            </div>
          </div>
          
          <div style={{
            padding: '20px',
            background: 'rgba(139, 92, 246, 0.1)',
            border: '1px solid rgba(139, 92, 246, 0.3)',
            borderRadius: '12px'
          }}>
            <div style={{ fontSize: '32px', marginBottom: '8px' }}>🎨</div>
            <div style={{ fontSize: '14px', fontWeight: '600', color: '#8b5cf6', marginBottom: '4px' }}>
              비주얼
            </div>
            <div style={{ fontSize: '11px', color: '#5f6368' }}>
              스타일 프리셋<br />DNA 자산 매칭
            </div>
          </div>
          
          <div style={{
            padding: '20px',
            background: 'rgba(236, 72, 153, 0.1)',
            border: '1px solid rgba(236, 72, 153, 0.3)',
            borderRadius: '12px'
          }}>
            <div style={{ fontSize: '32px', marginBottom: '8px' }}>🎬</div>
            <div style={{ fontSize: '14px', fontWeight: '600', color: '#ea4335', marginBottom: '4px' }}>
              렌더링
            </div>
            <div style={{ fontSize: '11px', color: '#5f6368' }}>
              립싱크<br />비디오 생성
            </div>
          </div>
        </div>
        
        {/* API 키 경고 */}
        {!hasApiKeys && (
          <div style={{
            padding: '16px',
            background: 'rgba(251, 191, 36, 0.1)',
            border: '1px solid rgba(251, 191, 36, 0.3)',
            borderRadius: '12px',
            marginBottom: '24px',
            fontSize: '13px',
            color: '#fbbc04'
          }}>
            ⚠️ API 키가 설정되지 않았습니다.<br />
            우측 상단 설정 버튼에서 API 키를 입력해주세요.
          </div>
        )}
        
        {/* 시작 버튼 */}
        <Button
          variant="primary"
          size="large"
          onClick={onGetStarted}
          style={{
            padding: '16px 48px',
            fontSize: '16px'
          }}
        >
          🚀 시작하기
        </Button>
        
        {/* 추가 정보 */}
        <div style={{
          marginTop: '32px',
          padding: '16px',
          background: '#ffffff',
          borderRadius: '12px',
          fontSize: '12px',
          color: '#5f6368',
          textAlign: 'left'
        }}>
          <div style={{ fontWeight: '600', marginBottom: '8px', color: '#ccc' }}>
            💡 사용 팁
          </div>
          <ul style={{ margin: 0, paddingLeft: '20px', lineHeight: '1.8' }}>
            <li>시나리오는 자연스러운 한글로 작성하세요</li>
            <li>DNA 자산은 <code style={{ background: 'rgba(0,0,0,0.3)', padding: '2px 6px', borderRadius: '4px' }}>Category_Keyword_Number.jpg</code> 형식으로 업로드하면 자동 매칭됩니다</li>
            <li>스타일 프리셋을 활용하면 일관된 비주얼을 얻을 수 있습니다</li>
          </ul>
        </div>
      </div>
      
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
      `}</style>
    </div>
  );
}
