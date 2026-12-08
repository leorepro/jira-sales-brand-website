import { getCollection, type CollectionEntry } from 'astro:content';
import type { Category } from './site';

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

export function formatDate(d: Date): string {
  return `${d.getFullYear()} 年 ${d.getMonth() + 1} 月 ${d.getDate()} 日`;
}

// 卡片標籤用的簡稱：名稱太長的產品改用通用縮寫
const shortTags: Record<string, string> = { 'Jira Service Management': 'JSM' };
export const shortTag = (t: string) => shortTags[t] ?? t;
