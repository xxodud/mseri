import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { X, ArrowUpRight } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { NAV_MENUS } from '../data/siteData';

export default function Header({ forceLight = false, isLightFromScroll = false }) {
  const location = useLocation();
  const [megaOpen, setMegaOpen] = useState(false);
  const [sitemapOpen, setSitemapOpen] = useState(false);

  const isLight = forceLight || isLightFromScroll;

  useEffect(() => {
    setMegaOpen(false);
    setSitemapOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (sitemapOpen) {
      document.body.classList.add('menu-open');
    } else {
      document.body.classList.remove('menu-open');
    }
    return () => document.body.classList.remove('menu-open');
  }, [sitemapOpen]);

  const isMenuActive = (menu) =>
    menu.children.some((child) => location.pathname === child.path) ||
    location.pathname.startsWith(`/${menu.id}`);

  return (
    <>
      <div onMouseLeave={() => setMegaOpen(false)}>
        <header
          className={`siteHeader ${isLight ? 'lightTheme' : ''} ${megaOpen ? 'megaOpen' : ''}`}
        >
          <div className="headerInner">
            <Link to="/" className="brandLogoLink" aria-label="(주)미래세상환경연구소 홈">
              <BrandLogo variant={isLight || megaOpen ? 'dark' : 'light'} />
            </Link>

            <nav
              className="desktopNav"
              aria-label="주요 메뉴"
              onMouseEnter={() => setMegaOpen(true)}
            >
              {NAV_MENUS.map((menu) => (
                <Link
                  key={menu.id}
                  to={menu.path}
                  className={`navTopLink ${isMenuActive(menu) ? 'active' : ''}`}
                >
                  {menu.label}
                </Link>
              ))}
            </nav>

            <div className="headerUtility">
              <button
                type="button"
                id="all-menu-toggle"
                className={`hamburgerBtn ${sitemapOpen ? 'open' : ''}`}
                aria-label="전체 메뉴 토글"
                aria-expanded={sitemapOpen}
                onClick={() => {
                  setMegaOpen(false);
                  setSitemapOpen((prev) => !prev);
                }}
              >
                <span className="hamburgerBar" />
                <span className="hamburgerBar" />
              </button>
            </div>
          </div>
        </header>

        {/* Full-width Hover Mega Menu Panel */}
        <div
          className={`megaMenuPanel ${megaOpen ? 'visible' : ''}`}
          onMouseEnter={() => setMegaOpen(true)}
          onMouseLeave={() => setMegaOpen(false)}
        >
          <div className="megaMenuInner">
            <div className="megaLeftSpacer" />
            <div className="megaColumns">
              {NAV_MENUS.map((menu) => (
                <div key={menu.id} className="megaCol">
                  {menu.children.map((sub) => (
                    <Link
                      key={sub.path}
                      to={sub.path}
                      className={`megaSubLink ${location.pathname === sub.path ? 'active' : ''}`}
                      onClick={() => setMegaOpen(false)}
                    >
                      {sub.label}
                    </Link>
                  ))}
                </div>
              ))}
            </div>
            <div className="megaRightSpacer" />
          </div>
        </div>
      </div>

      {/* Fullscreen Animated Sitemap Overlay */}
      <div
        className={`sitemapOverlay ${sitemapOpen ? 'open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="전체 사이트맵"
      >
        <button
          type="button"
          className="sitemapCloseBtn"
          aria-label="전체 메뉴 닫기"
          onClick={() => setSitemapOpen(false)}
        >
          <X size={26} />
        </button>

        <div className="sitemapGrid">
          {NAV_MENUS.map((menu) => (
            <div key={menu.id} className="sitemapCol">
              <div className="sitemapEn">{menu.enLabel}</div>
              <h2 className="sitemapTitle">{menu.label}</h2>
              <ul className="sitemapList">
                {menu.children.map((sub) => (
                  <li key={sub.path}>
                    <Link
                      to={sub.path}
                      className="sitemapLink"
                      onClick={() => setSitemapOpen(false)}
                    >
                      <span>{sub.label}</span>
                      <ArrowUpRight size={17} />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
