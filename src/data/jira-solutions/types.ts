// Jira 角色／範本／產業頁的資料格式。
// 頁面：/products/jira/teams/<key>/、/products/jira/templates/、/products/jira/templates/<slug>/、/products/jira/industries/<key>/
// 圖片：src/assets/jira-solutions/teams/<key>-<img>.webp、src/assets/jira-solutions/templates/<slug>-hero.webp 與 <slug>-<n>.webp
// 內容依 Atlassian 原廠頁面以繁體中文重新撰寫；不寫原廠未提供、無法查證的數字。

export type TeamKey = 'software' | 'marketing' | 'design' | 'operations' | 'it';
export type IndustryKey = 'finance' | 'manufacturing' | 'retail' | 'gaming';

/** 網站上的產品頁 key（src/data/products） */
export type ProductKey = 'jira' | 'confluence' | 'jsm' | 'csm' | 'guard' | 'jpd' | 'bitbucket' | 'loom' | 'trello';

export interface TitledText { title: string; text: string }

export interface JiraTemplate {
  slug: string;              // 網址與圖片檔名前綴，沿用原廠 slug
  name: string;              // 顯示名稱，例：「Sprint Backlog 範本」
  en: string;                // 原廠英文名稱，例：「Sprint backlog template」
  team: TeamKey;             // 主要歸屬團隊（範本總覽依此分類）
  product: 'jira' | 'jsm';   // 用哪個產品建立（IT 服務管理範本是 JSM）
  summary: string;           // 頁首副標，一句話
  bestFor: string[];         // 適合對象，2–3 個短詞
  keyFeatures: string[];     // 主要功能，3 個短詞
  what: { title: string; text: string; points?: TitledText[] }; // 「什麼是 X 範本？」段落與 0–2 個小重點
  features: (TitledText & { img: number })[]; // 功能展示，img 對應 <slug>-<img>.webp（1 起算）
  steps: TitledText[];       // 怎麼開始，5–6 步
  benefits: TitledText[];    // 為什麼用這個範本，3 點
  related: string[];         // 相關範本 slug，只能填本站有做的範本，3 個
  source: string;            // 原廠範本頁網址
}

export interface JiraTeam {
  key: TeamKey;
  name: string;              // 「行銷團隊」
  short: string;             // 「行銷」，用在選單與標籤
  en: string;                // 「Jira for marketing teams」
  headline: string;          // 頁首 h1
  lead: string;              // 頁首說明
  roles: (TitledText & { example: string })[]; // 這個團隊裡的三種角色：做什麼、一個具體使用範例
  flow: (TitledText & { step: string; img: string; bullets: string[] })[]; // 3–4 個工作階段，img 對應 teams/<key>-<img>.webp
  features: TitledText[];    // 這個團隊常用的功能，6 個
  ai: TitledText;            // Rovo AI 段落
  scenarios: (TitledText & { template?: string })[]; // 實際範例情境 3–4 個，可連到範本
  templates: string[];       // 推薦範本 slug，3–4 個
  products: ProductKey[];    // 搭配的產品（本站產品頁）
  faq: { q: string; a: string }[]; // 3–4 題
  source: string;            // 原廠角色頁網址
}

export interface JiraIndustry {
  key: IndustryKey;
  name: string;              // 「金融與保險」
  en: string;                // 「Financial services」
  headline: string;
  lead: string;
  concerns: TitledText[];    // 這個產業在意的事，4 個
  scenarios: (TitledText & { team: TeamKey; template?: string; flow: string[] })[]; // 4–6 個情境；flow 是 3–5 個工作流程狀態
  teams: TeamKey[];          // 相關團隊頁
  templates: string[];       // 推薦範本 slug，3–5 個
  products: ProductKey[];    // 建議搭配的產品
  cases?: string[];          // 本站成功案例文章 id（src/content/articles），只放真的相關的
  faq: { q: string; a: string }[];
  heroTemplate: string;      // 頁首借用哪個範本的主圖（範本 slug）
}
