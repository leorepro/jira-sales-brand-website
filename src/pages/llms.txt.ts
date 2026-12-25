// llms.txt：給 AI 助理（ChatGPT、Claude、Perplexity 等）讀的網站導覽，格式依 llmstxt.org。
// 內容從網站資料自動產生：新增產品、Collection 或文章後不必手動維護。
import type { APIRoute } from 'astro';
import { site as siteInfo, collections, categories, liveResources, contact } from '../data/site';
import { products } from '../data/products';
import { aiLinks } from '../data/ai-pages';
import { teams as jTeams, templates as jTemplates, industries as jIndustries, paths as jPaths } from '../data/jira-solutions';
import { guides as cGuides, cfTemplates, cfPaths } from '../data/confluence-solutions';
import { getArticles, articleUrl, url } from '../data/util';

export const GET: APIRoute = async ({ site }) => {
  const abs = (p: string) => new URL(p, site).href;
  const link = (title: string, href: string, note?: string) => `- [${title}](${href})${note ? `: ${note.replace(/\s+/g, ' ')}` : ''}`;
  const articles = await getArticles();
  const byCat = (c: string, n: number) => articles.filter((a) => a.data.category === c).slice(0, n).map((a) => link(a.data.title, abs(articleUrl(a)), a.data.description));
  const body = [
    `# ${siteInfo.name}`,
    '',
    `> ${siteInfo.description}`,
    '',
    `${siteInfo.company}是 Atlassian Gold Solution Partner，在台灣提供 Jira、Confluence、Jira Service Management、Rovo 等 Atlassian 產品的授權、導入顧問、教育訓練與雲端搬遷服務。`,
    `聯絡方式：電話 ${contact.phone}，或填寫表單 ${contact.formUrl}。本站內容為繁體中文（台灣）。`,
    '',
    '## 主要頁面',
    link('首頁', abs(url(''))),
    link('產品總覽', abs(url('products/')), '鈦坦科技代理與導入的 Atlassian 產品'),
    link('解決方案', abs(url('solutions/')), 'Jira 導入、授權、教育訓練與雲端搬遷'),
    link('Atlassian AI', abs(url('ai/')), 'Rovo、Teamwork Graph、AMP 與 AI 安全信任'),
    link('Atlassian Cloud 費用試算', abs(url('pricing-calculator/')), '選產品、填人數，估算 Jira、Confluence、Trello、Collection、Guard 等月繳與年繳費用'),
    link('Atlassian 雲端產品路線圖 2026–2027', abs(url('cloud-roadmap/')), 'Jira、Confluence、JSM、Rovo 等產品已發布與即將推出的重點功能時間軸'),
    link('Atlassian Data Center（DC）停售與雲端遷移指南', abs(url('data-center/')), '2029 終止時程、受影響產品、因應方式與原廠遷移優惠'),
    link('Atlassian Trust Center 重點說明', abs(url('trust/')), '安全、合規、隱私與 AI 的原廠資源整理'),
    link('聯絡我們', abs(url('contact/'))),
    '',
    '## 產品',
    ...products.map((p: any) => link(p.name, abs(url(`products/${p.key}/`)), p.tagline ?? p.category)),
    '',
    '## Jira 依團隊、範本與產業',
    ...jTeams.map((t) => link(`${t.name}怎麼用 Jira`, abs(url(jPaths.team(t.key))), t.headline)),
    link('Jira 範本總覽', abs(url(jPaths.templates)), '依團隊分類的 Jira 範本，附繁體中文說明與上手步驟'),
    ...jTemplates.map((t) => link(t.name, abs(url(jPaths.template(t.slug))), t.summary)),
    ...jIndustries.map((i) => link(`${i.name}產業的 Jira 應用`, abs(url(jPaths.industry(i.key))), i.headline)),
    '',
    '## Confluence 功能指南與範本',
    link('Confluence 功能指南', abs(url(cfPaths.guides)), 'Confluence 能做什麼：頁面、白板、資料庫與 Jira、Loom 等整合'),
    ...cGuides.map((g) => link(g.name, abs(url(cfPaths.guide(g.slug))), g.summary)),
    link('Confluence 教育訓練：免費 2 小時實戰課簡報', abs(url('products/confluence/training/')), '鈦坦科技免費提供的教育訓練簡報：課程大綱、9 個單元、10 個必學 Macro、回家作業，90 頁簡報 PDF，填寫公司信箱後寄送下載連結'),
    link('Jira 教育訓練：免費 2 小時實戰課簡報', abs(url('products/jira/training/')), '鈦坦科技免費提供的 Jira Standard 教育訓練簡報：課程大綱、9 個單元、10 個每天都用的技巧、回家作業，91 頁簡報 PDF，填寫公司信箱後寄送下載連結'),
    link('Jira Premium 教育訓練：免費 2 小時實戰課簡報', abs(url('products/jira/premium-training/')), '鈦坦科技免費提供的 Jira Premium 教育訓練簡報：Plans 跨團隊規劃、相依性、容量與情境、核准流程、自訂入職與六個管理員工具，74 頁簡報 PDF，填寫公司信箱後寄送下載連結'),
    link('Jira × Confluence 教育訓練：免費 2 小時實戰課簡報', abs(url('products/jira/confluence-training/')), '鈦坦科技免費提供的 Jira × Confluence 搭配使用教育訓練簡報：Jira 巨集、從文件建立工作、Docs 分頁、即時進度報告、自動化與 Rovo，共 12 個整合點，83 頁簡報 PDF，填寫公司信箱後寄送下載連結'),
    link('教育訓練資源下載', abs(url('training/')), '鈦坦科技免費提供的教育訓練簡報下載：Rovo agent 工作坊、Jira Standard、Jira Premium、Confluence、Jira × Confluence 2 小時實戰課、Atlassian System of Work 簡介。填寫公司信箱後寄送下載連結。'),
    link('服務方案簡報索取', abs(url('sales-kit/')), '鈦坦科技 Atlassian 一站式服務方案簡介：認識鈦坦科技、Atlassian 平台與產品、服務內容與客戶案例。填寫公司信箱後寄送 PDF 與 PowerPoint 下載連結。'),
    link('Confluence 範本總覽', abs(url(cfPaths.templates)), '會議紀錄、專案計畫、PRD、SOP 等範本，附繁體中文說明與使用方式'),
    ...cfTemplates.map((t) => link(t.name, abs(url(cfPaths.template(t.slug))), t.summary)),
    '',
    '## 組合方案（Collections）',
    ...collections.map((c) => link(c.name, abs(url(`collections/${c.key}/`)), `${c.headline}。包含 ${c.products.map((x) => x.name).join('、')}`)),
    '',
    '## AI',
    ...aiLinks.map((a) => link(a.title, a.path ? abs(url(a.path)) : a.href!, a.tagline)),
    '',
    '## 專題資源',
    ...liveResources.map((r) => link(r.title, r.path ? abs(url(r.path)) : r.url!, r.description)),
    '',
    `## ${categories.news.label}`,
    ...byCat('news', 20),
    '',
    `## ${categories.cases.label}`,
    ...byCat('cases', 30),
    '',
    `## ${categories.blog.label}`,
    ...byCat('blog', 60),
    '',
    `## ${categories.press.label}`,
    ...byCat('press', 20),
    '',
    '## Optional',
    link('Sitemap', abs(url('sitemap-index.xml'))),
    link('RSS', abs(url('rss.xml'))),
    '',
  ].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
