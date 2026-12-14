import React from 'react';
import { MapPin, Phone, Printer, Mail, Clock, Users, Award } from 'lucide-react';
import SubPageLayout from '../components/SubPageLayout';
import {
  COMPANY_INFO,
  CEO_GREETING,
  HISTORY_ITEMS,
  ORG_DATA,
  TECHNICAL_STAFF,
  MAIN_GOAL_DATA,
} from '../data/siteData';

export function CeoPage({ onOpenPrivacy }) {
  return (
    <SubPageLayout
      depth1Id="about"
      pageTitle="CEO 인사말"
      bannerImage="./images/banner-about.jpg"
      bannerAlt="(주)미래세상환경연구소 본사 전경"
      onOpenPrivacy={onOpenPrivacy}
    >
      <div className="subSectionBlock">
        <div className="subEyebrow">{CEO_GREETING.eyebrow}</div>
        <h2 className="subH2">
          {CEO_GREETING.headlinePrefix}
          <span className="subH2Accent">{CEO_GREETING.headlineAccent}</span>
          {CEO_GREETING.headlineSuffix}
        </h2>

        <div className="ceoBannerCapsule">
          <div className="ceoWatermark" aria-hidden="true">
            MSERI
          </div>
          <div className="ceoCapsuleLeft">
            <p className="ceoQuoteText">
              “기업과 함께하는 깨끗한 환경 구현 — 지속 가능성이라는 핵심 가치 아래 고객과 함께 성장하는 환경 파트너가 되겠습니다.”
            </p>
            <div className="ceoBadgeInline">
              <span className="ceoBadgeRole">(주)미래세상환경연구소 대표이사</span>
              <strong className="ceoBadgeName">{COMPANY_INFO.ceo}</strong>
            </div>
          </div>
          <div className="ceoPortraitWrap">
            <img
              src="./images/ceo-photo.jpg"
              alt="(주)미래세상환경연구소 대표이사 장수민"
              className="ceoPortraitImg"
            />
          </div>
        </div>

        <div className="ceoTwoCol">
          <div>
            {CEO_GREETING.paragraphsLeft.map((p, idx) => (
              <p key={`l-${idx}`}>{p}</p>
            ))}
          </div>
          <div>
            {CEO_GREETING.paragraphsRight.map((p, idx) => (
              <p key={`r-${idx}`}>{p}</p>
            ))}
          </div>
        </div>

        <div className="ceoSignRow">{CEO_GREETING.signature}</div>
      </div>

      {/* Company Overview Box from /회사소개 */}
      <div className="subSectionBlock">
        <div className="lawBox">
          <div className="lawTitle">회사소개 · {MAIN_GOAL_DATA.title}</div>
          <p className="lawText">{MAIN_GOAL_DATA.description}</p>
        </div>
      </div>
    </SubPageLayout>
  );
}

export function HistoryPage({ onOpenPrivacy }) {
  return (
    <SubPageLayout
      depth1Id="about"
      pageTitle="회사연혁"
      bannerImage="./images/banner-about.jpg"
      bannerAlt="(주)미래세상환경연구소 회사연혁"
      onOpenPrivacy={onOpenPrivacy}
    >
      <div className="subSectionBlock">
        <div className="subEyebrow">History</div>
        <h2 className="subH2">
          신뢰와 전문성으로 걸어온 <span className="subH2Accent">미래세상환경연구소</span>의 발자취
        </h2>
        <p className="subLead">
          2020년 법인 설립 이래 대기·수질·악취 측정대행기관 공식 등록과 공해방지시설업 확장까지 지속적인 성장을 이어가고 있습니다.
        </p>

        <div className="historyTimeline">
          {HISTORY_ITEMS.map((item, idx) => (
            <div key={idx} className="historyRow">
              <div className="historyYear">{item.year}</div>
              <div>
                <div className="historyDate">{item.date}</div>
                <div className="historyTitle">{item.title}</div>
                <div className="historyDetail">{item.detail}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SubPageLayout>
  );
}

export function OrganizationPage({ onOpenPrivacy }) {
  return (
    <SubPageLayout
      depth1Id="about"
      pageTitle="조직도"
      bannerImage="./images/banner-about.jpg"
      bannerAlt="(주)미래세상환경연구소 조직도"
      onOpenPrivacy={onOpenPrivacy}
    >
      <div className="subSectionBlock">
        <div className="subEyebrow">Organization</div>
        <h2 className="subH2">
          체계적인 전문 조직과 <span className="subH2Accent">유기적 협업 시스템</span>
        </h2>
        <p className="subLead">
          경영지원부, 측정사업부, 환경기술연구소의 전문 분업 체계를 통해 현장 시료채취부터 정밀 분석, R&amp;D까지 신속하고 정확하게 대응합니다.
        </p>

        <div className="orgChartBox">
          <div className="orgCeoNode">{ORG_DATA.ceo}</div>
          <div className="orgStemV" />
          <div className="orgStemH" />
          <div className="orgDivGrid">
            {ORG_DATA.divisions.map((div) => (
              <div key={div.name} className="orgDivCard">
                <div className="orgDivEn">{div.en}</div>
                <div className="orgDivName">{div.name}</div>
                <div className="orgTeamList">
                  {div.teams.map((team) => (
                    <div key={team} className="orgTeamPill">
                      {team}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SubPageLayout>
  );
}

export function TalentPage({ onOpenPrivacy }) {
  const totalCount = TECHNICAL_STAFF.reduce((sum, s) => sum + s.count, 0);

  return (
    <SubPageLayout
      depth1Id="about"
      pageTitle="기술인력"
      bannerImage="./images/banner-about.jpg"
      bannerAlt="(주)미래세상환경연구소 기술인력 현황"
      onOpenPrivacy={onOpenPrivacy}
    >
      <div className="subSectionBlock">
        <div className="subEyebrow">Technical Experts</div>
        <h2 className="subH2">
          최고의 전문성을 갖춘 <span className="subH2Accent">환경 측정·분석 기술진</span>
        </h2>
        <p className="subLead">
          환경공학 박사·석사 연구진을 비롯하여 대기·수질환경기사, 화학분석기사 등 국가기술자격을 보유한 전문 인력이 정밀한 분석 결과를 제공합니다.
        </p>

        <div className="staffSummaryRow">
          <div className="statCard">
            <div className="statLabel" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <Users size={16} /> 보유 자격·전문인력 총합
            </div>
            <div className="statValue">{totalCount}명</div>
          </div>
          <div className="statCard">
            <div className="statLabel" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <Award size={16} /> 환경공학 박사·석사
            </div>
            <div className="statValue">4명</div>
          </div>
          <div className="statCard">
            <div className="statLabel" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <Award size={16} /> 대기·수질환경기사
            </div>
            <div className="statValue">15명</div>
          </div>
        </div>

        <div className="staffGrid">
          {TECHNICAL_STAFF.map((item) => (
            <div key={item.role} className="staffCard">
              <div>
                <div className="staffCat">{item.category}</div>
                <div className="staffRole">{item.role}</div>
              </div>
              <div className="staffCount">{item.count}명</div>
            </div>
          ))}
        </div>
      </div>
    </SubPageLayout>
  );
}

export function DirectionsPage({ onOpenPrivacy }) {
  return (
    <SubPageLayout
      depth1Id="about"
      pageTitle="오시는 길"
      bannerImage="./images/banner-about.jpg"
      bannerAlt="(주)미래세상환경연구소 오시는 길"
      onOpenPrivacy={onOpenPrivacy}
    >
      <div className="subSectionBlock">
        <div className="subEyebrow">Directions</div>
        <h2 className="subH2">
          인천광역시 남동구 은봉로 52 <span className="subH2Accent">NIC지식산업센터</span>
        </h2>
        <p className="subLead">
          인천광역시 남동구 은봉로 52 1동 907호~909호(논현동, NIC지식산업센터)에 위치한 (주)미래세상환경연구소에서 여러분의 방문을 기다립니다!
        </p>

        <div className="mapFrameWrap">
          <iframe
            title="(주)미래세상환경연구소 위치 지도"
            src="https://maps.google.com/maps?q=%EC%9D%B8%EC%B2%9C%EA%B4%91%EC%97%AD%EC%8B%9C%20%EB%82%A8%EB%8F%99%EA%B5%AC%20%EC%9D%80%EB%B4%89%EB%A1%9C%2052%20NIC%EC%A7%80%EC%8B%9D%EC%82%B0%EC%97%85%EC%84%BC%ED%84%B0&t=&z=16&ie=UTF8&iwloc=&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

        <div className="overviewCardGrid">
          <div className="overviewCard">
            <div className="lineIconBox">
              <MapPin size={24} />
            </div>
            <h3>본사 및 실험실 주소</h3>
            <p>
              {COMPANY_INFO.address}
              <br />
              지번주소: {COMPANY_INFO.lotAddress}
            </p>
          </div>

          <div className="overviewCard">
            <div className="lineIconBox">
              <Phone size={24} />
            </div>
            <h3>대표 연락처 및 영업시간</h3>
            <p style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                <Phone size={15} /> TEL : {COMPANY_INFO.tel}
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                <Printer size={15} /> FAX : {COMPANY_INFO.fax}
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                <Mail size={15} /> E-mail : {COMPANY_INFO.email}
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                <Clock size={15} /> {COMPANY_INFO.hoursWeekday} ({COMPANY_INFO.hoursWeekend})
              </span>
            </p>
          </div>
        </div>
      </div>
    </SubPageLayout>
  );
}
