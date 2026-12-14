import React from 'react';

export default function BrandLogo({ variant = 'light' }) {
  const isDark = variant === 'dark';
  const primary = isDark ? '#0b3b75' : '#ffffff';
  const accent = isDark ? '#0071e3' : '#3bf0c2';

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
          fill={isDark ? '#f0f6ff' : 'rgba(255,255,255,0.12)'}
          stroke={isDark ? '#0071e3' : 'rgba(255,255,255,0.45)'}
          strokeWidth="1.6"
        />
        {/* Clean Geometric MS Monogram */}
        <path
          d="M9 31V15L15.2 24.2L21.4 15V31"
          stroke={primary}
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M34.5 17.5C33.4 15.8 31.3 15 29.2 15C26.5 15 24.8 16.5 24.8 18.6C24.8 20.8 26.7 21.8 29.7 22.6C32.8 23.4 34.8 24.5 34.8 27.1C34.8 29.6 32.6 31.2 29.4 31.2C26.8 31.2 24.8 30.1 23.8 28.4"
          stroke={accent}
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <div className="brandTextWrap">
        <span
          className="brandNameKo"
          style={variant === 'footer' ? { color: '#ffffff' } : undefined}
        >
          (주)미래세상환경연구소
        </span>
        <span
          className="brandNameEn"
          style={variant === 'footer' ? { color: 'rgba(255,255,255,0.68)' } : undefined}
        >
          MS ENVIRONMENT RESEARCH INSTITUTE
        </span>
      </div>
    </div>
  );
}
