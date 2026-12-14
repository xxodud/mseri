import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Phone, Printer, Mail, Clock, Landmark, CheckCircle2, ArrowRight } from 'lucide-react';
import SubPageLayout from '../components/SubPageLayout';
import { COMPANY_INFO } from '../data/siteData';

export function GuidePage({ onOpenPrivacy }) {
  return (
    <SubPageLayout
      depth1Id="support"
      pageTitle="영업시간 및 안내"
      bannerImage="./images/banner-support.jpg"
      bannerAlt="(주)미래세상환경연구소 고객지원 안내"
      onOpenPrivacy={onOpenPrivacy}
    >
      <div className="subSectionBlock">
        <div className="subEyebrow">Customer Support</div>
        <h2 className="subH2">
          영업시간 및 <span className="subH2Accent">고객센터 안내</span>
        </h2>

        <div className="overviewCardGrid" style={{ marginBottom: '48px' }}>
          <div className="overviewCard">
            <div className="lineIconBox">
              <Clock size={24} />
            </div>
            <h3>영업시간</h3>
            <p style={{ fontSize: '17px', fontWeight: 600, color: '#1d1d1f', marginBottom: '8px' }}>
              {COMPANY_INFO.hoursWeekday}
            </p>
            <p>{COMPANY_INFO.hoursWeekend}</p>
          </div>

          <div className="overviewCard">
            <div className="lineIconBox">
              <Phone size={24} />
            </div>
            <h3>대표 연락처</h3>
            <p style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                <Phone size={16} color="#0071e3" /> TEL : <strong>{COMPANY_INFO.tel}</strong>
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                <Printer size={16} color="#0071e3" /> FAX : {COMPANY_INFO.fax}
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                <Mail size={16} color="#0071e3" /> E-mail : {COMPANY_INFO.email}
              </span>
            </p>
          </div>
        </div>

        {/* IBK Bank Info (Verbatim from /고객센터/견적문의) */}
        <div className="bankCard">
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
            <Landmark size={26} color="#0071e3" />
            <h3 style={{ fontSize: '23px', fontWeight: 700 }}>시험분석 수수료 입금 계좌 안내</h3>
          </div>

          <div className="bankGrid">
            <div className="bankItem">
              <div className="bankItemLabel">은행</div>
              <div className="bankItemValue">{COMPANY_INFO.bank.name}</div>
            </div>
            <div className="bankItem">
              <div className="bankItemLabel">계좌번호</div>
              <div className="bankItemValue font-en" style={{ color: '#0071e3' }}>
                {COMPANY_INFO.bank.account}
              </div>
            </div>
            <div className="bankItem">
              <div className="bankItemLabel">예금주</div>
              <div className="bankItemValue">{COMPANY_INFO.bank.holder}</div>
            </div>
          </div>

          <ul style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {COMPANY_INFO.bank.notices.map((note, idx) => (
              <li key={idx} style={{ fontSize: '15px', color: '#333336' }}>
                ▪ {note}
              </li>
            ))}
          </ul>
        </div>

        <Link to="/support/contact" className="btnBluePill">
          <span>온라인 견적 및 상담문의 바로가기</span>
          <ArrowRight size={17} />
        </Link>
      </div>
    </SubPageLayout>
  );
}

export function ContactPage({ onOpenPrivacy }) {
  const [form, setForm] = useState({
    company: '',
    name: '',
    phone: '',
    email: '',
    field: '측정대행 (대기·수질·악취)',
    message: '',
    agree: false,
  });
  const [sending, setSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [sendMode, setSendMode] = useState('email'); // 'email' | 'mailto'
  const [errorMsg, setErrorMsg] = useState('');

  const buildMailtoHref = () => {
    const subject = `[홈페이지 견적·상담문의] ${form.company} (${form.field})`;
    const body = [
      `업체명/기관명: ${form.company}`,
      `담당자 성함: ${form.name}`,
      `연락처: ${form.phone}`,
      `이메일: ${form.email}`,
      `문의 분야: ${form.field}`,
      '',
      '[문의 내용]',
      form.message,
    ].join('\n');
    return `mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    if (!form.agree) {
      setErrorMsg('개인정보 수집 및 이용에 동의해 주세요.');
      return;
    }

    setSending(true);
    try {
      const response = await fetch(`https://formsubmit.co/ajax/${COMPANY_INFO.email}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          _subject: `[홈페이지 견적·상담문의] ${form.company} - ${form.field}`,
          _replyto: form.email,
          _template: 'table',
          _captcha: 'false',
          업체명: form.company,
          담당자성함: form.name,
          연락처: form.phone,
          이메일: form.email,
          문의분야: form.field,
          문의내용: form.message,
        }),
      });

      const result = await response.json().catch(() => ({}));
      if (response.ok && (result.success === 'true' || result.success === true || response.status === 200)) {
        setSendMode('email');
        setSubmitted(true);
      } else {
        throw new Error(result.message || '이메일 전송 서버 응답 오류');
      }
    } catch {
      // 네트워크/보안정책 등으로 API 전송이 차단된 경우 기본 메일 앱으로 즉시 연동
      window.location.href = buildMailtoHref();
      setSendMode('mailto');
      setSubmitted(true);
    } finally {
      setSending(false);
    }
  };

  return (
    <SubPageLayout
      depth1Id="support"
      pageTitle="견적 및 상담문의"
      bannerImage="./images/banner-support.jpg"
      bannerAlt="(주)미래세상환경연구소 견적문의"
      onOpenPrivacy={onOpenPrivacy}
    >
      <div className="subSectionBlock">
        <div className="subEyebrow">Inquiry</div>
        <h2 className="subH2">
          환경오염물질 측정대행 및 분석 견적,
          <br />
          <span className="subH2Accent">전문 담당자가 신속하게 답변</span>해 드립니다.
        </h2>

        {/* dh82.co.kr Signature Light-Gray Email Banner Strip */}
        <div className="emailBannerStrip">
          <div>
            <div style={{ fontSize: '14px', color: '#6e6e73', marginBottom: '4px' }}>
              이메일 및 전화 직접 상담문의 (접수 시 자동 이메일 발송)
            </div>
            <div style={{ fontSize: '20px', fontWeight: 700, color: '#1d1d1f' }}>
              <a href={`mailto:${COMPANY_INFO.email}`} style={{ color: '#0071e3' }}>
                {COMPANY_INFO.email}
              </a>{' '}
              · TEL {COMPANY_INFO.tel}
            </div>
          </div>
          <div style={{ fontSize: '14.5px', color: '#424245' }}>
            {COMPANY_INFO.hoursWeekday} ({COMPANY_INFO.hoursWeekend})
          </div>
        </div>

        {/* IBK Fee Guide Card */}
        <div className="bankCard">
          <div style={{ fontWeight: 700, fontSize: '18px', marginBottom: '12px', color: '#1d1d1f' }}>
            수수료 입금 계좌 안내 ({COMPANY_INFO.bank.name} ·{' '}
            <span className="font-en" style={{ color: '#0071e3' }}>
              {COMPANY_INFO.bank.account}
            </span>{' '}
            · 예금주 {COMPANY_INFO.bank.holder})
          </div>
          <ul style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '14.5px', color: '#424245' }}>
            {COMPANY_INFO.bank.notices.map((n, idx) => (
              <li key={idx}>▪ {n}</li>
            ))}
          </ul>
        </div>

        {submitted ? (
          <div
            style={{
              background: '#f0f6ff',
              border: '1px solid #bfdbfe',
              borderRadius: '24px',
              padding: '48px 36px',
              textAlign: 'center',
              maxWidth: '920px',
            }}
          >
            <CheckCircle2 size={46} color="#0071e3" style={{ margin: '0 auto 16px' }} />
            <h3 style={{ fontSize: '24px', fontWeight: 700, marginBottom: '10px' }}>
              {sendMode === 'email'
                ? `${COMPANY_INFO.email} 로 견적·상담문의가 발송되었습니다.`
                : '메일 작성 창으로 문의 내용이 연결되었습니다.'}
            </h3>
            <p style={{ color: '#424245', marginBottom: '26px', lineHeight: 1.75 }}>
              담당자 확인 후 영업시간 기준 신속히 회신드리겠습니다.
              <br />
              긴급 문의는 대표번호 <strong>{COMPANY_INFO.tel}</strong> 또는{' '}
              <a href={buildMailtoHref()} style={{ color: '#0071e3', fontWeight: 700 }}>
                {COMPANY_INFO.email}
              </a>
              로 직접 연락 부탁드립니다.
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', flexWrap: 'wrap' }}>
              <button
                type="button"
                className="btnBluePill"
                onClick={() => {
                  setSubmitted(false);
                  setForm({
                    company: '',
                    name: '',
                    phone: '',
                    email: '',
                    field: '측정대행 (대기·수질·악취)',
                    message: '',
                    agree: false,
                  });
                }}
              >
                추가 문의 작성하기
              </button>
              <a href={buildMailtoHref()} className="btnWhitePill">
                메일 앱으로 직접 보내기
              </a>
            </div>
          </div>
        ) : (
          <form className="inquiryForm" onSubmit={handleSubmit}>
            <div style={{ fontSize: '14px', color: '#6e6e73' }}>
              <span className="reqStar">*</span> 은 필수 입력사항입니다. 접수 시{' '}
              <strong style={{ color: '#0071e3' }}>{COMPANY_INFO.email}</strong> 으로 자동 발송됩니다.
            </div>

            {errorMsg && (
              <div
                style={{
                  padding: '14px 18px',
                  borderRadius: '12px',
                  background: '#fff1f2',
                  color: '#be123c',
                  fontSize: '14.5px',
                  fontWeight: 600,
                }}
              >
                {errorMsg}
              </div>
            )}

            <div className="formRow2">
              <div className="fieldGroup">
                <label className="fieldLabel" htmlFor="inq-company">
                  업체명 / 기관명<span className="reqStar">*</span>
                </label>
                <input
                  id="inq-company"
                  type="text"
                  required
                  className="fieldInput"
                  placeholder="업체명을 입력해 주세요"
                  value={form.company}
                  onChange={(e) => setForm({ ...form, company: e.target.value })}
                />
              </div>

              <div className="fieldGroup">
                <label className="fieldLabel" htmlFor="inq-name">
                  담당자 성함<span className="reqStar">*</span>
                </label>
                <input
                  id="inq-name"
                  type="text"
                  required
                  className="fieldInput"
                  placeholder="담당자 성함을 입력해 주세요"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </div>
            </div>

            <div className="formRow2">
              <div className="fieldGroup">
                <label className="fieldLabel" htmlFor="inq-phone">
                  연락처<span className="reqStar">*</span>
                </label>
                <input
                  id="inq-phone"
                  type="tel"
                  required
                  className="fieldInput"
                  placeholder="010-0000-0000"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                />
              </div>

              <div className="fieldGroup">
                <label className="fieldLabel" htmlFor="inq-email">
                  이메일<span className="reqStar">*</span>
                </label>
                <input
                  id="inq-email"
                  type="email"
                  required
                  className="fieldInput"
                  placeholder="example@company.co.kr"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>
            </div>

            <div className="fieldGroup">
              <label className="fieldLabel" htmlFor="inq-field">
                문의 분야<span className="reqStar">*</span>
              </label>
              <select
                id="inq-field"
                className="fieldSelect"
                value={form.field}
                onChange={(e) => setForm({ ...form, field: e.target.value })}
              >
                <option value="측정대행 (대기·수질·악취)">측정대행 (대기·수질·악취 통합)</option>
                <option value="대기 측정분석">대기 측정분석 (제61호)</option>
                <option value="수질 측정분석">수질 측정분석 (제62호)</option>
                <option value="악취 측정분석">악취 측정분석 (제63호)</option>
                <option value="환경연구소 R&D 및 기타">환경연구소 R&amp;D 및 기타 문의</option>
              </select>
            </div>

            <div className="fieldGroup">
              <label className="fieldLabel" htmlFor="inq-msg">
                문의 내용 (배출시설 종류, 측정 항목, 희망 일정 등)<span className="reqStar">*</span>
              </label>
              <textarea
                id="inq-msg"
                rows={5}
                required
                className="fieldTextarea"
                placeholder="측정 항목, 배출구 수량, 희망 측정 시기 등을 남겨주시면 정확한 견적을 안내해 드립니다."
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
              />
            </div>

            <div className="fieldGroup">
              <div className="fieldLabel">개인정보 수집 및 이용 동의</div>
              <div className="privacyBox">
                <strong>(주)미래세상환경연구소 개인정보 수집·이용 안내</strong>
                <br />
                1. 수집항목: 업체명, 담당자 성함, 연락처, 이메일, 문의내용
                <br />
                2. 수집 및 이용목적: 환경오염물질 측정대행·분석 견적 산출 및 상담 회신
                <br />
                3. 보유 및 이용기간: 문의 접수 및 상담 완료 후 1년간 보관 후 지체 없이 파기 (관련 법령에 따라 보존이 필요한 경우 해당 기간 준수)
                <br />
                4. 동의를 거부할 권리가 있으나, 미동의 시 온라인 견적·상담 접수가 제한될 수 있습니다.
              </div>
              <label className="checkRow">
                <input
                  type="checkbox"
                  checked={form.agree}
                  onChange={(e) => setForm({ ...form, agree: e.target.checked })}
                />
                <span>개인정보 수집 및 이용에 동의합니다. (필수)</span>
              </label>
            </div>

            <div>
              <button
                type="submit"
                className="btnBluePill"
                disabled={sending}
                style={{ padding: '17px 42px', opacity: sending ? 0.7 : 1 }}
              >
                <span>{sending ? '이메일 발송 중...' : '견적 및 상담 문의 접수하기'}</span>
                <ArrowRight size={18} />
              </button>
            </div>
          </form>
        )}
      </div>
    </SubPageLayout>
  );
}
