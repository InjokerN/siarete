/**
 * 素材路径清单 — 全站唯一来源
 * ------------------------------------------------------------------
 * 所有图片 / 视频的引用路径都在这里定义一次，组件与样式通过路径引用。
 * 新增素材时：把文件按 `file` 列的名字放进 public 对应目录，再把
 * `status` 改为 'ready' 即可，无需改动组件代码。
 *
 * status: 'ready'   = public 下已有文件
 *         'pending' = 路径已就绪，等待投放素材（当前均为占位路径，
 *                     文件缺失时浏览器会显示空白/背景色，不影响布局）
 */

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

/** 组件直接引用的路径常量 */
export const IMG = {
  heroCoins: import.meta.env.BASE_URL + '/images/hero-coins.jpg',
  heroMedals: import.meta.env.BASE_URL + '/images/hero-medals.jpg',
  heroBadges: import.meta.env.BASE_URL + '/images/hero-badges.jpg',
  heroPoster: import.meta.env.BASE_URL + '/images/hero-poster.jpg',
  productChallengeCoins: import.meta.env.BASE_URL + '/images/product-challenge-coins.jpg',
  productMedals: import.meta.env.BASE_URL + '/images/product-medals.jpg',
  productBadges: import.meta.env.BASE_URL + '/images/product-badges.jpg',
  productPins: import.meta.env.BASE_URL + '/images/product-pins.jpg',
  workCoin: import.meta.env.BASE_URL + '/images/work-coin.jpg',
  workMedal: import.meta.env.BASE_URL + '/images/work-medal.jpg',
  workBadge: import.meta.env.BASE_URL + '/images/work-badge.jpg',
  aboutWorkshop: import.meta.env.BASE_URL + '/images/about-workshop.jpg',
  processManufacturing: import.meta.env.BASE_URL + '/images/process-manufacturing.jpg',
  statementCoins: import.meta.env.BASE_URL + '/images/statement-coins.jpg',
} as const;

export const VIDEO = {
  heroWebm: import.meta.env.BASE_URL + '/videos/metal-craft-hero.webm',
  heroMp4: import.meta.env.BASE_URL + '/videos/metal-craft-hero.mp4',
  heroPoster: IMG.heroPoster,
} as const;

/**
 * 首页预览图源（临时）
 * ------------------------------------------------------------------
 * 用途：真实素材投放前，先用网络图片让各图片位有内容、便于查看整体效果。
 * 图源：Pexels 免费图库（可商用），链接已校验有效。
 * 切回本地素材：把 USE_PREVIEW 改为 false，并在下方填入 public 路径即可。
 * 注意：仅首页引用，不影响其它页面；首屏三屏均用本地 JPG，不在此列。
 */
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

/** 取图：预览开启时用网络图，否则回落到 public 本地路径。 */
export function homeImg(key: keyof typeof PREVIEW_IMG): string {
  return USE_PREVIEW ? PREVIEW_IMG[key] : IMG[key];
}

/**
 * 已投放并由 astro:assets 优化的首屏素材（位于 src/assets/Home）。
 * 在 index.astro 中 import + getImage() 生成构建 URL，不走 public 路径。
 */
export const heroAssets = [
  { importPath: 'src/assets/Home/pexels-photo-7708806.avif', usage: '首屏轮播 01 · 视频屏底衬图（视频浮在其上）', status: 'ready' },
  { importPath: 'src/assets/Home/home-hero-1.jpg', usage: '首屏轮播 02 · 图片屏（转 JPG）', status: 'ready' },
  { importPath: 'src/assets/Home/home-hero-2.jpg', usage: '首屏轮播 03 · 图片屏（转 JPG）', status: 'ready' },
] as const;

/** 完整清单：查看每个路径的用途与当前状态 */
export const assetManifest: readonly (ImageAsset | VideoAsset)[] = [
  // 首屏轮播：三屏素材均已内嵌到 src/assets/Home，由 getImage() 输出 JPG
  { path: IMG.heroCoins, file: 'src/assets/Home/pexels-photo-7708806.avif', usage: '首屏轮播 01（视频屏）底衬图 · 视频 .86 透明度压在其上', status: 'ready' },
  // 产品卡片
  { path: IMG.productChallengeCoins, file: 'public/images/product-challenge-coins.jpg', usage: '产品卡 · 挑战币 · 建议 4:3', status: 'pending' },
  { path: IMG.productMedals, file: 'public/images/product-medals.jpg', usage: '产品卡 · 纪念奖牌 · 建议 4:3', status: 'pending' },
  { path: IMG.productBadges, file: 'public/images/product-badges.jpg', usage: '产品卡 · 金属徽章 · 建议 4:3', status: 'pending' },
  { path: IMG.productPins, file: 'public/images/product-pins.jpg', usage: '产品卡 · 珐琅别针 · 建议 4:3', status: 'pending' },
  // 案例
  { path: IMG.workCoin, file: 'public/images/work-coin.jpg', usage: '案例 01 · 挑战币 · 建议 4:5', status: 'pending' },
  { path: IMG.workMedal, file: 'public/images/work-medal.jpg', usage: '案例 02 · 纪念奖牌 · 建议 4:5', status: 'pending' },
  { path: IMG.workBadge, file: 'public/images/work-badge.jpg', usage: '案例 03 · 珐琅徽章 · 建议 4:5', status: 'pending' },
  // 内容区背景（由 index.astro 通过 --about-bg / --process-bg 注入，global.css 只消费变量）
  { path: IMG.aboutWorkshop, file: 'public/images/about-workshop.jpg', usage: '关于我们 · 车间/工艺图（--about-bg 注入）', status: 'pending' },
  { path: IMG.processManufacturing, file: 'public/images/process-manufacturing.jpg', usage: '工艺流程区配图（--process-bg 注入）', status: 'pending' },
  { path: IMG.statementCoins, file: 'public/images/statement-coins.jpg', usage: '品牌宣言区背景（预留，暂未引用）', status: 'pending' },
  // 视频
  { path: VIDEO.heroMp4, file: 'public/videos/metal-craft-hero.mp4', usage: '首屏背景视频 · MP4（回退）', status: 'ready' },
  { path: VIDEO.heroWebm, file: 'public/videos/metal-craft-hero.webm', usage: '首屏背景视频 · VP9 WebM（浏览器优先）', status: 'ready' },
];

/** 目录里已有、但当前代码未引用的素材 */
export const unusedAssets = [
  { file: 'public/videos/13646294_1920_1080_24fps.mp4', note: '未被引用的备用视频，保留原样未改动' },
] as const;
