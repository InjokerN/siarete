/**
 * 资源中心下载清单与制造工艺指南目录索引
 *
 * FILE: src/data/resources.ts
 * ROLE: /resources/ 页面、/resources/metal-craft-guide/ 总览页及 6 篇深度指南上下篇导航的数据源
 */

export interface DownloadResource {
  id: string;
  code: string;
  typeLabel: string;
  category: 'catalog' | 'technical';
  title: string;
  desc: string;
  format: string;
  featured?: boolean;
  /** 询盘索取预填主题（在本地 PDF 文件投放前，点击直接唤起带主题的索取通道，杜绝 404 死链） */
  requestTopic: string;
}

export const downloadResources: DownloadResource[] = [
  {
    id: 'full-catalog',
    code: 'DOC. 01',
    typeLabel: 'DOWNLOADABLE GUIDE',
    category: 'catalog',
    title: 'Full Product Catalog',
    desc: 'Complete overview of all eight custom metal craft categories — dimensions, base metals, platings, attachments and packaging tiers.',
    format: 'PDF · FULL RANGE',
    featured: true,
    requestTopic: 'Request: Full Product Catalog PDF',
  },
  {
    id: 'medals-coins-brochure',
    code: 'DOC. 02',
    typeLabel: 'PRODUCT BROCHURE',
    category: 'catalog',
    title: 'Medals & Coins Brochure',
    desc: 'Detailed specification and finish options for custom race medals, award programs and dual-sided challenge coins.',
    format: 'PDF · MEDALS & COINS',
    requestTopic: 'Request: Medals & Coins Brochure PDF',
  },
  {
    id: 'customization-guide',
    code: 'DOC. 03',
    typeLabel: 'TECHNICAL SPEC SHEET',
    category: 'technical',
    title: 'Customization & Artwork Guide',
    desc: 'How to prepare vector files, line weights, bleed margins, Pantone callouts and choose the right forming craft.',
    format: 'PDF · ARTWORK PREP',
    requestTopic: 'Request: Customization & Artwork Guide PDF',
  },
];

export interface CraftGuideItem {
  no: string;
  slug: string;
  href: string;
  stepTag: string;
  domainTag: string;
  filterGroup: 'selection' | 'cost-quality' | 'durability';
  filterLabel: string;
  title: string;
  navTitle: string;
  subtitle: string;
  desc: string;
  mobileDesc: string;
  overviewBullets: [string, string, string];
  date: string;
}

export const guideOverviewMeta = {
  href: '/resources/metal-craft-guide/',
  kicker: 'START HERE · COMPLETE OVERVIEW',
  title: 'Metal Crafts & Gifts Manufacturing Guide',
  subtitle: 'FAQ & Selection Standards',
  desc: 'Soft vs. hard enamel, mold costs, color management, plating wear, attachment standards and AQL inspection — the full manufacturing map in one read.',
  mobileDesc: 'Enamel, mold costs, color, plating wear and attachments — in one read.',
  date: '2026-09-10',
};

export const craftGuides: CraftGuideItem[] = [
  {
    no: '01',
    slug: 'soft-vs-hard-enamel',
    href: '/resources/metal-craft-guide/soft-vs-hard-enamel/',
    stepTag: 'Step: Coloring',
    domainTag: '01 · SURFACE & FINISH',
    filterGroup: 'selection',
    filterLabel: 'Craft selection',
    title: 'Soft Enamel vs. Hard Enamel',
    navTitle: 'Soft vs. Hard Enamel',
    subtitle: 'Surface, durability, and where the cost difference comes from',
    desc: 'Surface character, artwork line-width limits, wear behavior and the 15–35% labor gap — how to choose between the two and verify it on a sample.',
    mobileDesc: 'Surface, durability and cost — how to choose.',
    overviewBullets: [
      'Process, cross-section geometry, and visual difference',
      'Minimum line-width limits and real wear behavior',
      'Selection by product tier, budget, and 5-step sample verification',
    ],
    date: '2026-10-21',
  },
  {
    no: '02',
    slug: 'metal-forming-mold-fees',
    href: '/resources/metal-craft-guide/metal-forming-mold-fees/',
    stepTag: 'Step: Tooling & Forming',
    domainTag: '02 · TOOLING & PRODUCTION',
    filterGroup: 'cost-quality',
    filterLabel: 'Cost & quality',
    title: 'Metal Forming & Mold Fees',
    navTitle: 'Metal Forming & Mold Fees',
    subtitle: 'Stamping, die-casting, and what tooling actually costs',
    desc: 'Why custom hardened-steel tooling is priced once rather than per unit, when to stamp vs. die-cast, and how molds are stored free for 3–5 years.',
    mobileDesc: 'Why tooling is charged separately, and how molds are stored.',
    overviewBullets: [
      'Stamping vs. die-casting: metal flow and drawing fit',
      'Relief depth, cutouts, and edge geometry limits',
      'Mold fee breakdown, 3–5 year free storage, and ownership',
    ],
    date: '2026-10-21',
  },
  {
    no: '03',
    slug: 'color-matching-artwork',
    href: '/resources/metal-craft-guide/color-matching-artwork/',
    stepTag: 'Step: Artwork',
    domainTag: '03 · DESIGN & COLOR',
    filterGroup: 'cost-quality',
    filterLabel: 'Cost & quality',
    title: 'Color Matching & Artwork Standards',
    navTitle: 'Color Matching & Artwork',
    subtitle: 'Pantone codes, the proof you sign, and what ΔE can and cannot tell you',
    desc: 'How color moves from emissive screen to Pantone Solid Coated chip to reflective metal — vector file rules, D65 booth checks, and repeatable batch formulas.',
    mobileDesc: 'How color is specified, matched and checked across batches.',
    overviewBullets: [
      'Vector artwork preparation, minimum strokes, and text legibility',
      'Pantone Solid Coated vs. screen RGB/HEX substrate shift',
      'D65 light booth approval and ΔE batch tolerance checks',
    ],
    date: '2026-10-21',
  },
  {
    no: '04',
    slug: 'plating-durability',
    href: '/resources/metal-craft-guide/plating-durability/',
    stepTag: 'Step: Plating',
    domainTag: '04 · SURFACE TREATMENT',
    filterGroup: 'durability',
    filterLabel: 'Function & durability',
    title: 'Plating Durability & Surface Finishes',
    navTitle: 'Plating & Durability',
    subtitle: 'How a finish wears, where it fails first, and what actually slows it down',
    desc: 'Micron-level plating stacks (nickel barrier + decorative layer), bright vs. antique vs. satin finishes, four wear mechanisms, and routine care.',
    mobileDesc: 'Finish types, wear mechanisms, and how to slow plating thinning.',
    overviewBullets: [
      'Bright, satin, antique, and dual-tone finish behavior',
      'Micron coating thickness and high-point abrasion mechanics',
      'Protective clear coats, salt-spray testing, and care rules',
    ],
    date: '2026-10-21',
  },
  {
    no: '05',
    slug: 'attachments-packaging',
    href: '/resources/metal-craft-guide/attachments-packaging/',
    stepTag: 'Step: Attachment & Packaging',
    domainTag: '05 · FIXATION & DELIVERY',
    filterGroup: 'durability',
    filterLabel: 'Function & durability',
    title: 'Pin Attachments & Packaging',
    navTitle: 'Attachments & Packaging',
    subtitle: 'Clutches, magnets, rings, boxes — matched to fabric, use and handover',
    desc: 'Butterfly, rubber, flat locking clutches and N52 magnets matched to garment fabric, plus pull/torque post fixation and working vs. presentation packaging.',
    mobileDesc: 'Clutches, magnets, hardware and packaging matched to real use.',
    overviewBullets: [
      'Butterfly, rubber, flat locking clutches, and no-hole magnets',
      'Brazed vs. cast pin stems, split rings, and cufflink toggles',
      'OPP bags, retail backing cards, and rigid ceremony boxes',
    ],
    date: '2026-10-21',
  },
  {
    no: '06',
    slug: 'quality-control-tolerances',
    href: '/resources/metal-craft-guide/quality-control-tolerances/',
    stepTag: 'Step: QC',
    domainTag: '06 · QUALITY & RELIABILITY',
    filterGroup: 'cost-quality',
    filterLabel: 'Cost & quality',
    title: 'Quality Control & Tolerances',
    navTitle: 'Quality Control & Tolerances',
    subtitle: 'AQL, inspection points, and the difference between conforming and consistent',
    desc: 'Dimensional tolerances, Critical/Major/Minor defect weights, ISO 2859-1 AQL sampling gates, four in-line inspection checkpoints, and batch rework rules.',
    mobileDesc: 'Tolerances, AQL defect classes, and four inspection gates.',
    overviewBullets: [
      'Dimensional tolerances and surface inspection distance rules',
      'Critical, Major, and Minor defect classification & AQL tables',
      'Four inspection gates from first-shot blank to sealed golden sample',
    ],
    date: '2026-10-21',
  },
];

export function getGuideNeighbors(slug: string): {
  current: CraftGuideItem;
  prev?: CraftGuideItem;
  next?: CraftGuideItem;
} {
  const index = craftGuides.findIndex((g) => g.slug === slug);
  const current = craftGuides[index] ?? craftGuides[0];
  const prev = index > 0 ? craftGuides[index - 1] : undefined;
  const next = index >= 0 && index < craftGuides.length - 1 ? craftGuides[index + 1] : undefined;
  return { current, prev, next };
}
