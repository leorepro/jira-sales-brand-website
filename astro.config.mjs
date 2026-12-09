import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { satteri } from '@astrojs/markdown-satteri';
import { defineHastPlugin } from 'satteri';

// site / base 由 GitHub Actions 在建置時以 --site、--base 參數帶入（見 .github/workflows/deploy.yml）。
// 本機開發時使用下列預設值即可。
// 文章內文的標題層級整理：內文是從 Medium 匯入的，常常從 h3 / h4 開始（頁面標題是 h1）。
// 搜尋引擎與螢幕閱讀器需要連續的層級（h1 → h2 → h3），所以這裡在建置時把標籤改成連續層級，
// 並加上 hx-<原本層級> 的 class，讓外觀維持原樣（樣式在 global.css 的 .prose .hx-*）。
const headingOrder = () => {
  const stack = [];
  return defineHastPlugin({
    name: 'heading-order',
    element: {
      filter: ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'],
      visit(node, ctx) {
        const depth = Number(node.tagName[1]);
        while (stack.length && stack[stack.length - 1] >= depth) stack.pop();
        stack.push(depth);
        const level = Math.min(stack.length + 1, 6);
        const cls = [].concat(node.properties?.className ?? []);
        ctx.replaceNode(node, {
          ...node,
          tagName: `h${level}`,
          properties: { ...node.properties, className: [...cls, `hx-${Math.max(depth, 2)}`] },
        });
      },
    },
  });
};

export default defineConfig({
  site: 'https://jira.titansoft.com.tw',
  base: '/',
  trailingSlash: 'always',
  // 404 頁不放進 sitemap
  integrations: [sitemap({ filter: (page) => !/\/404\/?$/.test(page) })],
  markdown: { processor: satteri({ hastPlugins: [headingOrder] }) },
  // 小圖不要內嵌成 base64（跑馬燈會重複很多次，內嵌會讓 HTML 暴增）
  vite: { build: { assetsInlineLimit: 0 } },
  // 內容安全政策（CSP）：Astro 會在每頁 <head> 輸出 <meta http-equiv="content-security-policy">，
  // 並自動為本站的 script / style 產生雜湊。GitHub Pages 不能自訂回應標頭，所以用 meta 的方式。
  // 之後若要嵌入外部資源（例如 YouTube、GA），要在這裡加上對應的來源。
  security: {
    csp: {
      directives: [
        "default-src 'self'",
        "img-src 'self' data: https://*.google-analytics.com https://*.googletagmanager.com https://www.facebook.com https://px.ads.linkedin.com https://*.g.doubleclick.net https://www.google.com https://www.google.com.tw",
        "media-src 'self'",
        "font-src 'self' https://fonts.gstatic.com",
        "connect-src 'self' https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com https://*.g.doubleclick.net https://www.google.com https://www.facebook.com https://connect.facebook.net https://px.ads.linkedin.com https://cdn.linkedin.oribi.io",
        "frame-src https://www.googletagmanager.com https://www.facebook.com",
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'self' https://gotica.io",
      ],
      // Google Tag Manager（GTM-M8G6MFMT）與它載入的 GA4。注意：CSP 用雜湊控管行內 script，
      // 所以 GTM 裡的「自訂 HTML」代碼會被瀏覽器擋下；GA4 這類由 Google 網域載入的代碼不受影響。
      scriptDirective: {
        resources: [
          { resource: "'self'", kind: 'element' },
          { resource: 'https://www.googletagmanager.com', kind: 'element' },
          { resource: 'https://*.googletagmanager.com', kind: 'element' },
          // Meta Pixel 與 LinkedIn Insight Tag（在 GTM 用範本代碼安裝時會從這些網域載入）
          { resource: 'https://connect.facebook.net', kind: 'element' },
          { resource: 'https://snap.licdn.com', kind: 'element' },
        ],
      },
      styleDirective: {
        resources: [
          { resource: "'self'", kind: 'element' },
          { resource: 'https://fonts.googleapis.com', kind: 'element' },
          { resource: "'unsafe-inline'", kind: 'attribute' },
        ],
      },
    },
  },
});
