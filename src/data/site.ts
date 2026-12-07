import { IMG, homeImg } from './media';

export const siteMeta = {
  title: 'SIARETE — Custom Metal Products',
  description:
    'Custom challenge coins, medals and metal badges, made to represent the people, moments and ideas that matter.',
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
