// 全站共用設定：導覽列、CTA、專題資源、社群連結都集中在這裡維護。

export const site = {
  name: 'GO JIRA｜新加坡商鈦坦科技',
  shortName: 'GO JIRA',
  company: '新加坡商鈦坦科技',
  tagline: '台灣唯一專注 Atlassian 代理，推動企業以 Jira 實現敏捷轉型',
  description:
    '新加坡商鈦坦科技從 2014 年導入敏捷，2020 年成為台灣首家唯一專注 Atlassian 的代理服務團隊，提供 Jira、Confluence、Jira Service Management、Rovo 的導入、教育訓練、顧問諮詢與雲端搬遷服務。',
};

export const contact = {
  phone: '02-7723-6686',
  phoneHref: 'tel:+886277236686',
  formUrl: 'https://gotica.io/jira_contact',
};

export const categories = {
  cases: { label: '成功案例', path: 'cases', intro: '看看各產業的團隊，如何與鈦坦科技一起用 Atlassian 產品落實敏捷。' },
  press: { label: '媒體報導', path: 'press', intro: '媒體眼中的鈦坦科技，以及我們用 Jira 工作的方式。' },
  blog: { label: '技術文章', path: 'blog', intro: '鈦坦科技 Jira 團隊分享 Atlassian 原廠第一手消息與技術新知。' },
} as const;

export type Category = keyof typeof categories;

// 專題資源：客戶想深入了解特定議題時提供的專題網站。
// 新增一筆就會同時出現在導覽列下拉選單、首頁與「專題資源」頁面。
// status: 'coming-soon' 的項目會顯示為預留位置（不可點擊），不會出現在導覽列。
export type Resource = {
  title: string;
  topic: string;
  description: string;
  url?: string;
  accent: 'blue' | 'purple' | 'teal' | 'lime' | 'yellow' | 'orange';
  status?: 'live' | 'coming-soon';
};

export const resources: Resource[] = [
  {
    title: 'Atlassian Rovo 企業 AI',
    topic: 'AI',
    description: 'Rovo 是什麼？了解 Rovo Search、Chat 與 Agent 如何整合 Jira、Confluence 的企業知識，讓團隊更聰明地工作。',
    url: 'https://rovo.titansoft.com.sg/',
    accent: 'purple',
  },
  {
    title: 'Rovo 實戰課程',
    topic: '課程',
    description: 'Rovo 完整課程系列：AI 入門、Agent 開發、Multi-Agent 工作流程與 Automation 整合，由 Atlassian 官方認證專家授課。',
    url: 'https://rovodev.tw/',
    accent: 'blue',
  },
  {
    title: 'Opsgenie 遷移指南',
    topic: 'ITSM',
    description: 'Opsgenie 將於 2027 年 4 月 5 日終止支援。了解如何平穩轉換至 Jira Service Management（Service Collection）或 Compass。',
    url: 'https://jsm.solutions/',
    accent: 'teal',
  },
  {
    title: 'TWG CLI',
    topic: '開發者工具',
    description: '一個 CLI 串起所有 Atlassian 產品，專為 AI Agent 而生的工作資料關係連結圖層，由鈦坦科技打造。',
    url: 'https://twgcli.com/',
    accent: 'lime',
  },
  {
    title: '服務方案檔案下載',
    topic: '銷售資料',
    description: '下載鈦坦科技 Atlassian 一站式服務方案簡介，帶回團隊內部討論。',
    url: 'https://gotica.io/jira_saleskit',
    accent: 'yellow',
  },
  // ↓ 預留位置：有新的專題網站時，把 status 拿掉並補上 url 即可。
  { title: '更多專題即將推出', topic: '預留', description: '新的專題內容準備中，敬請期待。', accent: 'orange', status: 'coming-soon' },
];

export const liveResources = resources.filter((r) => r.status !== 'coming-soon');

// 社群與延伸閱讀
export const socials = [
  { key: 'facebook', label: 'Facebook', url: 'https://gotica.io/jira_titansoft_fb', blurb: '活動消息與產品快訊' },
  { key: 'instagram', label: 'Instagram', url: 'https://gotica.io/jira_titansoft_ig', blurb: '團隊日常與活動花絮' },
  { key: 'youtube', label: 'YouTube', url: 'https://gotica.io/jira_titansoft_yt', blurb: '產品示範與講座影片' },
  { key: 'medium', label: 'Medium', url: 'https://gotica.io/jira_titansoft_md', blurb: '技術文章與原廠第一手消息' },
  { key: 'website', label: '鈦坦官網', url: 'https://gotica.io/jira_titansoft_web', blurb: '認識新加坡商鈦坦科技' },
] as const;

export const nav = [
  { label: '解決方案', path: 'solutions/' },
  { label: '成功案例', path: 'cases/' },
  { label: '專題資源', path: 'resources/', dropdown: true },
  { label: '技術文章', path: 'blog/' },
  { label: '媒體報導', path: 'press/' },
] as const;
