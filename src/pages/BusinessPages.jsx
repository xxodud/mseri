import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Wind, Droplets, Sparkles, ShieldCheck, ArrowRight, Search } from 'lucide-react';
import SubPageLayout from '../components/SubPageLayout';
import { MAIN_GOAL_DATA, BUSINESS_DETAILS } from '../data/siteData';

export function AgencyPage({ onOpenPrivacy }) {
  const fields = [
    {
      icon: <Wind size={24} />,
      title: '대기 측정분석 (제 61 호)',
      desc: '대기환경보전법 제39조 자가측정 대행. 대기오염물질 65개 전 항목 및 특정대기유해물질 35개 전 항목 측정·분석.',
      path: '/business/air',
    },
    {
      icon: <Droplets size={24} />,
      title: '수질 측정분석 (제 62 호)',
      desc: '물환경보전법 제46조 수질오염물질 측정 대행. 수질오염물질 61개 전 항목 및 특정수질유해물질 33개 전 항목 분석.',
      path: '/business/water',
    },
    {
      icon: <Sparkles size={24} />,
      title: '악취 측정분석 (제 63 호)',
      desc: '악취방지법 제17조 관련 복합악취 및 지정악취물질 22개 전 항목 시료채취 및 정밀 관능·기기 분석.',
      path: '/business/odor',
    },
    {
      icon: <ShieldCheck size={24} />,
      title: '국립환경과학원 정도관리 검증',
      desc: '대기·수질·악취 전 분야 국립환경과학원 정도관리 적합 검증(2024~2026)을 획득한 공인 신뢰도.',
      path: '/rnd/certificates',
    },
  ];

  const steps = [
    { step: 'STEP 01', title: '측정 의뢰 및 상담', desc: '배출시설 현황 파악 및 법적 측정주기·항목 맞춤 견적 안내' },
    { step: 'STEP 02', title: '현장 시료채취', desc: '전문 시료채취차량 및 검교정 완료 장비로 국가공정시험기준 준수 채취' },
    { step: 'STEP 03', title: '연구소 정밀 분석', desc: 'GC/MS, HPLC, ICP, AAS 등 49종 첨단 분석장비 및 정도관리 기준 분석' },
    { step: 'STEP 04', title: '시험성적서 발행', desc: '신속·정확한 공인 시험성적서 발급 및 사후 환경관리 자문 지원' },
  ];

  return (
    <SubPageLayout
      depth1Id="business"
      pageTitle="측정대행"
      bannerImage="./images/business-agency.jpg"
      bannerAlt="환경오염물질 자가측정대행업"
      onOpenPrivacy={onOpenPrivacy}
    >
      <div className="subSectionBlock">
        <div className="subEyebrow">Overview &amp; Core Values</div>
        <h2 className="subH2">
          {MAIN_GOAL_DATA.title} <span className="subH2Accent">(제61·62·63호)</span>
        </h2>
        <p className="subLead">{MAIN_GOAL_DATA.description}</p>

        <div className="overviewCardGrid">
          {fields.map((f) => (
            <Link key={f.title} to={f.path} className="overviewCard" style={{ display: 'block' }}>
              <div className="lineIconBox">{f.icon}</div>
              <h3>{f.title}</h3>
              <p style={{ marginBottom: '18px' }}>{f.desc}</p>
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  color: '#0071e3',
                  fontWeight: 700,
                  fontSize: '14.5px',
                }}
              >
                자세히 보기 <ArrowRight size={15} />
              </span>
            </Link>
          ))}
        </div>
      </div>

      <div className="subSectionBlock">
        <div className="subEyebrow">Process</div>
        <h2 className="subH2">자가측정대행 진행 절차</h2>
        <div className="processGrid4">
          {steps.map((s) => (
            <div key={s.step} className="processCard">
              <div className="processStep">{s.step}</div>
              <h4>{s.title}</h4>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </SubPageLayout>
  );
}

export function BusinessDetailPage({ type, onOpenPrivacy }) {
  const data = BUSINESS_DETAILS[type] || BUSINESS_DETAILS.air;
  const [query, setQuery] = useState('');

  const filteredItems = data.items.filter((item) =>
    item.toLowerCase().includes(query.trim().toLowerCase())
  );

  return (
    <SubPageLayout
      depth1Id="business"
      pageTitle={data.title}
      bannerImage={data.banner}
      bannerAlt={data.title}
      onOpenPrivacy={onOpenPrivacy}
    >
      {/* Legal Basis Section (Verbatim from mseri.co.kr) */}
      <div className="subSectionBlock">
        <div className="subEyebrow">{data.enLabel}</div>
        <h2 className="subH2">관련 법령 안내</h2>
        <div className="lawBox">
          <div className="lawTitle">{data.lawTitle}</div>
          <p className="lawText">{data.lawText}</p>
        </div>
      </div>

      {/* Registration & Measurement Items Section */}
      <div className="subSectionBlock">
        <div className="regInfoBanner">
          <div>
            <div className="regInfoTitle">{data.sectionTitle}</div>
            <div className="regInfoSub">{data.lead}</div>
          </div>
          <span className="regPillTag">{data.regNo}</span>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '16px',
            marginBottom: '12px',
          }}
        >
          <div
            style={{
              padding: '10px 20px',
              borderRadius: '999px',
              background: '#f0f6ff',
              color: '#0071e3',
              fontWeight: 700,
              fontSize: '15px',
            }}
          >
            {data.summaryBadge}
          </div>

          <div className="searchInputWrap">
            <Search size={17} color="#6e6e73" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="분석항목 검색 (예: 벤젠, 먼지, COD...)"
              aria-label="분석항목 검색"
            />
          </div>
        </div>

        <div className="pollutantChipGrid">
          {filteredItems.map((item) => (
            <span
              key={item}
              className={`pollutantChip ${item === data.highlightItem ? 'highlight' : ''}`}
            >
              {item}
            </span>
          ))}
          {filteredItems.length === 0 && (
            <p style={{ color: '#6e6e73', padding: '16px 0' }}>
              검색 조건에 일치하는 분석항목이 없습니다.
            </p>
          )}
        </div>

        <div style={{ marginTop: '48px', display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          <Link to="/support/contact" className="btnBluePill">
            <span>{data.title} 견적 문의하기</span>
            <ArrowRight size={17} />
          </Link>
          <Link to="/rnd/equipment" className="btnWhitePill">
            <span>관련 보유장비 보기</span>
            <ArrowRight size={17} />
          </Link>
        </div>
      </div>
    </SubPageLayout>
  );
}
