// RSS：所有文章（技術文章、成功案例、媒體報導、最新公告），新的在前。搜尋引擎與 AI 服務可以用它追蹤新內容。
import type { APIRoute } from 'astro';
import { site as siteInfo } from '../data/site';
import { getArticles, articleUrl } from '../data/util';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const GET: APIRoute = async ({ site }) => {
  const abs = (p: string) => new URL(p, site).href;
  const now = new Date();
  const items = (await getArticles()).filter((a) => a.data.date <= now).slice(0, 60);
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
<title>${esc(siteInfo.name)}</title>
<link>${abs(import.meta.env.BASE_URL)}</link>
<description>${esc(siteInfo.description)}</description>
<language>zh-TW</language>
<lastBuildDate>${now.toUTCString()}</lastBuildDate>
<atom:link href="${abs(`${import.meta.env.BASE_URL.replace(/\/$/, '')}/rss.xml`)}" rel="self" type="application/rss+xml"/>
${items.map((a) => `<item><title>${esc(a.data.title)}</title><link>${abs(articleUrl(a))}</link><guid isPermaLink="true">${abs(articleUrl(a))}</guid><pubDate>${a.data.date.toUTCString()}</pubDate><description>${esc(a.data.description)}</description>${a.data.tags.map((t: string) => `<category>${esc(t)}</category>`).join('')}</item>`).join('\n')}
</channel>
</rss>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
};
