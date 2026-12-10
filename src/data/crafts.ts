/**
 * 定制工艺与配件实验室数据
 *
 * FILE: src/data/crafts.ts
 * ROLE: /products/ 定制矩阵（Techniques / Add-on / Package / Plating & Color）及指南联动数据源
 */

import { MEDIA } from './media';

export interface CraftTechnique {
  no: string;
  name: string;
  badge: string;
  desc: string;
  mobileDesc: string;
  image: string;
  guideHref?: string;
  guideLabel?: string;
}

export const craftTechniques: CraftTechnique[] = [
  {
    no: '01',
    name: 'Soft Enamel',
    badge: 'BOLD ART & TEXTURE',
    desc: 'Bright colors settled between raised metal lines for a dimensional, tactile look. Best for bold line art with strong contrast and texture.',
    mobileDesc: 'Bright color between raised metal lines.',
    image: MEDIA.crafts.softEnamel,
    guideHref: '/resources/metal-craft-guide/soft-vs-hard-enamel/',
    guideLabel: 'Read soft vs. hard enamel guide',
  },
  {
    no: '02',
    name: 'Hard Enamel',
    badge: 'JEWELRY-GRADE FLUSH',
    desc: 'Overfilled, kiln-baked and stone-polished flush with the metal borders for a smooth, glass-like plane. Best for premium pins, cufflinks and collector coins.',
    mobileDesc: 'Smooth, polished surface with flush color.',
    image: MEDIA.crafts.hardEnamel,
    guideHref: '/resources/metal-craft-guide/soft-vs-hard-enamel/',
    guideLabel: 'Read soft vs. hard enamel guide',
  },
  {
    no: '03',
    name: 'Die-Struck & 3D Relief',
    badge: 'SCULPTED METAL DEPTH',
    desc: 'Classic metal finish with multi-level embossed depth and sandblasted/polished contrast — no color fill required to make the emblem read.',
    mobileDesc: 'Embossed metal with depth, no color fill.',
    image: MEDIA.crafts.dieStruck,
    guideHref: '/resources/metal-craft-guide/metal-forming-mold-fees/',
    guideLabel: 'Read forming & mold fees guide',
  },
  {
    no: '04',
    name: 'Offset Printing',
    badge: 'GRADIENTS & PHOTOGRAPHY',
    desc: 'Unlimited CMYK + Pantone colors and photographic detail without internal metal borders, sealed beneath lamination or a clear protective dome.',
    mobileDesc: 'Unlimited colors, no metal borders.',
    image: MEDIA.crafts.offsetPrinting,
    guideHref: '/resources/metal-craft-guide/color-matching-artwork/',
    guideLabel: 'Read color & artwork guide',
  },
  {
    no: '05',
    name: 'UV Direct Printing',
    badge: 'FINE MULTI-COLOR DETAIL',
    desc: 'High-precision cured UV ink printed directly onto etched or plated metal surfaces, ideal for complex illustrations and fine lettering.',
    mobileDesc: 'Full-color print directly over metal.',
    image: MEDIA.crafts.uvPrinting,
    guideHref: '/resources/metal-craft-guide/color-matching-artwork/',
    guideLabel: 'Read color & artwork guide',
  },
];

export interface CraftAddon {
  no: string;
  name: string;
  tag: string;
  desc: string;
  mobileDesc: string;
  image: string;
}

export const craftAddons: CraftAddon[] = [
  {
    no: '01',
    name: 'Glitter Enamel',
    tag: 'SHIMMER FILL',
    desc: 'Sparkling metallic flakes mixed into the enamel fill for an eye-catching limited-edition shimmer across larger color fields.',
    mobileDesc: 'Metal flakes mixed into enamel for a shimmer.',
    image: MEDIA.crafts.hardEnamel,
  },
  {
    no: '02',
    name: 'Glow-in-the-Dark',
    tag: 'LUMINOUS PIGMENT',
    desc: 'Phosphorescent pigments that charge in daylight and glow vibrantly in low-light rooms and night events.',
    mobileDesc: 'Pigment that absorbs light and glows in the dark.',
    image: MEDIA.crafts.softEnamel,
  },
  {
    no: '03',
    name: 'Rhinestone Inlay',
    tag: 'FACETED CRYSTAL',
    desc: 'Faceted glass or crystal stones set into recessed metal seats for anniversary emblems and championship pieces.',
    mobileDesc: 'Faceted crystals set into the metal surface.',
    image: MEDIA.crafts.clutchLocking,
  },
  {
    no: '04',
    name: 'Epoxy Doming',
    tag: 'CLEAR RESIN PROTECTION',
    desc: 'Clear protective resin coating that adds optical depth, gloss and wipe-clean scratch resistance over printed faces.',
    mobileDesc: 'Clear resin dome for depth and scratch resistance.',
    image: MEDIA.crafts.uvPrinting,
  },
  {
    no: '05',
    name: 'Interactive Mechanisms',
    tag: 'SPINNERS · SLIDERS · HINGES',
    desc: 'Moving secondary components — rotating spinners, sliding tracks or hinged doors — engineered with balanced clearance.',
    mobileDesc: 'Spinners, sliders or hinges that actually move.',
    image: MEDIA.crafts.splitRing,
  },
];

export const packageGroups = [
  {
    group: '01 / PACKAGING & PROTECTION',
    summary: 'Working transit and retail-ready protection matched to bulk distribution and shop fixtures.',
    image: MEDIA.crafts.pkgBackCard,
    items: [
      { name: 'Individual OPP Bag', note: 'Standard heat-sealed clear poly bag included for clean unit separation.' },
      { name: 'Acrylic Coin Capsule', note: 'Scratch-resistant snap capsule sized to the exact coin diameter.' },
      { name: 'Printed Backing Card', note: '350–400 gsm custom brand card with Euro-slot hang hole and barcode space.' },
      { name: 'Display Frame', note: 'Floating membrane or wooden frame for ceremonial desk display.' },
    ],
  },
  {
    group: '02 / CEREMONY & PRESENTATION BOXES',
    summary: 'Die-cut foam and velvet interiors cut to the actual piece outline for awards and executive handovers.',
    image: MEDIA.crafts.pkgVelvetBox,
    items: [
      { name: 'Velvet Presentation Box', note: 'Hinged clamshell case with custom recessed EVA velvet insert.' },
      { name: 'Rigid Paper Gift Box', note: 'Two-piece or magnetic-lid rigid box with foil-stamped sleeve.' },
      { name: 'Solid Wooden Box', note: 'Lacquered or natural timber presentation case built to outlast the occasion.' },
    ],
  },
] as const;

export const platingSwatches = [
  {
    code: 'PLT-AU01 / SHINY & SATIN GOLD',
    name: '01 / Gold & Satin Matte Gold',
    desc: 'Bright mirror gold for formal awards, or micro-blasted satin gold that diffuses glare on architectural relief.',
    filter: 'sepia(0.72) brightness(1.08) contrast(1.06)',
    tone: 'gold',
  },
  {
    code: 'PLT-AG02 / BRIGHT & ANTIQUE SILVER',
    name: '02 / Silver, Nickel & Rhodium',
    desc: 'Crisp surgical-grade nickel, bright silver or rhodium, plus oxidized antique silver for high-detail line contrast.',
    filter: 'grayscale(1) brightness(1.12) contrast(1.08)',
    tone: 'silver',
  },
  {
    code: 'PLT-AB03 / ANTIQUE BRONZE & COPPER',
    name: '03 / Antique Bronze & Copper',
    desc: 'Hand-relieved dark recesses paired with brushed bronze highlights — the benchmark finish for deep 3D coins and medals.',
    filter: 'sepia(0.85) brightness(0.82) contrast(1.22)',
    tone: 'bronze',
  },
  {
    code: 'PLT-BN04 / BLACK NICKEL & DUAL-TONE',
    name: '04 / Black Nickel & Dual-Tone',
    desc: 'Deep gunmetal mirror finish that makes enamel pop, or masked dual-tone plating combining gold and silver on one piece.',
    filter: 'contrast(1.18) brightness(0.78) saturate(0.7)',
    tone: 'black',
  },
] as const;
