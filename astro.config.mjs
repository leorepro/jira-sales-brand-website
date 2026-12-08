import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// site / base 由 GitHub Actions 在建置時以 --site、--base 參數帶入（見 .github/workflows/deploy.yml）。
// 本機開發時使用下列預設值即可。
export default defineConfig({
  site: 'https://leorepro.github.io',
  base: '/',
  trailingSlash: 'always',
  integrations: [sitemap()],
  // 小圖不要內嵌成 base64（跑馬燈會重複很多次，內嵌會讓 HTML 暴增）
  vite: { build: { assetsInlineLimit: 0 } },
  // 內容安全政策（CSP）：Astro 會在每頁 <head> 輸出 <meta http-equiv="content-security-policy">，
  // 並自動為本站的 script / style 產生雜湊。GitHub Pages 不能自訂回應標頭，所以用 meta 的方式。
  // 之後若要嵌入外部資源（例如 YouTube、GA），要在這裡加上對應的來源。
  security: {
    csp: {
      directives: [
        "default-src 'self'",
        "img-src 'self' data:",
        "media-src 'self'",
        "font-src 'self' https://fonts.gstatic.com",
        "connect-src 'self'",
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'self' https://gotica.io",
      ],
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
