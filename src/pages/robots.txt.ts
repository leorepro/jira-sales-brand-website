// robots.txt：允許所有搜尋引擎，並指向 sitemap。網址會跟著建置時的網域與路徑自動調整。
// 注意：搜尋引擎只讀「網域根目錄」的 robots.txt，網站掛在子路徑（GitHub Pages 專案頁）時不會生效，
// 換成自訂網域後才有作用；在那之前請直接到 Google Search Console 提交 sitemap。
import type { APIRoute } from 'astro';

export const GET: APIRoute = ({ site }) => {
  const sitemap = new URL(`${import.meta.env.BASE_URL.replace(/\/$/, '')}/sitemap-index.xml`, site);
  return new Response(`User-agent: *\nAllow: /\n\nSitemap: ${sitemap.href}\n`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
