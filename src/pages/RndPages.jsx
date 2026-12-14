import React, { useEffect, useState } from 'react';
import {
  Leaf,
  Lightbulb,
  ShieldCheck,
  Search,
  FileCheck2,
  ZoomIn,
  X,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
} from 'lucide-react';
import SubPageLayout from '../components/SubPageLayout';
import {
  RND_DATA,
  CERTIFICATES,
  MEASUREMENT_EQUIPMENT,
  ANALYSIS_EQUIPMENT,
} from '../data/siteData';

export function LabPage({ onOpenPrivacy }) {
  const icons = [<Leaf size={24} key="1" />, <Lightbulb size={24} key="2" />, <ShieldCheck size={24} key="3" />];

  return (
    <SubPageLayout
      depth1Id="rnd"
      pageTitle="환경연구소"
      bannerImage="./images/business-rnd.jpg"
      bannerAlt="(주)미래세상환경연구소 R&D 센터"
      onOpenPrivacy={onOpenPrivacy}
    >
      <div className="subSectionBlock">
        <div className="subEyebrow">R&amp;D Center</div>
        <h2 className="subH2">
          {RND_DATA.welcome}
        </h2>
        {RND_DATA.introParagraphs.map((p, idx) => (
          <p key={idx} className="subLead" style={{ marginBottom: '16px' }}>
            {p}
          </p>
        ))}

        {/* Core Values */}
        <div className="valueGrid3">
          {RND_DATA.coreValues.map((val, idx) => (
            <div key={val.title} className="overviewCard">
              <div className="lineIconBox">{icons[idx]}</div>
              <div className="subEyebrow" style={{ marginBottom: '4px' }}>
                {val.en}
              </div>
              <h3>{val.title}</h3>
              <p>{val.desc}</p>
            </div>
          ))}
        </div>

        {/* Vision Banner */}
        <div className="ceoBannerCapsule" style={{ margin: '0 0 64px' }}>
          <div className="ceoWatermark" aria-hidden="true">
            GREEN TECH
          </div>
          <div>
            <div className="subEyebrow">Vision</div>
            <p className="ceoQuoteText" style={{ marginBottom: '14px' }}>
              {RND_DATA.visionQuote}
            </p>
            <p className="subLead" style={{ maxWidth: '820px', position: 'relative', zIndex: 2 }}>
              {RND_DATA.closing}
            </p>
          </div>
        </div>
      </div>

      {/* 8 Specialized Laboratories (Verbatim from /rd/연구소-소개) */}
      <div className="subSectionBlock">
        <div className="subEyebrow">Research Facilities</div>
        <h2 className="subH2">
          연구소 주요 시설 안내 <span className="subH2Accent">(8개 전문 분석실)</span>
        </h2>
        <p className="subLead">
          시료 전처리부터 유기물·무기물·미생물·악취 분석, 시약·가스 안전보관 및 배기가스 스크러버까지 완벽한 분석 인프라를 운영합니다.
        </p>

        <div className="labGrid">
          {RND_DATA.labs.map((lab, idx) => (
            <div key={lab.nameKo} className="labCard">
              <div className="labEn">
                0{idx + 1} · {lab.nameEn}
              </div>
              <div className="labKo">{lab.nameKo}</div>
              <div className="labDesc">{lab.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </SubPageLayout>
  );
}

export function CertificatesPage({ onOpenPrivacy }) {
  const [selectedIdx, setSelectedIdx] = useState(null);

  useEffect(() => {
    if (selectedIdx === null) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedIdx(null);
      if (e.key === 'ArrowRight') {
        setSelectedIdx((prev) => (prev + 1) % CERTIFICATES.length);
      }
      if (e.key === 'ArrowLeft') {
        setSelectedIdx((prev) => (prev - 1 + CERTIFICATES.length) % CERTIFICATES.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIdx]);

  const activeCert = selectedIdx !== null ? CERTIFICATES[selectedIdx] : null;

  return (
    <SubPageLayout
      depth1Id="rnd"
      pageTitle="면허 및 인증서"
      bannerImage="./images/business-rnd.jpg"
      bannerAlt="(주)미래세상환경연구소 면허 및 인증서"
      onOpenPrivacy={onOpenPrivacy}
    >
      <div className="subSectionBlock">
        <div className="subEyebrow">Licenses &amp; Certifications</div>
        <h2 className="subH2">
          공식 등록 면허 및 <span className="subH2Accent">국립환경과학원 정도관리 검증</span>
        </h2>
        <p className="subLead">
          인천광역시 대기·수질·악취 측정대행업 공식 등록 및 환경부 국립환경과학원 전 분야 정도관리 적합 검증을 보유한 신뢰할 수 있는 전문기관입니다.
          각 카드를 클릭하시면 등록증·검증서 원본 이미지를 크게 확인하실 수 있습니다.
        </p>

        <div className="certGrid">
          {CERTIFICATES.map((cert, idx) => (
            <button
              key={cert.id}
              type="button"
              className="certCard certCardInteractive"
              onClick={() => setSelectedIdx(idx)}
              aria-label={`${cert.title} 원본 이미지 레이어 팝업 열기`}
            >
              <div>
                <div className="certThumbWrap">
                  <img src={cert.image} alt={cert.title} className="certThumbImg" loading="lazy" />
                  <span className="certZoomOverlay">
                    <ZoomIn size={18} />
                    <span>원본 크게 보기</span>
                  </span>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="certCatPill">{cert.category}</span>
                  <FileCheck2 size={20} color="#0071e3" />
                </div>
                <h3 className="certTitle">{cert.title}</h3>
                <div className="certNum">{cert.number}</div>
                <p style={{ fontSize: '14.5px', color: '#424245', lineHeight: 1.65, marginBottom: '14px' }}>
                  {cert.detail}
                </p>
              </div>
              <div className="certMeta">
                <div>발급기관 : {cert.issuer}</div>
                <div>{cert.date}</div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Certificate Image Lightbox Layer Popup */}
      {activeCert && (
        <div
          className="certModalBackdrop"
          role="dialog"
          aria-modal="true"
          aria-label={`${activeCert.title} 원본 보기`}
          onClick={() => setSelectedIdx(null)}
        >
          <div className="certModalPanel" onClick={(e) => e.stopPropagation()}>
            <div className="certModalHeader">
              <div>
                <span className="certCatPill" style={{ marginBottom: '6px' }}>
                  {activeCert.category}
                </span>
                <h3 className="certModalTitle">
                  {activeCert.title}{' '}
                  <span style={{ color: '#0071e3', fontSize: '16px', fontWeight: 700 }}>
                    ({activeCert.number})
                  </span>
                </h3>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <a
                  href={activeCert.image}
                  target="_blank"
                  rel="noreferrer"
                  className="certModalActionBtn"
                  title="새 창에서 원본 이미지 열기"
                >
                  <ExternalLink size={16} />
                  <span>새 창 열기</span>
                </a>
                <button
                  type="button"
                  className="certModalCloseBtn"
                  onClick={() => setSelectedIdx(null)}
                  aria-label="팝업 닫기"
                >
                  <X size={22} />
                </button>
              </div>
            </div>

            <div className="certModalBody">
              <button
                type="button"
                className="certNavBtn prev"
                onClick={() =>
                  setSelectedIdx((prev) => (prev - 1 + CERTIFICATES.length) % CERTIFICATES.length)
                }
                aria-label="이전 인증서"
              >
                <ChevronLeft size={24} />
              </button>

              <img
                src={activeCert.image}
                alt={activeCert.title}
                className="certModalImage"
              />

              <button
                type="button"
                className="certNavBtn next"
                onClick={() => setSelectedIdx((prev) => (prev + 1) % CERTIFICATES.length)}
                aria-label="다음 인증서"
              >
                <ChevronRight size={24} />
              </button>
            </div>

            <div className="certModalFooter">
              <span>
                발급기관: <strong>{activeCert.issuer}</strong> · {activeCert.date}
              </span>
              <span className="font-en" style={{ fontWeight: 700, color: '#0071e3' }}>
                {selectedIdx + 1} / {CERTIFICATES.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </SubPageLayout>
  );
}

export function EquipmentPage({ onOpenPrivacy }) {
  const [tab, setTab] = useState('analysis');
  const [keyword, setKeyword] = useState('');

  const list = tab === 'measurement' ? MEASUREMENT_EQUIPMENT : ANALYSIS_EQUIPMENT;
  const filtered = list.filter((row) => {
    const q = keyword.trim().toLowerCase();
    if (!q) return true;
    return (
      row.name.toLowerCase().includes(q) ||
      row.model.toLowerCase().includes(q) ||
      row.maker.toLowerCase().includes(q)
    );
  });

  return (
    <SubPageLayout
      depth1Id="rnd"
      pageTitle="보유장비"
      bannerImage="./images/business-rnd.jpg"
      bannerAlt="(주)미래세상환경연구소 보유장비 현황"
      onOpenPrivacy={onOpenPrivacy}
    >
      <div className="subSectionBlock">
        <div className="subEyebrow">Equipment Infrastructure</div>
        <h2 className="subH2">
          최신식 정밀 측정·분석장비 <span className="subH2Accent">66종 완비</span>
        </h2>
        <p className="subLead" style={{ marginBottom: '32px' }}>
          현장 측정장비 17종 및 GC/MS, HPLC, ICP, AAS, IC, TOC, UV 등 정밀 분석장비 49종을 통해 대기·수질·악취 전 항목을 정확하게 분석합니다.
        </p>

        <div className="equipToolbar">
          <div className="tabGroup">
            <button
              type="button"
              className={`tabBtn ${tab === 'analysis' ? 'active' : ''}`}
              onClick={() => {
                setTab('analysis');
                setKeyword('');
              }}
            >
              분석장비 ({ANALYSIS_EQUIPMENT.length}종)
            </button>
            <button
              type="button"
              className={`tabBtn ${tab === 'measurement' ? 'active' : ''}`}
              onClick={() => {
                setTab('measurement');
                setKeyword('');
              }}
            >
              측정장비 ({MEASUREMENT_EQUIPMENT.length}종)
            </button>
          </div>

          <div className="searchInputWrap">
            <Search size={17} color="#6e6e73" />
            <input
              type="text"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              placeholder="장비명, 모델명, 제조사 검색..."
              aria-label="보유장비 검색"
            />
          </div>
        </div>

        <div style={{ fontSize: '14.5px', color: '#6e6e73', marginBottom: '14px' }}>
          총 <strong style={{ color: '#0071e3' }}>{filtered.length}</strong>건의 장비가 조회되었습니다.
        </div>

        <div className="dataTableWrap">
          <table className="dataTable">
            <thead>
              <tr>
                <th style={{ width: '80px' }}>NO</th>
                <th>장비명</th>
                <th>모델명</th>
                <th>제조사</th>
                <th style={{ width: '90px', textAlign: 'center' }}>수량</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((item) => (
                <tr key={`${tab}-${item.no}`}>
                  <td className="font-en" style={{ fontWeight: 700, color: '#0071e3' }}>
                    {item.no}
                  </td>
                  <td style={{ fontWeight: 600, color: '#1d1d1f' }}>{item.name}</td>
                  <td className="font-en">{item.model}</td>
                  <td>{item.maker}</td>
                  <td className="font-en" style={{ textAlign: 'center', fontWeight: 700 }}>
                    {item.qty}
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={5} style={{ textAlign: 'center', padding: '40px 0', color: '#86868b' }}>
                    검색 조건에 해당하는 장비가 없습니다.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </SubPageLayout>
  );
}
