/**
 * 新闻列表元数据与自动互链工具
 *
 * FILE: src/data/news-list.ts
 * ROLE: /news/ 列表页与 3 篇新闻详情页共用的元数据及关联推荐
 */

import { MEDIA } from './media';

export interface NewsMeta {
  slug: string;
  date: string;
  category: 'production' | 'trade-show';
  categoryLabel: string;
  title: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  readTime: string;
  featured?: boolean;
}

export const newsList: NewsMeta[] = [
  {
    slug: 'dota2-ti-2026',
    date: '2026-10-05',
    category: 'production',
    categoryLabel: 'PRODUCTION STORY',
    title: 'The International 2026: Answering 4,000 Requests From the Dota 2 Community',
    excerpt:
      'During The International, our inbox filled with player badges, team pins and hero enamel pieces. Here is how we handled the community rush without moving a single deadline.',
    image: MEDIA.news.dota2Ti,
    imageAlt: 'Workshop team reviewing custom community enamel badges and color proofs',
    readTime: '05 MIN READ',
    featured: true,
  },
  {
    slug: 'summer-2026',
    date: '2026-08-07',
    category: 'production',
    categoryLabel: 'PRODUCTION STORY',
    title: 'Summer of 2026: How a Custom Badge Became a Fan’s Ticket to the Game',
    excerpt:
      'From enamel pins to PVC keychains, we crafted over 50,000 pieces for fans worldwide during the tournament across 48 teams and 104 matches.',
    image: MEDIA.news.summer2026,
    imageAlt: 'Colorful supporter enamel pins and custom tournament badges',
    readTime: '04 MIN READ',
  },
  {
    slug: 'china-canton-fair-2025',
    date: '2025-10-15',
    category: 'trade-show',
    categoryLabel: 'TRADE SHOW',
    title: 'Canton Fair 2025: We Met 200+ Buyers, and We’re Still Buzzing',
    excerpt:
      'This October, we packed up our best samples and headed to Guangzhou for the 138th Canton Fair — meeting buyers from more than 30 countries.',
    image: MEDIA.news.cantonFair,
    imageAlt: 'Metal craft sample display and buyer meetings at the 138th Canton Fair',
    readTime: '03 MIN READ',
  },
];

export function formatNewsDate(isoDate: string): string {
  const [y, m, d] = isoDate.split('-').map(Number);
  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December',
  ];
  const monthName = months[(m || 1) - 1] ?? 'January';
  return `${monthName} ${String(d || 1).padStart(2, '0')}, ${y}`;
}

export function getRelatedNews(currentSlug: string, limit = 2): NewsMeta[] {
  return newsList.filter((item) => item.slug !== currentSlug).slice(0, limit);
}
