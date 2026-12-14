import React from 'react';

export default function BrandLogo({ variant = 'light' }) {
  const isFooter = variant === 'footer';
  const isLightHeader = variant === 'dark';

  // 첨부 이미지의 네이비/블루 공식 로고 컬러를 히어로·헤더·푸터 전체에 통일 적용
  const boxFill = '#f0f6ff';
  const boxStroke = '#0071e3';
  const mColor = '#0b3b75';
  const sColor = '#0071e3';

  const textKoColor = isFooter ? '#ffffff' : isLightHeader ? '#1d1d1f' : '#ffffff';
  const textEnColor = isFooter
    ? 'rgba(255, 255, 255, 0.72)'
    : isLightHeader
      ? '#6e6e73'
      : 'rgba(255, 255, 255, 0.82)';

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
      <svg
        className="brandMark"
        viewBox="0 0 44 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect
          x="2"
          y="2"
          width="40"
          height="40"
          rx="11"
          fill={boxFill}
          stroke={boxStroke}
          strokeWidth="1.8"
        />
        <path
          d="M9 31V15L15.2 24.2L21.4 15V31"
          stroke={mColor}
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M34.5 17.5C33.4 15.8 31.3 15 29.2 15C26.5 15 24.8 16.5 24.8 18.6C24.8 20.8 26.7 21.8 29.7 22.6C32.8 23.4 34.8 24.5 34.8 27.1C34.8 29.6 32.6 31.2 29.4 31.2C26.8 31.2 24.8 30.1 23.8 28.4"
          stroke={sColor}
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <div className="brandTextWrap">
        <span className="brandNameKo" style={{ color: textKoColor }}>
          (주)미래세상환경연구소
        </span>
        <span className="brandNameEn" style={{ color: textEnColor }}>
          MS ENVIRONMENT RESEARCH INSTITUTE
        </span>
      </div>
    </div>
  );
}
