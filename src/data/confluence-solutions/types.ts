// Confluence 範本與功能指南頁的資料格式。
// 頁面：/products/confluence/templates/、/products/confluence/templates/<slug>/、
//       /products/confluence/guides/、/products/confluence/guides/<slug>/
// 圖片：src/assets/confluence-solutions/templates/<slug>.webp（完整預覽）與 <slug>-card.webp（上方裁切）
//       src/assets/confluence-solutions/guides/<guide>-<n>.webp
// 影片：public/confluence-media/guides/<guide>-v<n>.mp4（同名 .jpg 為封面）
// 內容依 Atlassian 原廠頁面以繁體中文重新撰寫；不寫原廠未提供、無法查證的數字。

import type { ProductKey } from '../jira-solutions/types';

export interface TitledText { title: string; text: string }

/** 範本分類（範本總覽依此篩選） */
export type CfCategory = 'project' | 'strategy' | 'product' | 'it' | 'marketing' | 'hr';

export interface CfTemplate {
  slug: string;              // 沿用原廠 slug
  name: string;              // 「專案計畫範本」
  en: string;                // 原廠英文名稱
  category: CfCategory;
  summary: string;           // 頁首副標，一句話
  bestFor: string[];         // 適合對象，2–3 個短詞
  keyFeatures: string[];     // 主要功能，3 個短詞（原廠 KEY FEATURES）
  what: { title: string; text: string; points?: TitledText[] }; // 「什麼是 X？」
  sections: TitledText[];    // 範本裡有哪些段落，依預覽圖與原廠說明，3–7 個
  steps: TitledText[];       // 怎麼使用，依原廠「How to use」的段落，數量照原廠（不足 3 步就照原廠，不硬補）
  benefits?: TitledText[];   // 原廠有寫好處才填，最多 5 點
  jira?: { text: string; templates: string[] }; // 原廠或本站 Confluence＋Jira 指南有提到的搭配方式；templates 為 Jira 範本 slug（本站已有）
  related: string[];         // 相關 Confluence 範本 slug，只能填本站有做的，3 個
  added?: string[];          // 撰寫者自行補充、原廠沒寫的內容（給審稿用，不顯示）
  source: string;            // 原廠範本頁網址
}

export type GuideGroup = 'essentials' | 'extend';

export type GuideMedia =
  | { type: 'image'; file: string; alt: string }   // file：guides/ 下的檔名（不含副檔名），例 'navigate-1'
  | { type: 'video'; file: string; alt: string };  // file：public/confluence-media/guides/ 下的檔名（不含副檔名），例 'collaborate-v1'

export interface CfGuideSection {
  id: string;                // 英文 kebab-case，當錨點與 GA click_area
  title: string;
  text: string;              // 1–3 句
  bullets?: string[];        // 0–5 個操作重點
  media?: GuideMedia;        // 原廠在這一段放的圖或影片，沒有就不填
}

export interface CfGuide {
  slug: string;              // 沿用原廠網址最後一段
  group: GuideGroup;         // essentials：Confluence 基礎；extend：延伸應用與整合
  name: string;              // 頁面 h1，例：「在 Confluence 裡快速找到內容」
  short: string;             // 卡片與選單用的短名，例：「瀏覽與搜尋」
  en: string;                // 原廠英文標題
  summary: string;           // 一句話，用在卡片與 meta description
  lead: string;              // 頁首說明，2–3 句
  sections: CfGuideSection[]; // 依原廠段落，3–10 個
  tips?: TitledText[];       // 原廠的小提醒或最佳做法，最多 4 個
  products: ProductKey[];    // 這篇提到、本站有產品頁的產品
  templates?: string[];      // 相關 Confluence 範本 slug（本站已有）
  faq?: { q: string; a: string }[]; // 只在原廠內容能回答時才寫，最多 3 題
  added?: string[];          // 撰寫者自行補充、原廠沒寫的內容（給審稿用，不顯示）
  source: string;
}
