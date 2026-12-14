import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, ChevronDown, ChevronUp } from 'lucide-react';
import Header from './Header';
import Footer from './Footer';
import { NAV_MENUS } from '../data/siteData';

export default function SubPageLayout({
  depth1Id,
  pageTitle,
  bannerImage,
  bannerAlt,
  onOpenPrivacy,
  children,
}) {
  const location = useLocation();
  const [openDropdown, setOpenDropdown] = useState(null);
  const [showTop, setShowTop] = useState(false);

  const currentGroup = NAV_MENUS.find((m) => m.id === depth1Id) || NAV_MENUS[0];
  const currentChild =
    currentGroup.children.find((c) => c.path === location.pathname) || currentGroup.children[0];

  useEffect(() => {
    setOpenDropdown(null);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 280);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <Header forceLight />
      <div className="subPageWrapper pageBlurTarget" onClick={() => openDropdown && setOpenDropdown(null)}>
        <section className="subHeroArea">
          <div className="subHeroTopBar">
            <div>
              <div className="subDepth1">{currentGroup.label}</div>
              <h1 className="subPageTitle">{pageTitle}</h1>
            </div>

            {/* dh82.co.kr Signature Pill Breadcrumb / LNB */}
            <div className="lnbBar" onClick={(e) => e.stopPropagation()}>
              <Link to="/" className="lnbHomeBtn" aria-label="홈으로 이동">
                <Home size={21} />
              </Link>

              {/* 1-Depth Pill Dropdown */}
              <div className="lnbDropdownWrap">
                <button
                  type="button"
                  className={`lnbPillBtn ${openDropdown === 'd1' ? 'open' : ''}`}
                  onClick={() => setOpenDropdown((v) => (v === 'd1' ? null : 'd1'))}
                >
                  <span>{currentGroup.label}</span>
                  <ChevronDown size={18} className="lnbChevron" />
                </button>
                {openDropdown === 'd1' && (
                  <div className="lnbMenuPopover">
                    {NAV_MENUS.map((m) => (
                      <Link
                        key={m.id}
                        to={m.path}
                        className={`lnbPopoverItem ${m.id === currentGroup.id ? 'active' : ''}`}
                        onClick={() => setOpenDropdown(null)}
                      >
                        {m.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* 2-Depth Pill Dropdown */}
              <div className="lnbDropdownWrap">
                <button
                  type="button"
                  className={`lnbPillBtn ${openDropdown === 'd2' ? 'open' : ''}`}
                  onClick={() => setOpenDropdown((v) => (v === 'd2' ? null : 'd2'))}
                >
                  <span>{currentChild.label}</span>
                  <ChevronDown size={18} className="lnbChevron" />
                </button>
                {openDropdown === 'd2' && (
                  <div className="lnbMenuPopover">
                    {currentGroup.children.map((sub) => (
                      <Link
                        key={sub.path}
                        to={sub.path}
                        className={`lnbPopoverItem ${sub.path === location.pathname ? 'active' : ''}`}
                        onClick={() => setOpenDropdown(null)}
                      >
                        {sub.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="subBannerWrap">
            <img src={bannerImage} alt={bannerAlt || pageTitle} className="subBannerImg" />
          </div>
        </section>

        <main className="subMainContent">{children}</main>

        <Footer onOpenPrivacy={onOpenPrivacy} />
      </div>

      <button
        type="button"
        className={`floatingTopBtn ${showTop ? 'visible' : ''}`}
        aria-label="맨 위로 이동"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        <ChevronUp size={18} />
        <span>TOP</span>
      </button>
    </>
  );
}
