import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronUp } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import DottedGlobe from '../components/DottedGlobe';
import {
  CORE_BUSINESS_CARDS,
  MAIN_GOAL_DATA,
  IMPACT_MARQUEE_ROW1,
  IMPACT_MARQUEE_ROW2,
} from '../data/siteData';

const SECTIONS = [
  { id: 'section-hero', label: 'Our Mission' },
  { id: 'section-business', label: 'Business' },
  { id: 'section-service', label: 'Our Service' },
  { id: 'section-impact', label: 'Our Impact' },
];

export default function HomePage({ onOpenPrivacy }) {
  const scrollRef = useRef(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [activeCard, setActiveCard] = useState(0);

  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    const handleScroll = () => {
      const h = window.innerHeight || 900;
      const top = container.scrollTop;
      const idx = Math.min(SECTIONS.length - 1, Math.max(0, Math.round(top / h)));
      setActiveIdx(idx);
    };

    const handleWinScroll = () => {
      if (window.innerWidth <= 1024) {
        const h = window.innerHeight || 800;
        const idx = Math.min(SECTIONS.length - 1, Math.max(0, Math.round(window.scrollY / h)));
        setActiveIdx(idx);
      }
    };

    container.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('scroll', handleWinScroll, { passive: true });
    return () => {
      container.removeEventListener('scroll', handleScroll);
      window.removeEventListener('scroll', handleWinScroll);
    };
  }, []);

  const scrollToSection = (index) => {
    const targetId = SECTIONS[index]?.id;
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToTop = () => {
    if (window.innerWidth > 1024 && scrollRef.current) {
      scrollRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const row1Double = [...IMPACT_MARQUEE_ROW1, ...IMPACT_MARQUEE_ROW1];
  const row2Double = [...IMPACT_MARQUEE_ROW2, ...IMPACT_MARQUEE_ROW2];

  return (
    <>
      <Header isLightFromScroll={activeIdx > 0} />

      {/* Right Floating 4-Dot Section Indicator (Desktop) */}
      <nav className="sectionIndicator" aria-label="메인 섹션 이동">
        {SECTIONS.map((sec, idx) => (
          <button
            key={sec.id}
            type="button"
            className={`indicatorBtn ${activeIdx === idx ? 'active' : ''}`}
            onClick={() => scrollToSection(idx)}
            aria-label={`${sec.label} 섹션으로 이동`}
          >
            <span className="indicatorLabel">{sec.label}</span>
            <span className="indicatorDot" />
          </button>
        ))}
      </nav>

      <div ref={scrollRef} className="scrollContainer pageBlurTarget">
        {/* ================= SECTION 1: HERO VIDEO ================= */}
        <section id="section-hero" className="snapSection heroSection">
          <video
            className="heroVideo"
            autoPlay
            loop
            muted
            playsInline
            poster="./images/hero-poster.jpg"
          >
            <source src="./videos/mseri-hero-bg.mp4" type="video/mp4" />
          </video>
          <div className="heroOverlay" />

          <div className="heroContent">
            <div className="heroEyebrow">MS ENVIRONMENT RESEARCH INSTITUTE</div>
            <h1 className="heroTitle">
              기업과 함께하는
              <br />
              깨끗한 환경 구현
            </h1>
            <p className="heroSubtitle">(주)미래세상환경연구소의 첫번째 목표입니다.</p>
            <div className="heroActions">
              <Link to="/support/contact" className="heroCtaPrimary">
                <span>상담문의</span>
                <ArrowRight size={18} />
              </Link>
              <button
                type="button"
                className="heroCtaGhost"
                onClick={() => scrollToSection(1)}
              >
                <span>주력 사업분야 보기</span>
              </button>
            </div>
          </div>

          <button
            type="button"
            className="scrollDownWrap"
            onClick={() => scrollToSection(1)}
            aria-label="아래 섹션으로 스크롤"
          >
            <span className="scrollDownText">SCROLL DOWN</span>
            <span className="mouseOutline">
              <span className="mouseWheel" />
            </span>
          </button>
        </section>

        {/* ================= SECTION 2: CORE BUSINESS AREAS (3-CARD ACCORDION) ================= */}
        <section id="section-business" className="snapSection businessSection">
          <div className="sectionHeaderCenter">
            <div className="sectionBlueTag">Business Focus</div>
            <h2 className="sectionMainTitle font-en">Core Business Areas</h2>
            <p className="sectionSubDesc">
              측정대행 · 대기·수질·악취 정밀분석 · 환경 연구소 R&amp;D까지 기업의 깨끗한 환경 구현을 지원하는 3대 주력 사업입니다.
            </p>
          </div>

          <div className="accordionWrap">
            {CORE_BUSINESS_CARDS.map((card, idx) => {
              const isExpanded = activeCard === idx;
              return (
                <div
                  key={card.id}
                  className={`accordionCard ${isExpanded ? 'expanded' : ''}`}
                  onMouseEnter={() => setActiveCard(idx)}
                  onClick={() => setActiveCard(idx)}
                >
                  <img src={card.image} alt={card.title} className="accordionBg" />
                  <div className="accordionScrim" />

                  <div className="accordionCollapsedTitle">{card.title}</div>

                  <div className="accordionExpandedContent">
                    <div className="accordionTopRow">
                      <span className="accordionEnCat">{card.enCategory}</span>
                      <span className="accordionNum">{card.num}</span>
                    </div>

                    <div className="accordionBottom">
                      <h3>{card.title}</h3>
                      <p>{card.desc}</p>

                      <div className="accordionFooterRow">
                        <Link to={card.path} className="viewMorePill">
                          <span className="font-en">View More</span>
                          <ArrowRight size={16} />
                        </Link>
                        {card.subLinks &&
                          card.subLinks.map((sub) => (
                            <Link key={sub.path} to={sub.path} className="quickSubPill">
                              {sub.label}
                            </Link>
                          ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* ================= SECTION 3: OUR SERVICE + DOTTED 3D GLOBE ================= */}
        <section id="section-service" className="snapSection serviceSection">
          <div className="serviceTop">
            <div className="sectionBlueTag">{MAIN_GOAL_DATA.eyebrow}</div>
            <h2 className="sectionMainTitle">{MAIN_GOAL_DATA.title}</h2>
            <p className="serviceDesc">{MAIN_GOAL_DATA.description}</p>

            <div className="pillCtaRow">
              <Link to="/business/agency" className="btnBluePill">
                <span>사업분야 자세히 보기</span>
                <ArrowRight size={17} />
              </Link>
              <Link to="/support/contact" className="btnWhitePill">
                <span>견적 및 상담문의</span>
                <ArrowRight size={17} />
              </Link>
            </div>
          </div>

          <div className="globeStage">
            <div className="watermarkMarquee" aria-hidden="true">
              <div className="watermarkTrack">
                <span>MS ENVIRONMENT RESEARCH INSTITUTE •</span>
                <span>CLEAN FUTURE PRECISION ANALYSIS •</span>
                <span>MS ENVIRONMENT RESEARCH INSTITUTE •</span>
                <span>CLEAN FUTURE PRECISION ANALYSIS •</span>
              </div>
            </div>

            <div className="globeCanvasWrap">
              <DottedGlobe />
            </div>
          </div>
        </section>

        {/* ================= SECTION 4: OUR IMPACT (DUAL COUNTER-SCROLLING MARQUEE) ================= */}
        <section id="section-impact" className="snapSection impactSection">
          <div className="sectionHeaderCenter" style={{ padding: '0 24px' }}>
            <div className="sectionBlueTag">Our Impact</div>
            <h2 className="sectionMainTitle">신뢰할 수 있는 인증과 첨단 분석 인프라</h2>
            <p className="sectionSubDesc" style={{ marginBottom: '26px' }}>
              국립환경과학원 정도관리 검증과 66종 최신 측정·분석장비, 29명의 환경 전문 기술진이 정확하고 신속한 시험분석을 보장합니다.
            </p>
            <div className="pillCtaRow">
              <Link to="/rnd/equipment" className="btnBluePill">
                <span>보유장비 및 인증 현황 보기</span>
                <ArrowRight size={17} />
              </Link>
            </div>
          </div>

          <div className="impactMarqueeOuter">
            <div className="marqueeRow dirLeft">
              <div className="marqueeTrack">
                {row1Double.map((item, idx) => (
                  <div key={`r1-${idx}`} className="impactCard">
                    <span className="impactCardBadge">{item.badge}</span>
                    <span className="impactCardLabel">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="marqueeRow dirRight">
              <div className="marqueeTrack">
                {row2Double.map((item, idx) => (
                  <div key={`r2-${idx}`} className="impactCard">
                    <span className="impactCardBadge font-en">{item.badge}</span>
                    <span className="impactCardLabel">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ================= FOOTER ================= */}
        <div className="footerSnapWrap">
          <Footer onOpenPrivacy={onOpenPrivacy} />
        </div>
      </div>

      <button
        type="button"
        className={`floatingTopBtn ${activeIdx > 0 ? 'visible' : ''}`}
        aria-label="맨 위로 이동"
        onClick={scrollToTop}
      >
        <ChevronUp size={18} />
        <span>TOP</span>
      </button>
    </>
  );
}
