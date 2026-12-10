/**
 * 素材路径清单 — 全站唯一来源
 * ------------------------------------------------------------------
 * 所有图片 / 视频的引用路径都在这里按业务域集中定义一次，页面与组件只消费语义 key。
 * 现阶段临时复用已验证可用的网络预览图；后续替换本地实拍图时，
 * 只需按业务域（products / projects / crafts / heroes / about / news / guides）
 * 将 URL 替换为本地路径或 src/assets 导入即可，无需在 29 个页面中逐一搜寻外链。
 */

const base = import.meta.env.BASE_URL.replace(/\/$/, '');

type AssetStatus = 'ready' | 'pending';

type ImageAsset = {
  path: string;
  file: string;
  usage: string;
  status: AssetStatus;
};

type VideoAsset = {
  path: string;
  file: string;
  usage: string;
  status: AssetStatus;
};

/** 本地预留路径常量 */
export const IMG = {
  heroCoins: `${base}/images/hero-coins.jpg`,
  heroMedals: `${base}/images/hero-medals.jpg`,
  heroBadges: `${base}/images/hero-badges.jpg`,
  heroPoster: `${base}/images/hero-poster.jpg`,
  productChallengeCoins: `${base}/images/product-challenge-coins.jpg`,
  productMedals: `${base}/images/product-medals.jpg`,
  productBadges: `${base}/images/product-badges.jpg`,
  productPins: `${base}/images/product-pins.jpg`,
  workCoin: `${base}/images/work-coin.jpg`,
  workMedal: `${base}/images/work-medal.jpg`,
  workBadge: `${base}/images/work-badge.jpg`,
  aboutWorkshop: `${base}/images/about-workshop.jpg`,
  processManufacturing: `${base}/images/process-manufacturing.jpg`,
  statementCoins: `${base}/images/statement-coins.jpg`,
} as const;

export const VIDEO = {
  heroWebm: `${base}/videos/metal-craft-hero.webm`,
  heroMp4: `${base}/videos/metal-craft-hero.mp4`,
  heroPoster: IMG.heroPoster,
} as const;

export const USE_PREVIEW = true;

export const PREVIEW_IMG = {
  productChallengeCoins: 'https://images.pexels.com/photos/34901880/pexels-photo-34901880.jpeg?auto=compress&cs=tinysrgb&w=1000',
  productMedals: 'https://images.pexels.com/photos/7267538/pexels-photo-7267538.jpeg?auto=compress&cs=tinysrgb&w=1000',
  productBadges: 'https://images.pexels.com/photos/8442358/pexels-photo-8442358.jpeg?auto=compress&cs=tinysrgb&w=1000',
  productPins: 'https://images.pexels.com/photos/7267546/pexels-photo-7267546.jpeg?auto=compress&cs=tinysrgb&w=1000',
  workCoin: 'https://images.pexels.com/photos/6120394/pexels-photo-6120394.jpeg?auto=compress&cs=tinysrgb&w=1000',
  workMedal: 'https://images.pexels.com/photos/8369783/pexels-photo-8369783.jpeg?auto=compress&cs=tinysrgb&w=1000',
  workBadge: 'https://images.pexels.com/photos/38598954/pexels-photo-38598954.jpeg?auto=compress&cs=tinysrgb&w=1000',
  aboutWorkshop: 'https://images.pexels.com/photos/5846139/pexels-photo-5846139.jpeg?auto=compress&cs=tinysrgb&w=1400',
  processManufacturing: 'https://images.pexels.com/photos/16630111/pexels-photo-16630111.jpeg?auto=compress&cs=tinysrgb&w=1400',
} as const;

export function homeImg(key: keyof typeof PREVIEW_IMG): string {
  return USE_PREVIEW ? PREVIEW_IMG[key] : IMG[key];
}

/**
 * 全站按业务域组织的预览素材映射（参考 CraftsWeb 的分区结构）。
 * 后续替换实拍图时按此处字段对号入座即可。
 */
export const MEDIA = {
  heroes: {
    products: 'https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=2000&q=85',
    about: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=2000&q=85',
    contact: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=2000&q=85',
    news: 'https://images.unsplash.com/photo-1455390582262-044cdeb277a2?auto=format&fit=crop&w=2000&q=85',
    resources: 'https://images.unsplash.com/photo-1456324504439-367cee3b3c32?auto=format&fit=crop&w=2000&q=85',
  },
  products: {
    medals: 'https://images.pexels.com/photos/7267538/pexels-photo-7267538.jpeg?auto=compress&cs=tinysrgb&w=1000',
    medalsDetail: 'https://images.unsplash.com/photo-1577083552431-6e5fd01aa342?auto=format&fit=crop&w=1200&q=85',
    medalsRibbon: 'https://images.unsplash.com/photo-1567427017947-545c5f8d16ad?auto=format&fit=crop&w=1100&q=85',
    challengeCoins: 'https://images.pexels.com/photos/34901880/pexels-photo-34901880.jpeg?auto=compress&cs=tinysrgb&w=1000',
    challengeCoinsDetail: 'https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=1200&q=85',
    enamelPins: 'https://images.pexels.com/photos/7267546/pexels-photo-7267546.jpeg?auto=compress&cs=tinysrgb&w=1000',
    enamelPinsDetail: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=1200&q=85',
    keychains: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=1100&q=85',
    keychainsDetail: 'https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=1100&q=85',
    fridgeMagnets: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1100&q=85',
    bottleOpeners: 'https://images.unsplash.com/photo-1602173574767-37ac01994b2a?auto=format&fit=crop&w=1100&q=85',
    buttonBadges: 'https://images.pexels.com/photos/8442358/pexels-photo-8442358.jpeg?auto=compress&cs=tinysrgb&w=1000',
    cufflinks: 'https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=1100&q=85',
    cufflinksBox: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=1000&q=85',
  },
  projects: {
    medalMain: 'https://images.pexels.com/photos/8369783/pexels-photo-8369783.jpeg?auto=compress&cs=tinysrgb&w=1200',
    medalVariantA: 'https://images.unsplash.com/photo-1577083552431-6e5fd01aa342?auto=format&fit=crop&w=1100&q=85',
    medalVariantB: 'https://images.unsplash.com/photo-1567427017947-545c5f8d16ad?auto=format&fit=crop&w=1100&q=85',
    coinMain: 'https://images.pexels.com/photos/6120394/pexels-photo-6120394.jpeg?auto=compress&cs=tinysrgb&w=1200',
    coinFront: 'https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=1100&q=85',
    coinBack: 'https://images.unsplash.com/photo-1624365169364-0640dd10e180?auto=format&fit=crop&w=1100&q=85',
    bookmarkMain: 'https://images.pexels.com/photos/38598954/pexels-photo-38598954.jpeg?auto=compress&cs=tinysrgb&w=1200',
    bookmarkSetA: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=1000&q=85',
    bookmarkSetB: 'https://images.unsplash.com/photo-1589128777073-263566ae5e4d?auto=format&fit=crop&w=1000&q=85',
  },
  crafts: {
    hardEnamel: 'https://images.unsplash.com/photo-1589128777073-263566ae5e4d?auto=format&fit=crop&w=1100&q=85',
    softEnamel: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=1100&q=85',
    dieStruck: 'https://images.unsplash.com/photo-1624365169364-0640dd10e180?auto=format&fit=crop&w=1100&q=85',
    uvPrinting: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1100&q=85',
    offsetPrinting: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=1100&q=85',
    clutchLocking: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=900&q=85',
    magnetBack: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=900&q=85',
    splitRing: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=85',
    wovenRibbon: 'https://images.unsplash.com/photo-1567427017947-545c5f8d16ad?auto=format&fit=crop&w=900&q=85',
    pkgBackCard: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=900&q=85',
    pkgVelvetBox: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=900&q=85',
    pkgCapsule: 'https://images.unsplash.com/photo-1610375461246-83df859d849d?auto=format&fit=crop&w=900&q=85',
    platingMacro: 'https://images.unsplash.com/photo-1624365169364-0640dd10e180?auto=format&fit=crop&w=1200&q=85',
  },
  about: {
    workshop: 'https://images.pexels.com/photos/5846139/pexels-photo-5846139.jpeg?auto=compress&cs=tinysrgb&w=1400',
    artisanBench: 'https://images.unsplash.com/photo-1531058020387-3be344556be6?auto=format&fit=crop&w=1800&q=85',
    productionFloor: 'https://images.pexels.com/photos/16630111/pexels-photo-16630111.jpeg?auto=compress&cs=tinysrgb&w=1400',
  },
  news: {
    dota2Ti: 'https://images.unsplash.com/photo-1531058020387-3be344556be6?auto=format&fit=crop&w=1500&q=85',
    summer2026: 'https://images.pexels.com/photos/7267546/pexels-photo-7267546.jpeg?auto=compress&cs=tinysrgb&w=1200',
    cantonFair: 'https://images.pexels.com/photos/5846139/pexels-photo-5846139.jpeg?auto=compress&cs=tinysrgb&w=1400',
  },
} as const;

export const heroAssets = [
  { importPath: 'src/assets/Home/pexels-photo-7708806.avif', usage: '首屏轮播 01 · 视频屏底衬图', status: 'ready' },
  { importPath: 'src/assets/Home/home-hero-1.jpg', usage: '首屏轮播 02 · 图片屏', status: 'ready' },
  { importPath: 'src/assets/Home/home-hero-2.jpg', usage: '首屏轮播 03 · 图片屏', status: 'ready' },
] as const;

export const assetManifest: readonly (ImageAsset | VideoAsset)[] = [
  { path: IMG.heroCoins, file: 'src/assets/Home/pexels-photo-7708806.avif', usage: '首屏轮播 01 底衬图', status: 'ready' },
  { path: IMG.productChallengeCoins, file: 'public/images/product-challenge-coins.jpg', usage: '产品卡 · 挑战币', status: 'pending' },
  { path: IMG.productMedals, file: 'public/images/product-medals.jpg', usage: '产品卡 · 纪念奖牌', status: 'pending' },
  { path: IMG.productBadges, file: 'public/images/product-badges.jpg', usage: '产品卡 · 纽扣徽章', status: 'pending' },
  { path: IMG.productPins, file: 'public/images/product-pins.jpg', usage: '产品卡 · 珐琅徽章', status: 'pending' },
  { path: IMG.workCoin, file: 'public/images/work-coin.jpg', usage: '案例 · 海洋探索纪念币', status: 'pending' },
  { path: IMG.workMedal, file: 'public/images/work-medal.jpg', usage: '案例 · 长征徒步纪念奖牌', status: 'pending' },
  { path: IMG.workBadge, file: 'public/images/work-badge.jpg', usage: '案例 · 蚀刻金属书签', status: 'pending' },
  { path: IMG.aboutWorkshop, file: 'public/images/about-workshop.jpg', usage: '关于我们 · 车间/工艺图', status: 'pending' },
  { path: IMG.processManufacturing, file: 'public/images/process-manufacturing.jpg', usage: '工艺流程区配图', status: 'pending' },
  { path: VIDEO.heroMp4, file: 'public/videos/metal-craft-hero.mp4', usage: '首屏背景视频 · MP4', status: 'ready' },
  { path: VIDEO.heroWebm, file: 'public/videos/metal-craft-hero.webm', usage: '首屏背景视频 · VP9 WebM', status: 'ready' },
];
