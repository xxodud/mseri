import React, { useEffect, useState } from 'react';
import { HashRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { X } from 'lucide-react';
import HomePage from './pages/HomePage';
import {
  CeoPage,
  HistoryPage,
  OrganizationPage,
  TalentPage,
  DirectionsPage,
} from './pages/AboutPages';
import { AgencyPage, BusinessDetailPage } from './pages/BusinessPages';
import { LabPage, CertificatesPage, EquipmentPage } from './pages/RndPages';
import { GuidePage, ContactPage } from './pages/SupportPages';
import { COMPANY_INFO } from './data/siteData';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function PrivacyModal({ open, onClose }) {
  if (!open) return null;
  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 2000,
        background: 'rgba(0,0,0,0.6)',
        backdropFilter: 'blur(6px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '24px',
      }}
      onClick={onClose}
    >
      <div
        style={{
          background: '#fff',
          borderRadius: '24px',
          maxWidth: '640px',
          width: '100%',
          padding: '36px',
          boxShadow: '0 24px 60px rgba(0,0,0,0.3)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h3 style={{ fontSize: '22px', fontWeight: 700 }}>개인정보처리방침</h3>
          <button type="button" onClick={onClose} aria-label="닫기">
            <X size={24} />
          </button>
        </div>
        <div style={{ fontSize: '14.5px', color: '#424245', lineHeight: 1.8 }}>
          <p style={{ marginBottom: '12px' }}>
            <strong>{COMPANY_INFO.nameKo}</strong>는 개인정보 보호법 등 관련 법령에 따라 이용자의 개인정보를 보호하고 이와 관련한 고충을 신속하고 원활하게 처리하기 위하여 다음과 같이 개인정보처리방침을 수립·공개합니다.
          </p>
          <p style={{ marginBottom: '10px' }}>
            1. 처리 목적: 환경오염물질 자가측정대행 및 시험분석 견적 상담, 성적서 발행 및 업무 연락
          </p>
          <p style={{ marginBottom: '10px' }}>
            2. 처리 항목: 업체명, 담당자명, 연락처, 이메일, 문의내용
          </p>
          <p style={{ marginBottom: '10px' }}>
            3. 보유 기간: 상담 및 계약 목적 달성 후 지체 없이 파기 (법령상 보존 의무 기간 준수)
          </p>
          <p>
            4. 개인정보 보호 문의처: TEL {COMPANY_INFO.tel} / E-mail {COMPANY_INFO.email}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [privacyOpen, setPrivacyOpen] = useState(false);

  return (
    <HashRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage onOpenPrivacy={() => setPrivacyOpen(true)} />} />

        {/* 1. 회사소개 */}
        <Route path="/about/ceo" element={<CeoPage onOpenPrivacy={() => setPrivacyOpen(true)} />} />
        <Route path="/about/history" element={<HistoryPage onOpenPrivacy={() => setPrivacyOpen(true)} />} />
        <Route path="/about/organization" element={<OrganizationPage onOpenPrivacy={() => setPrivacyOpen(true)} />} />
        <Route path="/about/talent" element={<TalentPage onOpenPrivacy={() => setPrivacyOpen(true)} />} />
        <Route path="/about/directions" element={<DirectionsPage onOpenPrivacy={() => setPrivacyOpen(true)} />} />

        {/* 2. 사업분야 */}
        <Route path="/business/agency" element={<AgencyPage onOpenPrivacy={() => setPrivacyOpen(true)} />} />
        <Route path="/business/air" element={<BusinessDetailPage type="air" onOpenPrivacy={() => setPrivacyOpen(true)} />} />
        <Route path="/business/water" element={<BusinessDetailPage type="water" onOpenPrivacy={() => setPrivacyOpen(true)} />} />
        <Route path="/business/odor" element={<BusinessDetailPage type="odor" onOpenPrivacy={() => setPrivacyOpen(true)} />} />

        {/* 3. 기술연구 */}
        <Route path="/rnd/lab" element={<LabPage onOpenPrivacy={() => setPrivacyOpen(true)} />} />
        <Route path="/rnd/certificates" element={<CertificatesPage onOpenPrivacy={() => setPrivacyOpen(true)} />} />
        <Route path="/rnd/equipment" element={<EquipmentPage onOpenPrivacy={() => setPrivacyOpen(true)} />} />

        {/* 4. 고객지원 */}
        <Route path="/support/guide" element={<GuidePage onOpenPrivacy={() => setPrivacyOpen(true)} />} />
        <Route path="/support/contact" element={<ContactPage onOpenPrivacy={() => setPrivacyOpen(true)} />} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      <PrivacyModal open={privacyOpen} onClose={() => setPrivacyOpen(false)} />
    </HashRouter>
  );
}
