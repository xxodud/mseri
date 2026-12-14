// (주)미래세상환경연구소 (MSERI) 전체 데이터
// 기존 사이트(https://www.mseri.co.kr/)의 실제 텍스트·인증·인력·보유장비 데이터를 원문 충실하게 구성

export const COMPANY_INFO = {
  nameKo: '(주)미래세상환경연구소',
  nameEn: 'MS ENVIRONMENT RESEARCH INSTITUTE Co.,LTD',
  ceo: '장수민',
  bizNumber: '472-87-01767',
  foundedDate: '2020년 8월 31일',
  registrationDate: '2021년 12월 15일',
  registrations: '제61호(대기), 제62호(수질), 제63호(악취)',
  address: '인천광역시 남동구 은봉로 52 1동 907호~909호(논현동, NIC지식산업센터)',
  lotAddress: '인천 남동구 논현동 446-3 (우) 21632',
  tel: '032-818-2300',
  fax: '032-818-2400',
  email: 'mseri@mseri.co.kr',
  hoursWeekday: '월 ~ 금 : 오전 8시 30분 ~ 오후 6시 30분',
  hoursWeekend: '토, 일 : 휴무',
  bank: {
    name: '중소기업은행 (IBK 기업은행)',
    account: '019-504093-04-016',
    holder: '(주)미래세상환경연구소',
    notices: [
      '시험분석 수수료는 성적서 발행 후 입금하여 주시기 바랍니다.',
      '입금시 업체명으로 입금해주시기 바랍니다.',
      '만약 업체명이 상이한 경우 입금 시 전화하여 꼭 확인바랍니다.',
    ],
  },
};

// 참조 사이트(dh82.co.kr)와 동일한 4대 GNB 메뉴 구조
export const NAV_MENUS = [
  {
    id: 'about',
    label: '회사소개',
    enLabel: 'About Us',
    path: '/about/ceo',
    children: [
      { label: 'CEO 인사말', path: '/about/ceo' },
      { label: '회사연혁', path: '/about/history' },
      { label: '조직도', path: '/about/organization' },
      { label: '기술인력', path: '/about/talent' },
      { label: '오시는 길', path: '/about/directions' },
    ],
  },
  {
    id: 'business',
    label: '사업분야',
    enLabel: 'Business',
    path: '/business/agency',
    children: [
      { label: '측정대행', path: '/business/agency' },
      { label: '대기 측정분석', path: '/business/air' },
      { label: '수질 측정분석', path: '/business/water' },
      { label: '악취 측정분석', path: '/business/odor' },
    ],
  },
  {
    id: 'rnd',
    label: '기술연구',
    enLabel: 'R&D & Infra',
    path: '/rnd/lab',
    children: [
      { label: '환경연구소', path: '/rnd/lab' },
      { label: '면허 및 인증서', path: '/rnd/certificates' },
      { label: '보유장비', path: '/rnd/equipment' },
    ],
  },
  {
    id: 'support',
    label: '고객지원',
    enLabel: 'Support',
    path: '/support/guide',
    children: [
      { label: '영업시간 및 안내', path: '/support/guide' },
      { label: '견적 및 상담문의', path: '/support/contact' },
    ],
  },
];

// 메인 섹션 2 — 주력 3대 사업 아코디언 카드
export const CORE_BUSINESS_CARDS = [
  {
    id: 'agency',
    num: '01',
    enCategory: 'Measurement Agency',
    title: '측정대행',
    desc: '2021년 12월 15일 정식 허가(제61·62·63호)를 받은 환경오염물질 자가측정대행 전문기관으로, 정확한 측정과 합리적인 비용의 최적 서비스를 제공합니다.',
    image: './images/business-agency.jpg',
    path: '/business/agency',
    tags: ['자가측정대행', '제61·62·63호', '정도관리검증'],
  },
  {
    id: 'air-water-odor',
    num: '02',
    enCategory: 'Air · Water · Odor',
    title: '대기 · 수질 · 악취',
    desc: '대기오염물질 65개 전 항목, 수질오염물질 61개 전 항목, 복합악취 및 지정악취물질 22개 전 항목의 정밀 시료채취와 분석을 원스톱으로 수행합니다.',
    image: './images/business-air-water-odor.jpg',
    path: '/business/air',
    subLinks: [
      { label: '대기', path: '/business/air' },
      { label: '수질', path: '/business/water' },
      { label: '악취', path: '/business/odor' },
    ],
  },
  {
    id: 'rnd',
    num: '03',
    enCategory: 'Environmental Research Institute',
    title: '환경 연구소',
    desc: '“녹색 기술로 여는 미래” 비전 아래 GC/MS, HPLC, ICP, AAS 등 최첨단 분석 인프라와 8개 전문 실험실로 친환경 기술과 솔루션을 연구·개발합니다.',
    image: './images/business-rnd.jpg',
    path: '/rnd/lab',
    tags: ['R&D 센터', '8대 전문실험실', '66종 첨단장비'],
  },
];

// 메인 섹션 3 — Our Service (기존 사이트 원문)
export const MAIN_GOAL_DATA = {
  eyebrow: '< The First Goal >',
  title: '환경오염물질 자가측정대행업',
  description:
    '2021년 12월 15일 환경오염물질 자가측정대행업을 정식으로 허가 받은 자가측정대행 전문업체(등록번호: 제61호, 62호, 63호)입니다. 대기, 수질, 악취 등 환경오염물질 분석업을 위하여 GC, GC/MS, HPLC, IC, ICP, AA, TOC, UV 등 고가의 최신식 환경오염 측정기기들과 최고의 기술진으로 배출업체에서 요구하는 대기, 수질, 악취의 모든 오염물질을 보다 저렴한 비용으로 정확하게 분석하여 최적의 서비스를 제공할 것이니, 많은 성원부탁드립니다.',
};

// 메인 섹션 4 — Our Impact 듀얼 마키 항목 (기존 사이트 실제 인증·분석장비·인력 기반)
export const IMPACT_MARQUEE_ROW1 = [
  { badge: '등록 제61호', label: '대기측정대행업' },
  { badge: '등록 제62호', label: '수질측정대행업' },
  { badge: '등록 제63호', label: '악취측정대행업' },
  { badge: '국립환경과학원', label: '정도관리검증서(대기)' },
  { badge: '국립환경과학원', label: '정도관리검증서(수질)' },
  { badge: '국립환경과학원', label: '정도관리검증서(악취)' },
  { badge: '전 항목 분석', label: '대기오염물질 65종' },
  { badge: '전 항목 분석', label: '특정대기유해물질 35종' },
  { badge: '전 항목 분석', label: '수질오염물질 61종' },
  { badge: '전 항목 분석', label: '지정악취물질 22종' },
];

export const IMPACT_MARQUEE_ROW2 = [
  { badge: 'PerkinElmer', label: 'GC/MS (Clarus 690)' },
  { badge: 'PerkinElmer', label: 'HPLC (Flexar)' },
  { badge: 'PerkinElmer', label: 'ICP (Avio 220)' },
  { badge: 'Agilent', label: 'AAS (280FS AA)' },
  { badge: 'Thermo Scientific', label: 'IC (Aquion RFIC)' },
  { badge: 'Analytikjena', label: 'TOC (Multi N/C 3100)' },
  { badge: 'SHIMADZU', label: 'UV-1900i 분광광도계' },
  { badge: 'MRU', label: 'Optima 7 가스측정기' },
  { badge: '전문 기술진', label: '환경공학 박사·석사' },
  { badge: '국가기술자격', label: '대기·수질환경기사 15명' },
];

export const FAMILY_SITES = [
  { name: '환경부', url: 'https://www.me.go.kr/' },
  { name: '국립환경과학원', url: 'https://www.nier.go.kr/' },
  { name: '한국환경공단', url: 'https://www.keco.or.kr/' },
  { name: '국가환경산업기술정보시스템', url: 'https://www.konetic.or.kr/' },
  { name: '인천광역시청', url: 'https://www.incheon.go.kr/' },
];

// CEO 인사말 (기존 사이트 원문 100%)
export const CEO_GREETING = {
  eyebrow: 'CEO Greeting',
  headlinePrefix: '지속 가능한 발전과 ',
  headlineAccent: '깨끗한 환경',
  headlineSuffix: '을 향한 약속',
  signature: '(주)미래세상환경연구소 대표이사 장수민',
  paragraphsLeft: [
    '안녕하십니까?\n환경과 미래를 생각하는 (주)미래세상환경연구소 대표이사 장수민입니다.',
    '저희 (주)미래세상환경연구소는 지속 가능한 발전과 깨끗한 환경을 목표로, 혁신적인 기술과 서비스를 통해 지구와 인간이 조화롭게 공존할 수 있는 세상을 만들어가고자 합니다. 오늘날 우리는 기후 변화와 환경오염이라는 도전에 직면해 있습니다. 이에 저희는 단순히 문제를 해결하는 것을 넘어, 새로운 가능성을 제시하는 기업이 되고자 합니다.',
    '(주)미래세상환경연구소는 설립 이래, 고객과 사회의 신뢰를 바탕으로 친환경적인 솔루션을 제공하며, 환경 보호와 경제적 가치를 동시에 실현하는 데 앞장서 왔습니다. 저희의 모든 사업은 "지속 가능성"이라는 핵심 가치를 중심으로 이루어지며, 이는 우리가 내리는 모든 결정과 행동의 기반이 되고 있습니다.',
  ],
  paragraphsRight: [
    '저희는 기술력과 전문성을 바탕으로 환경 개선을 위한 다양한 분야에서 솔루션을 제안하고 있으며, 더 나아가 고객 여러분과 함께 더 나은 미래를 만들어가고자 합니다. 이를 위해 항상 열린 마음으로 고객의 의견에 귀 기울이고, 혁신적인 변화를 두려워하지 않겠습니다.',
    '앞으로도 (주)미래세상환경연구소는 지속 가능한 지구를 위해 끊임없이 노력하며, 고객 여러분과 함께 성장하는 파트너가 되겠습니다.',
    '여러분의 지속적인 관심과 성원을 부탁드립니다.\n감사합니다.',
  ],
};

// 회사연혁 (기존 사이트 원문 100%)
export const HISTORY_ITEMS = [
  {
    year: '2024',
    date: '2024년 4월 23일',
    title: '공해방지시설업 추가 등',
    detail: '환경 종합 솔루션 역량 강화를 위한 공해방지시설업 사업 영역 확장',
  },
  {
    year: '2021',
    date: '2021년 12월 15일',
    title: '대기, 수질, 악취측정대행기관 등록',
    detail: '인천광역시 환경오염물질 자가측정대행업 정식 허가 등록 (제61호, 제62호, 제63호)',
  },
  {
    year: '2021',
    date: '2021년 3월 5일',
    title: '본사 이전',
    detail: '인천광역시 남동구 은봉로 52 (NIC지식산업센터 907호~909호)',
  },
  {
    year: '2020',
    date: '2020년 8월 31일',
    title: '(주)미래세상환경연구소 설립',
    detail: '인천광역시 남동구 은청로 76 법인 설립 및 개업',
  },
];

// 조직도 (기존 사이트 원문 100%)
export const ORG_DATA = {
  ceo: '대표이사',
  divisions: [
    {
      name: '경영지원부',
      en: 'Management Support Div.',
      teams: ['인사팀', '영업팀'],
    },
    {
      name: '측정사업부',
      en: 'Measurement Business Div.',
      teams: ['환경측정팀', '분석실험실'],
    },
    {
      name: '환경기술연구소',
      en: 'Environmental Tech R&D Center',
      teams: ['환경기술 연구개발', '정도관리 및 시험분석'],
    },
  ],
};

// 기술인력 (기존 사이트 원문 100%)
export const TECHNICAL_STAFF = [
  { role: '환경공학박사', count: 1, category: '연구·석박사' },
  { role: '환경공학석사', count: 3, category: '연구·석박사' },
  { role: '대기환경기사', count: 7, category: '환경기사' },
  { role: '수질환경기사', count: 8, category: '환경기사' },
  { role: '산업위생관리기사', count: 1, category: '전문기사' },
  { role: '화학분석기사', count: 1, category: '화학분석' },
  { role: '기상기사', count: 1, category: '전문기사' },
  { role: '대기환경산업기사', count: 2, category: '산업기사' },
  { role: '지형공간정보산업기사', count: 1, category: '산업기사' },
  { role: '화학분석기능사', count: 1, category: '기능사' },
  { role: '환경기능사', count: 3, category: '기능사' },
];

// 사업분야 상세 데이터 (대기 · 수질 · 악취 — 기존 사이트 원문 100%)
export const BUSINESS_DETAILS = {
  air: {
    id: 'air',
    title: '대기 측정분석',
    enLabel: 'Air Pollution Measurement & Analysis',
    banner: './images/banner-air.jpg',
    regNo: '대기측정대행업 등록번호 제 61 호',
    lawTitle: '대기환경보전법',
    lawText:
      '제39조(자가측정) ①사업자가 그 배출시설을 운영할 때에는 나오는 오염물질을 자가측정하거나 「환경분야 시험ㆍ검사 등에 관한 법률」 제16조에 따른 측정대행업자에게 측정하게 하여 그 결과를 사실대로 기록하고, 환경부령으로 정하는 바에 따라 보존하여야 한다.',
    sectionTitle: '대기오염물질 측정 및 분석항목',
    lead: '(주)미래세상환경연구소는 대기오염물질 전 항목 측정 및 분석이 가능합니다.',
    summaryBadge: '대기오염물질 65개 전 항목 / 특정대기유해물질 35개 전 항목',
    items: [
      '먼지', '비산먼지', '암모니아', '일산화탄소', '염화수소', '염소', '황산화물', '질소산화물',
      '이황화탄소', '황화수소', '불소화합물', '시안화수소', '매연', '히드라진', '비소', '카드뮴',
      '납', '크롬', '구리', '니켈', '아연', '수은', '베릴륨', '철', '폼알데하이드', '아세트알데하이드',
      '브롬화합물', '페놀류', '다환족방향탄화수소류', 'THC', '디클로로메탄', '클로로포름',
      '1,2-디클로로에탄', '벤젠', '트리클로로에틸렌', '테트라클로로에틸렌', '스타이렌', '에틸벤젠',
      '1,3-부타디엔', '아크릴로니트릴', '아닐린', '사염화탄소', '염화비닐', '벤지딘',
    ],
    highlightItem: '다환족방향탄화수소류',
  },
  water: {
    id: 'water',
    title: '수질 측정분석',
    enLabel: 'Water Quality Measurement & Analysis',
    banner: './images/banner-water.jpg',
    regNo: '수질측정대행업 등록번호 제 62 호',
    lawTitle: '물환경보전법',
    lawText:
      '제46조(수질오염물질의 측정) 사업자는 그가 운영하는 배출시설 및 방지시설을 적정하게 운영하기 위하여 배출되는 수질오염물질을 스스로 측정하거나 「환경분야 시험ㆍ검사 등에 관한 법률」 제16조에 따른 측정대행업자로 하여금 측정하게 할 수 있다.',
    sectionTitle: '수질오염물질 측정 및 분석항목',
    lead: '(주)미래세상환경연구소는 수질오염물질 전 항목 측정 및 분석이 가능합니다.',
    summaryBadge: '수질오염물질 61개 전 항목 / 특정수질유해물질 33개 전 항목',
    items: [
      '노말헥산추출물질', '부유물질', '색도', '생물화학적산소요구량', '수소이온농도', '용존산소',
      '총유기탄소', '클로로필a', '화학적산소요구량', '불소화합물', '시안', '아질산성 질소',
      '암모니아성 질소', '염소이온', '잔류염소', '냄새', '온도', '탁도', '전기전도도',
      '음이온계면활성제', '인산염인', '질산성 질소', '총인', '총질소', '페놀류', '구리', '납',
      '니켈', '망간', '바륨', '비소', '셀레늄', '수은', '아연', '안티몬', '주석', '철', '카드뮴',
      '크롬', '6가 크롬', '다이에틸헥실프탈레이트', '유기인', '폴리클로리네이티드비페닐',
      '다이에틸헥실아디페이트', '1,4-다이옥산', '폼알데하이드', '나프탈렌', '에피클로로하이드린',
      '아크릴아미드', '스타이렌', '페놀', '펜타클로로페놀', '염화비닐', '아크릴로니트릴',
      '브로모포름', '1,1-다이클로로에틸렌', '다이클로로메탄', '클로로폼', '1,1,1-트리클로로에탄',
      '1,2-다이클로로에탄', '벤젠', '사염화탄소', '트리클로로에틸렌', '톨루엔',
      '테트라클로로에틸렌', '에틸벤젠', '자일렌', '총대장균군', '분원성대장균군', '생태독성',
    ],
    highlightItem: '생태독성',
  },
  odor: {
    id: 'odor',
    title: '악취 측정분석',
    enLabel: 'Odor Measurement & Analysis',
    banner: './images/banner-odor.jpg',
    regNo: '악취측정대행업 등록번호 제 63 호',
    lawTitle: '악취방지법',
    lawText:
      '제17조(보고ㆍ검사 등) ① 환경부장관, 시ㆍ도지사 또는 대도시의 장은 악취의 배출로 환경오염 피해가 발생하거나 발생할 우려가 있는 경우 등 환경부령으로 정하는 경우에는 다음 각 호에 해당하는 자에게 필요한 보고를 명하거나 자료를 제출하게 할 수 있으며, 관계 공무원에게 해당 사업장 등에 출입하여 악취검사를 위한 시료(試料)를 채취하게 하거나 관계 서류ㆍ시설 및 장비 등을 검사하게 할 수 있다.',
    sectionTitle: '지정악취물질 측정 및 분석항목',
    lead: '(주)미래세상환경연구소는 지정악취물질 전 항목 측정 및 분석이 가능합니다.',
    summaryBadge: '복합악취 / 지정악취물질 22개 전 항목',
    items: [
      '복합악취', '암모니아', '메틸메르캅탄', '황화수소', '다이메틸설파이드', '다이메틸다이설파이드',
      '트라이메틸아민', '아세트알데하이드', '스타이렌', '프로피온알데하이드', '뷰틸알데하이드',
      'n-발레르알데하이드', 'i-발레르알데하이드', '톨루엔', '자일렌', '메틸에틸케톤',
      '메틸아이소뷰틸케톤', '뷰틸아세테이트', '프로피온산', 'n-뷰틸산', 'n-발레르산',
      'i-발레르산', 'i-뷰틸알코올',
    ],
    highlightItem: '복합악취',
  },
};

// 환경연구소 R&D 센터 (기존 사이트 원문 100%)
export const RND_DATA = {
  title: 'R&D 센터',
  welcome: '(주)미래세상환경연구소 R&D 센터에 오신 것을 환영합니다!',
  introParagraphs: [
    '우리 (주)미래세상환경연구소 R&D 센터는 지속 가능한 미래를 위한 혁신적인 환경 기술과 솔루션을 연구, 개발하는 전문 기관입니다. 기후 변화와 환경 오염이 인류에게 던지는 도전에 대응하며, 깨끗한 자연과 조화로운 삶을 실현하기 위해 끊임없이 노력하고 있습니다.',
    '저희 (주)미래세상환경연구소는 대기, 수질, 악취, 탄소 저감 기술 등 다양한 환경 분야에서 첨단 기술을 연구하고, 이를 통해 지속 가능한 산업 생태계 구축과 환경 문제 해결에 기여하고자 합니다. 또한, 산학협력 및 정부와의 협력을 통해 연구 성과를 실질적인 사회적 가치로 연결하는데 노력하고 있습니다.',
  ],
  visionQuote: '“녹색 기술로 여는 미래”',
  closing:
    '(주)미래세상환경연구소 R&D 센터는 자연과 인간이 공존하는 더 나은 세상을 만들기 위해 앞장서겠습니다. “녹색 기술로 여는 미래” 라는 비전을 가지고, 우리의 연구 성과가 모두의 삶에 긍정적인 영향을 미칠 수 있도록 최선을 다하겠습니다.',
  coreValues: [
    {
      en: 'Sustainability',
      title: '지속 가능성',
      desc: '사람과 지구를 위한 친환경 기술 개발',
    },
    {
      en: 'Innovation',
      title: '혁신',
      desc: '창의적이고 과학적인 접근으로 미래를 선도',
    },
    {
      en: 'Responsibility',
      title: '책임',
      desc: '환경 보전을 위한 사회적 책임 실천',
    },
  ],
  labs: [
    {
      nameKo: '일반실험실',
      nameEn: 'General Laboratory',
      desc: '시료 전처리, 수질·대기 일반 이화학 항목 측정 및 정밀 적정 분석 수행',
    },
    {
      nameKo: '유기물분석실',
      nameEn: 'Organic Analysis',
      desc: 'GC/MS, GC(ECD/FPD), HPLC, 열탈착장치 등을 활용한 휘발성·반휘발성 유기화합물 정밀 분석',
    },
    {
      nameKo: '무기물분석실',
      nameEn: 'Inorganic Analysis',
      desc: 'ICP, AAS, IC, UV 분광광도계를 통한 중금속 및 이온성 무기오염물질 정밀 정량 분석',
    },
    {
      nameKo: '미생물분석실',
      nameEn: 'Microbial Analysis',
      desc: '클린벤치, BOD·생태독성·미생물 인큐베이터, 콜로니카운터를 갖춘 위생·생태독성 전문 분석실',
    },
    {
      nameKo: '악취분석실',
      nameEn: 'Odor Analysis',
      desc: '무취공기제조장치 및 공기희석관능법 전용 시설을 갖춘 복합악취·지정악취 정밀 평가실',
    },
    {
      nameKo: '저울 및 시약보관실',
      nameEn: 'Scale & Reagent Storage',
      desc: '정밀 미량저울과 표준물질·조제시약 전용 냉장·냉동 보관 시스템 운영',
    },
    {
      nameKo: '측정장비 보관실 및 가스 보관실',
      nameEn: 'Equipment & Gas Storage',
      desc: '현장 시료채취장비 정기 검교정 관리 및 고순도 분석용 캐리어 가스 안전 보관',
    },
    {
      nameKo: '스크러버',
      nameEn: 'SCRUBBER',
      desc: '실험실 배기가스 정화를 위한 전용 친환경 대기방지설비(Scrubber) 상시 가동',
    },
  ],
};

// 면허 및 인증서 7종 (기존 사이트 원문 100% + 원본 스캔 이미지 경로)
export const CERTIFICATES = [
  {
    id: 1,
    category: '사업자등록',
    title: '사업자 등록증',
    number: '472-87-01767',
    issuer: '남인천세무서장',
    date: '개업일 2020년 08월 31일 (발급 2021.03.25)',
    detail: '법인명 (주)미래세상환경연구소 · 대표자 장수민 · 인천광역시 남동구 은봉로 52, 1동 9층 907~909호',
    image: './images/certs/cert-biz.jpg',
  },
  {
    id: 2,
    category: '측정대행업 등록',
    title: '대기측정대행업등록증',
    number: '제 61 호',
    issuer: '인천광역시장',
    date: '등록일 2021년 12월 15일',
    detail: '대기오염물질 65개 전 항목 및 특정대기유해물질 35개 전 항목 자가측정대행 공식 등록',
    image: './images/certs/cert-air.png',
  },
  {
    id: 3,
    category: '측정대행업 등록',
    title: '수질측정대행업등록증',
    number: '제 62 호',
    issuer: '인천광역시장',
    date: '등록일 2021년 12월 15일',
    detail: '수질오염물질 61개 전 항목 및 특정수질유해물질 33개 전 항목 자가측정대행 공식 등록',
    image: './images/certs/cert-water.png',
  },
  {
    id: 4,
    category: '측정대행업 등록',
    title: '악취측정대행업등록증',
    number: '제 63 호',
    issuer: '인천광역시장',
    date: '등록일 2021년 12월 15일',
    detail: '복합악취 및 지정악취물질 22개 전 항목 측정대행 공식 등록',
    image: './images/certs/cert-odor.png',
  },
  {
    id: 5,
    category: '정도관리 검증',
    title: '정도관리검증서(대기)',
    number: '제2024-182호 (국립환경과학원 적합)',
    issuer: '환경부 · 국립환경과학원장',
    date: '유효기간 2024.01.01 ~ 2026.12.31',
    detail: '환경분야 시험·검사기관 대기 분야 정도관리 숙련도 및 현장평가 적합 검증 완료 (발급 2023.12.27)',
    image: './images/certs/cert-qa-air.png',
  },
  {
    id: 6,
    category: '정도관리 검증',
    title: '정도관리검증서(수질)',
    number: '국립환경과학원 적합',
    issuer: '환경부 · 국립환경과학원장',
    date: '유효기간 2024.01.01 ~ 2026.12.31',
    detail: '환경분야 시험·검사기관 수질 분야 정도관리 숙련도 및 현장평가 적합 검증 완료 (발급 2023.12.27)',
    image: './images/certs/cert-qa-water.png',
  },
  {
    id: 7,
    category: '정도관리 검증',
    title: '정도관리검증서(악취)',
    number: '국립환경과학원 적합',
    issuer: '환경부 · 국립환경과학원장',
    date: '유효기간 2024.01.01 ~ 2026.12.31',
    detail: '환경분야 시험·검사기관 악취 분야 정도관리 숙련도 및 현장평가 적합 검증 완료 (발급 2023.12.27)',
    image: './images/certs/cert-qa-odor.png',
  },
];

// 보유장비 — 현장 측정장비 17종 (기존 사이트 원문표 100%)
export const MEASUREMENT_EQUIPMENT = [
  { no: 1, name: '굴뚝시료채취장치(입자상)', model: 'KXC-572-O', maker: 'APEX', qty: 6 },
  { no: 2, name: '굴뚝시료채취장치(가스상)', model: 'KXC-623', maker: 'APEX', qty: 6 },
  { no: 3, name: '대기배출가스측정기', model: 'Optima 7', maker: 'MRU', qty: 5 },
  { no: 4, name: '대기배출가스측정기', model: 'NOVA compact', maker: 'MRU', qty: 1 },
  { no: 5, name: 'THC 측정기', model: 'PHX-4200', maker: 'LDARtools', qty: 1 },
  { no: 6, name: 'THC 측정기', model: 'Polaris', maker: 'Pollution s.r.l.', qty: 1 },
  { no: 7, name: '수분량 측정기', model: 'MAC125', maker: 'MAC', qty: 2 },
  { no: 8, name: '전기식지시저울', model: 'SPX622KR', maker: 'OHAUS', qty: 6 },
  { no: 9, name: '기압계', model: '7676 hPa', maker: 'BARIGO', qty: 6 },
  { no: 10, name: '하이볼륨 에어샘플러', model: 'HV-1700RW', maker: 'SIBATA', qty: 4 },
  { no: 11, name: '풍향풍속계', model: 'Kestrel5500', maker: 'KESTREL', qty: 1 },
  { no: 12, name: '매연 농도표', model: '링겔만 스모그차트', maker: 'KNJ', qty: 1 },
  { no: 13, name: '악취 시료채취장치', model: 'TAS-10', maker: '탑트레이딩', qty: 1 },
  { no: 14, name: '시료채취차량 (대기)', model: '스타렉스', maker: '현대', qty: 1 },
  { no: 15, name: '시료채취차량 (대기)', model: '스타리아', maker: '현대', qty: 3 },
  { no: 16, name: '시료채취차량 (수질, 악취)', model: '모닝', maker: '기아', qty: 2 },
  { no: 17, name: '시료채취차량 (대기)', model: '스타렉스', maker: '현대', qty: 1 },
];

// 보유장비 — 정밀 분석장비 49종 (기존 사이트 원문표 100%)
export const ANALYSIS_EQUIPMENT = [
  { no: 1, name: '가스크로마토그래피-질량분석기', model: 'Clarus 690GC / Clarus SQ8T MS', maker: 'PerkinElmer', qty: 1 },
  { no: 2, name: '가스크로마토그래피-질량분석기', model: 'Clarus 690GC / Clarus SQ8T MS', maker: 'PerkinElmer', qty: 1 },
  { no: 3, name: '열탈착장치', model: 'TurboMatrix 350', maker: 'PerkinElmer', qty: 1 },
  { no: 4, name: '헤드스페이스 샘플러', model: 'TurboMatrix 40', maker: 'PerkinElmer', qty: 1 },
  { no: 5, name: '가스크로마토그래피', model: 'Clarus 690GC / ECD/FPD', maker: 'PerkinElmer', qty: 1 },
  { no: 6, name: '고성능액체크로마토그래피', model: 'Flexar', maker: 'PerkinElmer', qty: 1 },
  { no: 7, name: '유도결합플라즈마', model: 'Avio 220', maker: 'PerkinElmer', qty: 1 },
  { no: 8, name: '원자흡수분광광도계', model: '280FS AA', maker: 'Agilent', qty: 1 },
  { no: 9, name: '자외선/가시선 분광광도계', model: 'UV-1900i', maker: 'SHIMADZU', qty: 1 },
  { no: 10, name: 'TOC 분석기', model: 'Multi N/C 3100', maker: 'Analytikjena', qty: 1 },
  { no: 11, name: '초순수제조장치', model: 'EXL-5', maker: '비바젠', qty: 1 },
  { no: 12, name: '드라이오븐', model: 'C-DF3', maker: '창신과학', qty: 1 },
  { no: 13, name: '진공건조기', model: 'C-DVD1', maker: '창신과학', qty: 1 },
  { no: 14, name: '전기로', model: 'DMF-4.5', maker: '랩하우스', qty: 1 },
  { no: 15, name: '전기식지시저울', model: 'AX224KR', maker: 'OHAUS', qty: 1 },
  { no: 16, name: '전기식지시저울', model: 'PX225DKR', maker: 'OHAUS', qty: 1 },
  { no: 17, name: 'pH미터', model: 'HM-40X', maker: 'TOADKK', qty: 1 },
  { no: 18, name: 'pH미터', model: 'HM-40P', maker: 'TOADKK', qty: 1 },
  { no: 19, name: '생태독성 인큐베이터', model: 'YVS-1203P4-L', maker: '비전바이오넥스', qty: 1 },
  { no: 20, name: 'BOD 인큐베이터', model: 'BI-P-250', maker: '랩하우스', qty: 1 },
  { no: 21, name: '인큐베이터 (미생물용)', model: 'C-IND1', maker: '창신과학', qty: 2 },
  { no: 22, name: '항온수조(4구)', model: 'C-WBD4', maker: '창신과학', qty: 1 },
  { no: 23, name: '항온수조(4구)', model: 'C-WBD4', maker: '창신과학', qty: 1 },
  { no: 24, name: '항온수조(12구)', model: 'C-WBD12', maker: '창신과학', qty: 1 },
  { no: 25, name: '회전증발농축기', model: 'Hei-Vap Core', maker: 'Heidolph', qty: 1 },
  { no: 26, name: '속실렛추출장치', model: 'C-SH6', maker: '창신과학', qty: 1 },
  { no: 27, name: '고상추출장치', model: '57250-U', maker: 'Spelco', qty: 1 },
  { no: 28, name: 'DO 미터', model: '4010-1W', maker: 'YSI', qty: 1 },
  { no: 29, name: '클린벤치', model: 'HQ-CB-900', maker: '코아테크', qty: 1 },
  { no: 30, name: '콜로니카운터', model: 'C-CO3', maker: '창신과학', qty: 1 },
  { no: 31, name: '가열식 자석교반기', model: 'HSD180', maker: '미성과학', qty: 1 },
  { no: 32, name: '교반기 (4구)', model: 'MS2024', maker: '미성과학', qty: 1 },
  { no: 33, name: '고압멸균기', model: 'C-AC1', maker: '창신과학', qty: 1 },
  { no: 34, name: '킬달분해장치', model: 'C-KH6', maker: '창신과학', qty: 1 },
  { no: 35, name: '원심분리기', model: 'DIM0412S', maker: 'DLAB', qty: 1 },
  { no: 36, name: '분액여두진탕기', model: 'C-SKR', maker: '창신과학', qty: 1 },
  { no: 37, name: '초음파세척기', model: 'POWERSONIC 620', maker: '화신테크', qty: 1 },
  { no: 38, name: '다항목측정기', model: 'HI98194', maker: 'HANNA', qty: 1 },
  { no: 39, name: '경도측정기', model: 'HI97735C', maker: 'HANNA', qty: 1 },
  { no: 40, name: '암모니아측정기', model: 'HI97715C', maker: 'HANNA', qty: 1 },
  { no: 41, name: '잔류염소측정기', model: 'HI97701C', maker: 'HANNA', qty: 1 },
  { no: 42, name: '조도계', model: 'TM-201', maker: 'TENMARS', qty: 1 },
  { no: 43, name: '탁도계', model: '2100Q', maker: 'HACH', qty: 1 },
  { no: 44, name: '무취공기제조장치', model: 'OA-301A', maker: '탑트레이딩', qty: 1 },
  { no: 45, name: '피펫초음파세척기', model: 'POWERSONIC 212', maker: '(주)화신테크', qty: 1 },
  { no: 46, name: '이온크로마토그래피', model: 'Aquion RFIC', maker: 'Thermo Scientific', qty: 1 },
  { no: 47, name: '튜브컨디셔너', model: 'APK 1200', maker: 'KNR', qty: 1 },
  { no: 48, name: '2차급 순수제조장치', model: 'Pure RO 2 Plus', maker: 'Pure RO II+DI', qty: 1 },
  { no: 49, name: '불소증류장치', model: 'VAPODEST200', maker: 'Gerhardt', qty: 1 },
];
