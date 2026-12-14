import React, { useState } from 'react';
import { ChevronUp, ExternalLink } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { COMPANY_INFO, FAMILY_SITES } from '../data/siteData';

export default function Footer({ onOpenPrivacy }) {
  const [familyOpen, setFamilyOpen] = useState(false);

  return (
    <footer className="siteFooter">
      <div className="footerInner">
        <div className="footerLogoRow">
          <BrandLogo variant="footer" />
        </div>

        <div className="footerMiddleRow">
          <div className="footerInfoList">
            <div className="footerInfoItem">
              <span className="footerInfoLabel">주소</span>
              <span className="footerInfoValue">{COMPANY_INFO.address}</span>
            </div>
            <div className="footerInfoItem">
              <span className="footerInfoLabel">TEL</span>
              <span className="footerInfoValue">{COMPANY_INFO.tel}</span>
            </div>
            <div className="footerInfoItem">
              <span className="footerInfoLabel">FAX</span>
              <span className="footerInfoValue">{COMPANY_INFO.fax}</span>
            </div>
            <div className="footerInfoItem">
              <span className="footerInfoLabel">E-mail</span>
              <span className="footerInfoValue">{COMPANY_INFO.email}</span>
            </div>
          </div>

          <div className="familySiteWrap">
            {familyOpen && (
              <div className="familySitePopover">
                {FAMILY_SITES.map((site) => (
                  <a
                    key={site.name}
                    href={site.url}
                    target="_blank"
                    rel="noreferrer"
                    className="familySiteLink"
                    onClick={() => setFamilyOpen(false)}
                  >
                    <span style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      {site.name}
                      <ExternalLink size={13} />
                    </span>
                  </a>
                ))}
              </div>
            )}
            <button
              type="button"
              className="familySiteBtn"
              onClick={() => setFamilyOpen((v) => !v)}
              aria-expanded={familyOpen}
            >
              <span className="font-en">Family Site</span>
              <ChevronUp
                size={18}
                style={{
                  transform: familyOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                  transition: 'transform 0.25s',
                }}
              />
            </button>
          </div>
        </div>

        <div className="footerBottomRow">
          <button
            type="button"
            className="footerPolicyLink"
            onClick={onOpenPrivacy}
          >
            개인정보처리방침
          </button>
          <p className="font-en">
            © 2026. {COMPANY_INFO.nameKo} ({COMPANY_INFO.nameEn}). All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
