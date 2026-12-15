/**
 * 产品目录与全站 8 大品类元数据
 *
 * FILE: src/data/products.ts
 * ROLE: 驱动 /products/ 目录页、首页产品选择器与页脚产品直链的数据源
 */

import { MEDIA } from './media';

export interface ProductCategory {
  no: string;
  slug: string;
  anchorId: string;
  title: string;
  tier: 'flagship' | 'core';
  kicker: string;
  desc: string;
  mobileDesc: string;
  craftLine: string;
  tags: string[];
  image: string;
  secondaryImages: Array<{ src: string; alt: string }>;
  ctaLabel: string;
}

export const productCatalog: ProductCategory[] = [
  {
    no: '01',
    slug: 'medals',
    anchorId: 'medals',
    title: 'Medals',
    tier: 'flagship',
    kicker: '01 / RECOGNITION & EVENTS',
    desc: 'For race finishers, award ceremonies and long-service recognition — custom shapes, deep 3D relief and sublimated or woven ribbons.',
    mobileDesc: 'For races, awards and service recognition.',
    craftLine: 'CUSTOM SHAPE · 3D RELIEF · WOVEN RIBBON',
    tags: ['Custom Shape', '3D Relief', 'Sublimated Ribbon', 'No MOQ'],
    image: MEDIA.products.medals,
    secondaryImages: [
      { src: MEDIA.products.medalsDetail, alt: 'High-relief commemorative medal detail' },
      { src: MEDIA.products.medalsRibbon, alt: 'Custom medal with woven event ribbon' },
    ],
    ctaLabel: 'View product',
  },
  {
    no: '02',
    slug: 'challenge-coins',
    anchorId: 'coins',
    title: 'Challenge Coins',
    tier: 'flagship',
    kicker: '02 / IDENTITY & HERITAGE',
    desc: 'For units, teams and organizations marking service and milestones — dual-sided 3D relief, diamond-cut edges and dual-tone plating.',
    mobileDesc: 'For teams, units and milestone recognition.',
    craftLine: '3D RELIEF · DIAMOND CUT · DUAL PLATING',
    tags: ['3D Relief', 'Diamond-Cut Edge', 'Dual Plating', 'Serial Numbering'],
    image: MEDIA.products.challengeCoins,
    secondaryImages: [
      { src: MEDIA.products.challengeCoinsDetail, alt: 'Antique relief challenge coin macro' },
      { src: MEDIA.crafts.dieStruck, alt: 'Precision die-struck metal rim detail' },
    ],
    ctaLabel: 'View product',
  },
  {
    no: '03',
    slug: 'enamel-pins',
    anchorId: 'pins',
    title: 'Enamel Pins',
    tier: 'core',
    kicker: '03 / CAMPAIGNS & COLLECTIBLES',
    desc: 'For brand campaigns, employee recognition and collectible series — soft or hard enamel, special effects and retail-ready backing cards.',
    mobileDesc: 'For brands, teams and collectible series.',
    craftLine: 'SOFT & HARD ENAMEL · CUSTOM BACKING',
    tags: ['Soft / Hard Enamel', 'Special Finishes', 'Custom Backing'],
    image: MEDIA.products.enamelPins,
    secondaryImages: [
      { src: MEDIA.products.enamelPinsDetail, alt: 'Hard enamel pin surface closeup' },
      { src: MEDIA.crafts.softEnamel, alt: 'Recessed soft enamel line work' },
    ],
    ctaLabel: 'View more',
  },
  {
    no: '04',
    slug: 'keychains',
    anchorId: 'keychains',
    title: 'Keychains',
    tier: 'core',
    kicker: '04 / EVERYDAY CARRY & RETAIL',
    desc: 'For everyday carry, branded giveaways and retail merchandise — solid die-cast or stamped bodies paired with matched rings, clasps or leather loops.',
    mobileDesc: 'For everyday use, giveaways and retail.',
    craftLine: 'CUSTOM SHAPE · MATCHED HARDWARE',
    tags: ['Custom Shape', 'Split Ring & Clasp', 'Retail Carded'],
    image: MEDIA.products.keychains,
    secondaryImages: [
      { src: MEDIA.products.keychainsDetail, alt: 'Plating-matched keychain clasp and body' },
    ],
    ctaLabel: 'View more',
  },
  {
    no: '05',
    slug: 'cufflinks',
    anchorId: 'cufflinks',
    title: 'Cufflinks & Tie Clips',
    tier: 'core',
    kicker: '05 / EXECUTIVE & FORMALWEAR',
    desc: 'For corporate gifting, formal occasions and executive sets — 16 mm die-struck micro-relief, silk-tuned tie springs and rigid presentation boxes.',
    mobileDesc: 'For corporate gifts and formal occasions.',
    craftLine: '16 MM DIE-STRUCK · PAIR MATCHED · BOXED',
    tags: ['Premium Finish', 'Pair Matched', 'Gift Boxed'],
    image: MEDIA.products.cufflinks,
    secondaryImages: [
      { src: MEDIA.products.cufflinksBox, alt: 'Presentation box for matched cufflink set' },
    ],
    ctaLabel: 'View more',
  },
  {
    no: '06',
    slug: 'bottle-openers',
    anchorId: 'bottle-openers',
    title: 'Bottle Openers',
    tier: 'core',
    kicker: '06 / HOSPITALITY & BARWARE',
    desc: 'For barware gifts, event favors and brewery programs — die-struck 2.0–3.0 mm hooks test-opened on real 26 mm crown caps before packing.',
    mobileDesc: 'For barware gifts, breweries and event favors.',
    craftLine: 'DIE-STRUCK HOOK · CAP TESTED · ENGRAVED',
    tags: ['Bar Blade & Keychain', '26 mm Cap Tested', 'Logo Engraved'],
    image: MEDIA.products.bottleOpeners,
    secondaryImages: [],
    ctaLabel: 'View more',
  },
  {
    no: '07',
    slug: 'fridge-magnets',
    anchorId: 'fridge-magnets',
    title: 'Fridge Magnets',
    tier: 'core',
    kicker: '07 / SOUVENIR & RETAIL RACKS',
    desc: 'For souvenir programs, museum shops and everyday brand visibility — pull-tested 0.5–1.0 mm magnetic backing across PVC, metal base, dome or cast relief.',
    mobileDesc: 'For souvenir racks and everyday brand visibility.',
    craftLine: 'PULL TESTED · METAL / PVC / EPOXY DOME',
    tags: ['Full Color', '0.5–1.0 mm Backing', 'Retail Backing Card'],
    image: MEDIA.products.fridgeMagnets,
    secondaryImages: [],
    ctaLabel: 'View more',
  },
  {
    no: '08',
    slug: 'button-badges',
    anchorId: 'badges',
    title: 'Button Badges',
    tier: 'core',
    kicker: '08 / FAST-TURNAROUND CAMPAIGNS',
    desc: 'For campaigns, concerts and deadline-driven events — 25–58 mm full-color wrapped tinplate shells, up to 16 designs per sheet in 5–7 working days.',
    mobileDesc: 'For campaigns, events and fast-turnaround runs.',
    craftLine: '25–58 MM TINPLATE · NO TOOLING · 5–7 DAYS',
    tags: ['Full Color Print', 'Up to 16 Designs/Sheet', '5–7 Day Turnaround'],
    image: MEDIA.products.buttonBadges,
    secondaryImages: [],
    ctaLabel: 'View more',
  },
];

// Shared silhouettes for navigation and missing photography.
export const marks: Record<string,string> = {
  bookmark: 'M12 4h24v40L24 33 12 44ZM16 11h16M24 15v12m-6-6h12',
  medals: 'M18 23 8 4h10l8 16M27 14l5-10h9L30 24M12 33a12 12 0 1 0 24 0 12 12 0 1 0-24 0M24 26l2 5 5 .5-4 3 1 5-4-3-4 3 1-5-4-3 5-.5Z',
  'challenge-coins': 'M4 24a20 20 0 1 0 40 0 20 20 0 1 0-40 0M8 24a16 16 0 1 0 32 0 16 16 0 1 0-32 0M24 11l3 10 10 3-10 3-3 10-3-10-10-3 10-3Z',
  'enamel-pins': 'M7 24Q15 7 40 6Q41 29 24 37Q14 41 7 24ZM4 43 34 13M20 27 20 18M15 32l12-1M26 21l6-1',
  keychains: 'M7 15a11 11 0 1 0 22 0 11 11 0 1 0-22 0M21 18l8 9M21 30l.5-8 9-1 14 14-10 10Z',
  cufflinks: 'M4 13l13-7 12 7v14l-12 7-13-7ZM9 16l8-5 7 5v8l-7 5-8-5ZM30 18l10 6 2 13-11 7-12-7M28 30l6 5',
  'bottle-openers': 'M6 13a10 10 0 0 1 17-6l7 7-2 8 15 15-6 6-15-15-8 2-8-8ZM10 15l8-7 6 8-8 7ZM34 34l4 4',
  'fridge-magnets': 'M6 40V8h36v32ZM6 33l11-13 9 9 5-5 11 11M28 17a3 3 0 1 0 6 0 3 3 0 0 0-6 0',
  'button-badges': 'M4 24a20 20 0 1 0 40 0 20 20 0 1 0-40 0M9 21Q12 10 24 9M16 27q8 11 16 0M18 20v1m12-1v1',
};
