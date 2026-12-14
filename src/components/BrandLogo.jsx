import React from 'react';

export default function BrandLogo({ variant = 'light' }) {
  const onDarkBg = variant === 'light' || variant === 'footer';

  return (
    <span className={`brandLogoImgWrap ${onDarkBg ? 'onDark' : 'onLight'}`}>
      <img
        src="./images/company-logo.png"
        alt="(주)미래세상환경연구소 MS ENVIRONMENT RESEARCH INSTITUTE"
        className="brandLogoImg"
      />
    </span>
  );
}
