import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// 每篇文章一個資料夾：src/content/articles/<slug>/index.md，圖片放在同一個資料夾。
const articles = defineCollection({
  loader: glob({
    pattern: '*/index.md',
    base: './src/content/articles',
    generateId: ({ entry }) => entry.replace(/\/index\.md$/, ''),
  }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      // 搜尋結果用的較短標題（<title> 與分享預覽）；沒填就用 title。頁面上顯示的仍是 title。
      seoTitle: z.string().optional(),
      description: z.string(),
      // cases = 成功案例、press = 媒體報導、blog = 技術文章、news = 最新公告
      category: z.enum(['cases', 'press', 'blog', 'news']),
      date: z.coerce.date(),
      cover: image().optional(),
      tags: z.array(z.string()).default([]),
      author: z.string().default('新加坡商鈦坦科技'),
      sourceUrl: z.string().optional(),
      lead: z.string().optional(),
      // 首頁排序（數字越小越前面）；未設定則不特別置頂
      homeOrder: z.number().optional(),
      draft: z.boolean().default(false),
    }),
});

export const collections = { articles };
