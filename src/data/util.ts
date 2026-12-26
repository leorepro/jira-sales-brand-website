import { getCollection, type CollectionEntry } from 'astro:content';
import type { Category } from './site';
import { readFileSync } from 'node:fs';

/** 產生含 base path 的站內連結，例如 url('cases/') */
export function url(path = ''): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}/${path.replace(/^\//, '')}`;
}

export type Article = CollectionEntry<'articles'>;

export async function getArticles(category?: Category): Promise<Article[]> {
  const all = await getCollection('articles', ({ data }) => !data.draft);
  return all
    .filter((a) => !category || a.data.category === category)
    .sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export function articleUrl(a: Article): string {
  return url(`${a.data.category}/${a.id}/`);
}

// 每篇文章的人氣星等（1 到 5），由 scripts/fetch-views.mjs 在建置前依 GA4 的瀏覽人數算好，寫到 public/views.json。
// 沒有這個檔案時（本機、PR 檢查）回傳空物件，頁面就不顯示星等。
let viewsCache: Record<string, number> | undefined;
function loadViews(): Record<string, number> {
  if (!viewsCache) {
    try { viewsCache = JSON.parse(readFileSync('public/views.json', 'utf8')); } catch { viewsCache = {}; }
  }
  return viewsCache!;
}
/** 文章的人氣星等，2 到 5；只有一顆星或沒有資料時回傳 0（不顯示） */
export function articleStars(a: Article): number {
  const n = Math.round(loadViews()[`/${a.data.category}/${a.id}/`] ?? 0);
  return n >= 2 ? Math.min(5, n) : 0;
}

export function formatDate(d: Date): string {
  return `${d.getFullYear()} 年 ${d.getMonth() + 1} 月 ${d.getDate()} 日`;
}

// 卡片標籤用的簡稱：名稱太長的產品改用通用縮寫
const shortTags: Record<string, string> = { 'Jira Service Management': 'JSM' };
export const shortTag = (t: string) => shortTags[t] ?? t;

// 相關文章（文章頁底部）：依「共同標籤」挑出最相關的文章（越少見的標籤分數越高；同系列文章額外加分），
// 沒有相關的才用最新文章補滿。新文章只要標籤打好，就會自動和舊文章互相串聯。
const genericTags = new Set(['Jira', '原廠消息', '技術傳教士', '活動報導', 'AI']);
// 系列文：資料夾名稱去掉結尾的「-1 / -part-2 / -3-xxx」等編號後相同，就視為同一系列
const seriesKey = (id: string) => {
  const m = id.match(/^(.*?)-(?:part-)?\d+(?:-[a-z0-9-]+)?$/);
  return m ? m[1] : null;
};
export function relatedArticles(article: Article, pool: Article[], n = 3): Article[] {
  const others = pool.filter((a) => a.id !== article.id);
  const df = new Map<string, number>();
  pool.forEach((a) => a.data.tags.forEach((t) => df.set(t, (df.get(t) ?? 0) + 1)));
  const mine = new Set(article.data.tags);
  const t0 = article.data.date.getTime();
  const series = seriesKey(article.id);
  const scored = others
    .map((a) => {
      // 常見標籤（Jira、原廠消息…）只給很小的分數，避免每篇都互相「相關」
      let score = a.data.tags.filter((t) => mine.has(t)).reduce((s, t) => s + (genericTags.has(t) ? 0.1 : Math.log(pool.length / (df.get(t) ?? 1))), 0);
      if (series && seriesKey(a.id) === series) score += 100;
      return { a, score };
    })
    .filter((x) => x.score > 0)
    // 分數接近（差距小於 0.05）時，優先挑發表時間最接近的，讓連結分散、不會全部指向最新的幾篇
    .sort((x, y) => (Math.abs(y.score - x.score) > 0.05 ? y.score - x.score : Math.abs(x.a.data.date.getTime() - t0) - Math.abs(y.a.data.date.getTime() - t0)))
    .map((x) => x.a);
  const picked = scored.slice(0, n);
  for (const a of others) if (picked.length < n && !picked.includes(a)) picked.push(a);
  return picked;
}
