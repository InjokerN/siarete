import { IMG, homeImg } from './media';

export const siteMeta = {
  title: 'SIARETE — Custom Metal Products',
  description:
    'Custom challenge coins, medals and metal badges, made to represent the people, moments and ideas that matter.',
  /**
   * 右下角浮动按钮的联系方式。
   * whatsapp 只填「国际区号 + 号码」的数字，不要 +、空格或短横线，例如 8613800000000。
   * 下面这个是占位号，上线前必须换成真实号码，否则 wa.me 会提示号码无效。
   */
  whatsapp: '8613800000000',
  whatsappText: 'Hi, I found you online and would like to discuss a custom metal project.',
};

/**
 * 首屏轮播内容。
 * titleTop / titleBottom 为两行大标题，第二行以金色强调；
 * eyebrow 为保留的小标签（CUSTOM METAL MANUFACTURING 这类）。
 * image 为默认占位路径，实际首屏由 index.astro 用优化后的素材覆盖。
 */
export const slides = [
  {
    eyebrow: 'CUSTOM METAL MANUFACTURING',
    titleTop: 'YOUR DESIGN.',
    titleBottom: 'OUR CRAFT.',
    image: homeImg('heroCoins'),
  },
  {
    eyebrow: 'DETAIL IN EVERY DIMENSION',
    titleTop: 'MADE TO',
    titleBottom: 'MAKE A MARK.',
    image: IMG.heroMedals,
  },
  {
    eyebrow: 'YOUR IDEA. OUR EXPERTISE.',
    titleTop: 'CREATE',
    titleBottom: 'SOMETHING lasting.',
    image: IMG.heroBadges,
  },
];

export const products = [
  {
    no: '01',
    name: 'Challenge Coins',
    detail: 'Double-sided · Antique · 3D relief',
    image: homeImg('productChallengeCoins'),
    desc: 'Custom coins designed for recognition, identity and collecting.',
    spec: 'MOQ [XXX] pcs · From $[XX] · [XX] days',
  },
  {
    no: '02',
    name: 'Custom Medals',
    detail: 'Awards · Commemorative · Ribbons',
    image: homeImg('productMedals'),
    desc: 'Distinctive awards for milestones, achievements and events.',
    spec: 'MOQ [XXX] pcs · From $[XX] · [XX] days',
  },
  {
    no: '03',
    name: 'Metal Badges',
    detail: 'Die struck · Printed · Enamel',
    image: homeImg('productBadges'),
    desc: "Metal badges that carry your organization's identity.",
    spec: 'MOQ [XXX] pcs · From $[XX] · [XX] days',
  },
  {
    no: '04',
    name: 'Enamel Pins',
    detail: 'Soft enamel · Hard enamel',
    image: homeImg('productPins'),
    desc: 'Detailed pin designs with carefully finished color and metal.',
    spec: 'MOQ [XXX] pcs · From $[XX] · [XX] days',
  },
];

/**
 * 首页产品区主推位的参数矩阵。
 * 与 PRODUCT 卡片不同，这里用 key-value 行而不是点分隔文案——
 * 参数纵向对齐后可以被扫读，也便于后续替换成真实数据。
 */
export const flagshipSpecs = [
  ['TYPE', 'Double-sided challenge coin'],
  ['FINISH', 'Antique · Polished · Matte'],
  ['RELIEF', '2D / 3D die-struck'],
  ['SIZE', '20–70 mm, custom'],
  ['SAMPLE', 'Confirm with our team'],
];

/**
 * 首页评价控制台的占位证言。
 * 客户名、国家、订单量与引语全部为示意数据，签约客户确认后逐条替换。
 */
export const testimonials = [
  {
    org: 'Nordik Outdoor Guild',
    meta: 'SWEDEN · 12,000 HARD ENAMEL PINS',
    badge: 'VERIFIED BULK PRODUCTION',
    quote: '“Our previous supplier struggled with color bleeding on intricate 38mm hard enamel pins. Their tooling held 0.25mm metal borders cleanly across all 12,000 units with zero plating defects.”',
    name: 'Marcus Vance',
    role: 'Head of Merchandising — Nordik Outdoor Guild',
    spec: 'SPEC: HARD ENAMEL PINS\nFINISH: BLACK NICKEL',
  },
  {
    org: 'Baltic Trail Series',
    meta: 'ESTONIA · 25,000 MARATHON MEDALS',
    badge: 'VERIFIED EVENT COMMISSION',
    quote: '“Delivering 25,000 heavy-gauge 85mm finisher medals ahead of a European marathon leaves zero margin for delay. Samples arrived in 8 days, and mass production cleared customs a full week early.”',
    name: 'Elena Rostova',
    role: 'Race Operations Director — Baltic Trail Series',
    spec: 'SPEC: 3D ZINC ALLOY MEDALS\nFINISH: ANTIQUE BRONZE',
  },
  {
    org: 'Apex Maritime Heritage',
    meta: 'UNITED KINGDOM · 4,500 CHALLENGE COINS',
    badge: 'VERIFIED INSTITUTIONAL MINTING',
    quote: '“The diamond-cut reeded edge and sequential laser numbering on our 50mm brass challenge coins matched mint-level standards. Every coin passed our internal inspection.”',
    name: 'Cmdr. David Mercer (Ret.)',
    role: 'Logistics Coordinator — Apex Maritime Heritage',
    spec: 'SPEC: SOLID BRASS COINS\nFINISH: DUAL PLATING',
  },
  {
    org: 'Atelier Moderne Paris',
    meta: 'FRANCE · 18,000 SOFT PVC KEYCHAINS',
    badge: 'VERIFIED RETAIL PACKAGING',
    quote: '“We needed multi-layered 3D soft PVC keychains that passed strict EU EN71 tests for museum retail. Their Pantone colour matching was accurate from the first pre-production sample.”',
    name: 'Claire Beaumont',
    role: 'Senior Buyer — Atelier Moderne Paris',
    spec: 'SPEC: 3D SOFT PVC KEYCHAINS\nCOMPLIANCE: EN71 / REACH',
  },
];

export const steps = [
  ['01', 'Share your idea', 'Send artwork, reference images or a simple description of what you have in mind.'],
  ['02', 'Design & quotation', 'We review your requirements and confirm specifications, options and pricing.'],
  ['03', 'Approve the proof', 'Review the digital artwork and approve the details before production.'],
  ['04', 'Production', 'Your order moves through manufacturing, finishing and quality checks.'],
  ['05', 'Inspection & delivery', 'We complete final checks, pack your products and arrange delivery.'],
] as const;

export const projects = [
  {
    tag: 'CHALLENGE COIN',
    title: 'A mark of shared achievement',
    detail: 'Antique finish · Double-sided relief',
    image: homeImg('workCoin'),
    result: '[CLIENT TYPE] · [XXX] pcs · [FINISH]',
  },
  {
    tag: 'COMMEMORATIVE MEDAL',
    title: 'Made for the moment',
    detail: 'Custom shape · Ribbon attachment',
    image: homeImg('workMedal'),
    result: '[CLIENT TYPE] · [XXX] pcs · [FINISH]',
  },
  {
    tag: 'ENAMEL BADGE',
    title: 'Small details. Strong identity.',
    detail: 'Soft enamel · Polished metal',
    image: homeImg('workBadge'),
    result: '[CLIENT TYPE] · [XXX] pcs · [FINISH]',
  },
];

/** 商业决策位占位：数字与事实均为待替换占位，勿视为真实信息。 */
export const trustSignals = [
  { value: '[XX]+', label: 'YEARS IN METALWORK' },
  { value: '[X,XXX]+', label: 'PROJECTS DELIVERED' },
  { value: '[XX]+', label: 'COUNTRIES SERVED' },
  { value: '[XX]', label: 'DESIGN & PRODUCTION STAFF' },
];

export const processOutcomes = [
  '[ARTWORK PACK] · [X] WORKING DAYS',
  '[ITEMIZED QUOTE] · [X] WORKING DAYS',
  '[DIGITAL PROOF] · [X] REVISIONS',
  '[PRODUCTION UPDATE] · [XX] DAYS',
  '[QC REPORT] · [XX] DAYS',
];

export const faqs = [
  {
    q: 'What is the minimum order quantity?',
    a: '[PLACEHOLDER — state the MOQ by product type and whether samples are available.]',
  },
  {
    q: 'How is the price calculated?',
    a: '[PLACEHOLDER — explain the factors: size, material, finish, quantity and tooling.]',
  },
  {
    q: 'How long does production take?',
    a: '[PLACEHOLDER — state proofing time, production time and shipping time.]',
  },
  {
    q: 'Can you work from my own artwork?',
    a: '[PLACEHOLDER — state accepted file formats and whether design support is included.]',
  },
  {
    q: 'How do you handle shipping and duties?',
    a: '[PLACEHOLDER — state shipping terms, destinations and who covers duties.]',
  },
];
