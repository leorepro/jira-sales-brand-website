// robots.txt：允許所有搜尋引擎與 AI 搜尋的爬蟲，並指向 sitemap、RSS 與 llms.txt。
// AI 爬蟲逐一列出並明確允許：有些服務只在看到自己的名字被允許時才會收錄。
import type { APIRoute } from 'astro';

const aiBots = [
  'GPTBot', 'OAI-SearchBot', 'ChatGPT-User', // OpenAI / ChatGPT 搜尋
  'ClaudeBot', 'Claude-User', 'Claude-SearchBot', 'anthropic-ai', // Anthropic / Claude
  'PerplexityBot', 'Perplexity-User', // Perplexity
  'Google-Extended', // Gemini 與 Google AI 摘要
  'Applebot', 'Applebot-Extended', // Apple Intelligence / Siri
  'Bingbot', // Bing 與 Copilot
  'Amazonbot', 'meta-externalagent', 'DuckAssistBot', 'CCBot', 'YouBot', 'cohere-ai', 'MistralAI-User',
];

export const GET: APIRoute = ({ site }) => {
  const abs = (p: string) => new URL(`${import.meta.env.BASE_URL.replace(/\/$/, '')}/${p}`, site).href;
  const body = [
    'User-agent: *', 'Allow: /', '',
    ...aiBots.flatMap((b) => [`User-agent: ${b}`, 'Allow: /', '']),
    `Sitemap: ${abs('sitemap-index.xml')}`,
    '',
    `# 給 AI 助理的網站導覽：${abs('llms.txt')}`,
    `# RSS：${abs('rss.xml')}`,
    '',
  ].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
