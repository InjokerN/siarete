/**
 * 产品目录与全站 8 大品类元数据
 *
 * FILE: src/data/products.ts
 * ROLE: 驱动 /products/ 目录页、首页 8 品类矩阵与页脚产品直链的数据源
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
