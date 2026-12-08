import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// site / base 由 GitHub Actions 在建置時以 --site、--base 參數帶入（見 .github/workflows/deploy.yml）。
// 本機開發時使用下列預設值即可。
export default defineConfig({
  site: 'https://leorepro.github.io',
  base: '/',
  trailingSlash: 'always',
  integrations: [sitemap()],
});
