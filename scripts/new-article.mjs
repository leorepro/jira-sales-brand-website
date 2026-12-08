// 建立新文章骨架：npm run new:article -- <cases|press|blog|news> <slug> "文章標題"
import { mkdirSync, writeFileSync, existsSync } from 'node:fs';

const [category, slug, title = '請填寫標題'] = process.argv.slice(2);
if (!['cases', 'press', 'blog', 'news'].includes(category) || !/^[a-z0-9-]+$/.test(slug ?? '')) {
  console.error('用法：npm run new:article -- <cases|press|blog|news> <slug（小寫英數與連字號）> "文章標題"');
  process.exit(1);
}
const dir = `src/content/articles/${slug}`;
if (existsSync(dir)) {
  console.error(`已存在：${dir}`);
  process.exit(1);
}
mkdirSync(dir, { recursive: true });
const today = new Date().toISOString().slice(0, 10);
writeFileSync(
  `${dir}/index.md`,
  `---
title: ${JSON.stringify(title)}
description: "一到兩句話的摘要，會顯示在卡片與搜尋結果。"
category: ${category}
date: ${today}
# cover: ./cover.webp
tags: []
author: "新加坡商鈦坦科技"
draft: true
---

在這裡撰寫內文。圖片放在同一個資料夾，用 \`![說明](./圖片檔名.webp)\` 引用。
`
);
console.log(`已建立 ${dir}/index.md（draft: true，完成後改為 false 或刪除該行即可上架）`);
