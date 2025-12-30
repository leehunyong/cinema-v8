#!/bin/bash

# Cinema v8 - Google Stitch 스타일 완전 적용 스크립트

echo "🎨 Google Stitch 스타일 적용 시작..."

cd /home/claude/cinema-v8/src

# 1. 모든 glass-panel → card 변경
echo "📦 glass-panel → card 변경 중..."
find . -name "*.jsx" -type f -exec sed -i 's/className="glass-panel"/className="card"/g' {} +

# 2. 다크 모드 색상 → 라이트 모드 색상
echo "🎨 색상 변경 중..."

# 텍스트 색상
find . -name "*.jsx" -type f -exec sed -i "s/color: '#fff'/color: '#202124'/g" {} +
find . -name "*.jsx" -type f -exec sed -i "s/color: '#ffffff'/color: '#202124'/g" {} +
find . -name "*.jsx" -type f -exec sed -i "s/color: '#93c5fd'/color: '#5f6368'/g" {} +
find . -name "*.jsx" -type f -exec sed -i "s/color: '#888'/color: '#5f6368'/g" {} +
find . -name "*.jsx" -type f -exec sed -i "s/color: '#666'/color: '#80868b'/g" {} +

# 배경 색상
find . -name "*.jsx" -type f -exec sed -i "s/background: 'rgba(255, 255, 255, 0.05)'/background: '#ffffff'/g" {} +
find . -name "*.jsx" -type f -exec sed -i "s/background: 'rgba(255, 255, 255, 0.03)'/background: '#ffffff'/g" {} +
find . -name "*.jsx" -type f -exec sed -i "s/background: 'rgba(255, 255, 255, 0.1)'/background: '#f1f3f4'/g" {} +

# 테두리
find . -name "*.jsx" -type f -exec sed -i "s/border: '1px solid rgba(255, 255, 255, 0.1)'/border: '1px solid #e8eaed'/g" {} +
find . -name "*.jsx" -type f -exec sed -i "s/border: '1px solid rgba(255, 255, 255, 0.2)'/border: '1px solid #dadce0'/g" {} +

# Google 색상으로 변경
find . -name "*.jsx" -type f -exec sed -i "s/#60a5fa/#4285f4/g" {} +
find . -name "*.jsx" -type f -exec sed -i "s/#ec4899/#ea4335/g" {} +
find . -name "*.jsx" -type f -exec sed -i "s/#fbbf24/#fbbc04/g" {} +
find . -name "*.jsx" -type f -exec sed -i "s/#22c55e/#34a853/g" {} +

echo "✅ 색상 변경 완료!"

# 3. CSS 클래스 추가
echo "📝 CSS 업데이트 중..."

cat >> index.css << 'EOF'

/* Google Stitch Override */
.card {
  background: #ffffff !important;
  border-radius: 12px !important;
  box-shadow: 0 1px 2px 0 rgba(60, 64, 67, 0.3), 0 1px 3px 1px rgba(60, 64, 67, 0.15) !important;
  padding: 24px !important;
  margin-bottom: 24px !important;
  color: #202124 !important;
}

.card h2,
.card h3,
.card h4 {
  color: #202124 !important;
}

input,
textarea,
select {
  background: #ffffff !important;
  border: 1px solid #e8eaed !important;
  color: #202124 !important;
}

input::placeholder,
textarea::placeholder {
  color: #80868b !important;
}

input:focus,
textarea:focus,
select:focus {
  border-color: #4285f4 !important;
  outline: none !important;
  box-shadow: 0 0 0 1px #4285f4 !important;
}
EOF

echo "✅ 완료!"
echo ""
echo "🎉 Google Stitch 스타일 적용 완료!"
echo "npm run dev로 서버를 재시작하세요."
