import { IMG, MEDIA, homeImg } from './media';

/**
 * 统一拼接部署子路径（base: '/siarete'），杜绝双斜杠或漏前缀
 */
export function withBase(path = '/'): string {
  const cleanBase = import.meta.env.BASE_URL.replace(/\/$/, '');
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${cleanBase}${cleanPath}`;
}

export const siteMeta = {
  brand: 'SIARETE',
  companyLegal: 'CM Crafts & Gifts',
  founded: 2015,
  title: 'SIARETE — Custom Metal Crafts Manufacturer | CM Crafts & Gifts',
  description:
    'Custom medals, challenge coins, enamel pins and bespoke metal gifts from one factory since 2015 — free design & proof, no MOQ, 7-day physical samples.',
  email: 'info@siarete.com',
  phoneDisplay: '+86 153 4321 5723',
  wechat: '+86 153 4321 5723',
  whatsapp: '8615343215723',
  whatsappText: 'Hi, I found SIARETE (CM Crafts & Gifts) online and would like to discuss a custom metal project.',
  address: '10 Industrial Avenue, Xiaolan Town, Zhongshan, Guangdong, China',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Xiaolan+Town+Zhongshan+Guangdong+China',
  replyPromise: 'Within 1 business hour',
};

/** 询盘表单统一的品类下拉选项（与 site-copy 对齐） */
export const inquiryProductOptions = [
  'Not sure yet',
  'Medals',
  'Challenge Coins',
  'Enamel Pins',
  'Keychains',
  'Fridge Magnets',
  'Bottle Openers',
  'Button Badges',
  'Cufflinks & Tie Clips',
  'Other',
] as const;

/** 首屏轮播内容（保持 Pure-Hook 零按钮视觉序幕） */
export const slides = [
  {
    eyebrow: 'CUSTOM METAL MANUFACTURING · SINCE 2015',
    titleTop: 'ONE FACTORY.',
    titleBottom: 'DIE TO DELIVERY.',
    image: IMG.heroCoins,
  },
  {
    eyebrow: 'MEDALS · CHALLENGE COINS · ENAMEL PINS',
    titleTop: 'FREE PROOF.',
    titleBottom: '7-DAY SAMPLES.',
    image: IMG.heroMedals,
  },
  {
    eyebrow: 'ISO 9001:2015 · IN-HOUSE TOOLING & QC',
    titleTop: 'BUILT TO BE',
    titleBottom: 'HELD & KEPT.',
    image: IMG.heroBadges,
  },
];

/**
 * 首页客户评价（来自 site-copy/home.md 真实买家原声）
 */
export const testimonials = [
  {
    org: 'Regional Race Program',
    meta: 'CUSTOM RACE MEDALS · TIGHT TURNAROUND',
    badge: 'EVENT PRODUCTION · QC INTERCEPT',
    quote:
      '“We needed the medals for a race with a tight turnaround. The team was responsive throughout. There was a minor issue with the Pantone matching on the ribbon, but they caught it during QC and fixed it before shipping. Saved our event.”',
    name: 'Sarah Jenkins',
    role: 'Event Coordinator',
    spec: 'CATEGORY: CUSTOM MEDALS\nDETAIL: SUBLIMATED RIBBON + 100% QC',
  },
  {
    org: 'Members’ Collectors Club',
    meta: 'CLUB CHALLENGE COINS · REPEAT BUYER',
    badge: '3D DIE-CAST & EDGE DETAIL',
    quote:
      '“We’ve used a few different suppliers for our club’s challenge coins. The 3D relief on these was noticeably deeper than the last batch we got. The edge detailing is clean and the weight feels right. Will use again.”',
    name: 'Marcus T.',
    role: 'Club Manager',
    spec: 'CATEGORY: CHALLENGE COINS\nDETAIL: DEEP 3D RELIEF + CLEAN RIM',
  },
  {
    org: 'Independent Retail Brand',
    meta: 'METAL KEYCHAINS · RETAIL DISPLAY',
    badge: 'RETAIL BACKING CARDS & FINISH',
    quote:
      '“We expected a cheaper look. But the keychains feel surprisingly solid in the hand, and the printed backing cards were exactly what we needed for our retail display. Good value for the price.”',
    name: 'Tom H.',
    role: 'Founder',
    spec: 'CATEGORY: CUSTOM KEYCHAINS\nDETAIL: SOLID BODY + RETAIL CARD',
  },
];

/**
 * 首页下单流程（融合 site-copy 真实承诺：分项透明报价、免费改图后开模、7 天实样、全检出货）
 */
export const steps = [
  [
    '01',
    'Direct Quote',
    'Send artwork, size and quantity. You receive unit price, tooling cost and lead time itemized in one reply.',
  ],
  [
    '02',
    'Free Artwork Proof',
    'Free digital proof revised until the layout is right. Nothing is cut before you sign off.',
  ],
  [
    '03',
    '7-Day Physical Sample',
    'Hold a finished physical sample in about 7 working days to verify relief, plating and weight before bulk.',
  ],
  [
    '04',
    'In-House Production',
    'Tooling, stamping or casting, coloring and electroplating run under one roof on our 2,000+ m² floor.',
  ],
  [
    '05',
    '100% QC & Dispatch',
    'Every piece is inspected before packing and shipped worldwide — typically around 7 days after sample approval.',
  ],
] as const;

export const processOutcomes = [
  'ITEMIZED IN 1 HR',
  'NO TOOLING UNTIL SIGNED',
  'SAMPLE IN ~7 DAYS',
  'ISO 9001:2015 LINE',
  '50+ COUNTRIES EXPRESS',
];

/**
 * 首页精选案例（对齐 site-copy/home.md 与 3 个真实 /projects/* 案例详情页）
 */
export const projects = [
  {
    slug: 'medal',
    category: 'Medals',
    quantity: '3,000 pcs',
    href: '/projects/medal/',
    tag: 'CORPORATE COMMEMORATIVE MEDAL',
    title: 'Long March Spirit Hike Medal Series',
    detail: '60 × 3.5 mm · 3,000 pcs · Four regional designs delivered across four regions in 20 days.',
    mobileDetail: 'Four regional designs, 3,000 medals delivered in 20 days.',
    image: MEDIA.projects.medalMain,
    result: '60 × 3.5 MM · 3,000 PCS · 4 REGIONS IN 20 DAYS',
    specs: [
      ['MATERIAL & FINISH', 'Silver-plated zinc alloy · raised front relief'],
      ['COLOR & RIBBON', 'Corporate UV print + heat-transferred woven ribbon'],
      ['DELIVERY OUTCOME', '4 coordinated regional editions delivered in 20 days'],
    ] as [string, string][],
  },
  {
    slug: 'challenge-coin',
    category: 'Coins',
    quantity: '500 pcs',
    href: '/projects/challenge-coin/',
    tag: 'CORPORATE COMMEMORATIVE COIN',
    title: 'Oceanic Exploration Commemorative Coin',
    detail: '55 × 3.0 mm · 500 pcs · Custom ship-wheel silhouette in dual-tone antique bronze and silver.',
    mobileDetail: 'Antique bronze and silver, with fine relief detail.',
    image: MEDIA.projects.coinMain,
    result: '55 MM · 500 PCS · DUAL-TONE ANTIQUE BRONZE & SILVER',
    specs: [
      ['SILHOUETTE', 'Non-standard ship-wheel outline + openwork cutouts'],
      ['DUAL PLATING', 'Cleanly separated antique bronze & antique silver'],
      ['FINE RELIEF', 'Restrained polishing keeping radial compass lines crisp'],
    ] as [string, string][],
  },
  {
    slug: 'keychain',
    category: 'Bookmarks',
    quantity: '5,000 pcs',
    href: '/projects/keychain/',
    tag: 'CUSTOM BOOKMARK CASE STUDY',
    title: 'Etched Metal Bookmark Collection',
    detail: '45 × 1.0 mm · 5,000 pcs · Five intricate etched designs with multi-color UV print and hanging charms.',
    mobileDetail: 'Five multi-color etched bookmarks, 5,000 pieces.',
    image: MEDIA.projects.bookmarkMain,
    result: '45 × 1.0 MM · 5,000 PCS · 5 MULTI-COLOR ETCHED DESIGNS',
    specs: [
      ['CONSTRUCTION', '1.0 mm etched metal cells holding dense line art'],
      ['COLOR FIDELITY', 'Multi-color UV print with zero cross-cell bleeding'],
      ['FINISHING', 'Chain & themed hanging charm · individual OPP bag'],
    ] as [string, string][],
  },
];

export const factoryStats = [
  { value: '10+', label: 'YEARS MANUFACTURING' },
  { value: '2,000+ m²', label: 'IN-HOUSE FACTORY FLOOR' },
  { value: '30+', label: 'PRODUCTION TEAM' },
  { value: '50+', label: 'COUNTRIES EXPORTED' },
] as const;

export const workshopImage = homeImg('aboutWorkshop');

/** Same short inquiry from the home page or global quote dialog. No network submission. */
export function prepareInquiry(form: HTMLFormElement, preview: HTMLElement) {
  const data = new FormData(form);
  const body = [
    String(data.get('details')).trim(), '',
    'Product: '+data.get('product'),
    'Quantity: '+(data.get('quantity') || 'To discuss'),
    data.get('name'), data.get('email'),
  ].join('\n');
  const link = preview.querySelector<HTMLAnchorElement>('[data-email]')!;
  const url = 'mailto:'+siteMeta.email+'?subject=Custom%20metalwork&body='+encodeURIComponent(body);
  preview.querySelector('pre')!.textContent = body;
  link.hidden = url.length > 1900;
  link.href = link.hidden ? 'mailto:'+siteMeta.email : url;
  preview.hidden = false;
  preview.focus();
}
