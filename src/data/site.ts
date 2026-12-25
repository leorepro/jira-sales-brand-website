// 全站共用設定：導覽列、CTA、專題資源、社群連結都集中在這裡維護。

export const site = {
  name: 'GO Jira｜新加坡商鈦坦科技',
  shortName: 'GO Jira',
  company: '新加坡商鈦坦科技',
  tagline: '台灣唯一專注 Atlassian 代理，推動企業以 Jira 實現敏捷轉型',
  // 首頁的搜尋結果標題：品牌在前，後段放 Jira 購買者會搜尋的字（購買、授權、導入）
  homeTitle: 'GO Jira｜新加坡商鈦坦科技｜Jira 購買、授權與導入',
  homeDescription:
    '想購買 Jira、Confluence 或 Jira Service Management？鈦坦科技是 Atlassian Gold 合作夥伴，提供授權報價、導入顧問、教育訓練與雲端搬遷。',
  description:
    '新加坡商鈦坦科技從 2014 年導入敏捷，2020 年成為台灣首家唯一專注 Atlassian 的代理服務團隊，提供 Jira、Confluence、Jira Service Management、Rovo 的導入、教育訓練、顧問諮詢與雲端搬遷服務。',
};

export const contact = {
  phone: '02-7723-6686',
  phoneHref: 'tel:+886277236686',
  formUrl: 'https://gotica.io/jira_contact',
  // 資料索取表單（JSM「聯絡鈦坦」入口網站的請求類型「索取資料下載」）。填完後由 JSM Automation 把 /download-center/?m=資料名稱 的連結寄到對方信箱，再轉到那份資料自己的下載頁。
  downloadFormUrl: 'https://titansoftjira.atlassian.net/servicedesk/customer/portal/235/group/237/create/464',
};

// 索取表單的連結：把資料名稱帶進表單的「想索取的資料」欄位（JSM 的 summary），工單標題就看得出 lead 是從哪份資料來的。
// 新增可下載的資料時，名稱加在 src/data/downloads.ts，JSM 那邊不用再動。
export const downloadForm = (material: string) => `${contact.downloadFormUrl}?summary=${encodeURIComponent(material)}`;

export const categories = {
  cases: { label: '成功案例', path: 'cases', intro: '看看各產業的團隊，如何與鈦坦科技一起用 Atlassian 產品落實敏捷。', seoTitle: 'Jira 導入成功案例', seoDescription: '104 資訊科技、Appier、CoCo 都可、慈濟基金會、奧義賽博等企業，如何與鈦坦科技一起導入 Jira、Jira Service Management 與 Rovo，落實敏捷並提升協作效率。' },
  press: { label: '媒體報導', path: 'press', intro: '媒體眼中的鈦坦科技，以及我們用 Jira 工作的方式。', seoTitle: '媒體報導：鈦坦科技與 Jira 敏捷實踐', seoDescription: '媒體眼中的新加坡商鈦坦科技：遠距工作如何用 Jira 實踐 Scrum、敏捷團隊的日常，以及我們協助企業導入 Atlassian 的方式。' },
  blog: { label: '技術文章', path: 'blog', intro: '鈦坦科技 Jira 團隊分享 Atlassian 原廠第一手消息與技術新知。', seoTitle: 'Jira、Confluence、Rovo 技術文章', seoDescription: '鈦坦科技 Jira 團隊的技術文章：Jira Cloud 搬遷實戰、Confluence 空間治理、Rovo 與 Teamwork Graph、AI 導入前的安全檢查，以及 Atlassian 原廠第一手消息。' },
  news: { label: '最新公告', path: 'news', intro: '產品異動、服務調整與活動通知，重要消息都會公告在這裡。', seoTitle: 'Atlassian 產品異動與最新公告', seoDescription: 'Atlassian 產品異動、終止支援時程、鈦坦科技服務調整與活動通知，重要消息都會公告在這裡。' },
} as const;

export type Category = keyof typeof categories;

// 上面的 seoTitle / seoDescription 是搜尋結果顯示的標題與描述；label / intro 是頁面上看到的文字。

// 專題資源：客戶想深入了解特定議題時提供的專題網站。
// 新增一筆就會同時出現在導覽列下拉選單、首頁與「專題資源」頁面。
// status: 'coming-soon' 的項目會顯示為預留位置（不可點擊），不會出現在導覽列。
export type Resource = {
  title: string;
  topic: string;
  description: string;
  url?: string;
  // 站內說明頁的路徑（例如 'trust/'）。有填 path 時卡片會連到站內頁，不另開新分頁。
  path?: string;
  accent: 'blue' | 'purple' | 'teal' | 'lime' | 'yellow' | 'orange';
  // 卡片底部的連結文字；沒填時站內頁顯示「看重點說明」、站外顯示「前往專題網站」。
  cta?: string;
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
    title: 'Data Center 停售與遷移指南',
    topic: '雲端遷移',
    description: 'Atlassian Data Center 將於 2029 年 3 月 28 日終止。依原廠官方資訊整理完整時程、受影響產品、因應方式與遷移優惠。',
    path: 'data-center/',
    accent: 'orange',
  },
  {
    title: 'Atlassian Guard 資安指南',
    topic: '資安',
    description: 'Guard Standard 與 Premium 完整比較：身分串接、資料分級、內容偵測與事件回應，一次看懂功能對照、合規與導入步驟。',
    url: 'https://atlassianguard.com/',
    accent: 'blue',
  },
  {
    title: 'Atlassian Trust Center',
    topic: '信任與合規',
    description: 'Atlassian 原廠的信任中心。我們整理了資安、合規、隱私與 AI 治理四個面向的重點，以及評估雲端產品時常用的官方文件。',
    path: 'trust/',
    accent: 'teal',
  },
  {
    title: 'Teamwork Graph CLI',
    topic: '開發者工具',
    description: '一個 CLI 串起所有 Atlassian 產品，專為 AI Agent 而生的工作資料關係連結圖層，由鈦坦科技打造。',
    url: 'https://twgcli.com/',
    accent: 'lime',
  },
  {
    title: '教育訓練資源下載',
    topic: '教育訓練',
    description: '免費索取 Rovo agent 工作坊、Jira、Confluence 四堂 2 小時實戰課與 System of Work 簡介的簡報 PDF，在公司內部上課使用。',
    path: 'training/',
    accent: 'purple',
    cta: '查看並索取教材',
  },
  {
    title: '服務方案檔案下載',
    topic: '銷售資料',
    description: '索取鈦坦科技 Atlassian 一站式服務方案簡介，填寫公司信箱後，我們會把 PDF 與 PowerPoint 的下載連結寄給您。',
    path: 'sales-kit/',
    cta: '索取服務方案簡報',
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
  { label: '產品', path: 'products/' },
  { label: 'AI', path: 'ai/' },
  { label: '解決方案', path: 'solutions/' },
  { label: '成功案例', path: 'cases/' },
  { label: '專題資源', path: 'resources/', dropdown: true },
  { label: '技術文章', path: 'blog/' },
  { label: '媒體報導', path: 'press/' },
] as const;

// ─────────────────────────────────────────────────────────────
// Atlassian 組合方案（Collections）：首頁與解決方案頁的分頁區塊使用；每組的專屬頁內容在 src/data/collection-pages.ts
// icon 對應 src/components/ProductIcon.astro 內的圖示；沒有對應圖示時顯示產品名稱首字。
export type Collection = {
  key: string;
  tab: string;
  name: string;
  headline: string;
  description: string;
  products: { name: string; role: string; icon?: string }[];
  link: { label: string; href: string; external?: boolean };
};

export const collections: Collection[] = [
  {
    key: 'teamwork',
    tab: 'Teamwork',
    name: 'Teamwork Collection',
    headline: 'AI 時代的團隊協作平台',
    description: '把分散的工具串成一套系統：規劃與追蹤、知識管理、非同步溝通，再加上懂你組織脈絡的 AI。',
    products: [
      { name: 'Jira', role: '專案與任務管理', icon: 'jira' },
      { name: 'Confluence', role: '會議記錄與知識管理', icon: 'confluence' },
      { name: 'Loom', role: '影片訊息與非同步溝通', icon: 'loom' },
      { name: 'Rovo', role: '企業 AI：搜尋、對話與 Agent', icon: 'rovo' },
    ],
    link: { label: '看鈦坦科技如何用 Jira 實踐敏捷', href: 'cases/titansoft-jira-agile-transformation/' },
  },
  {
    key: 'service',
    tab: 'Service',
    name: 'Service Collection',
    headline: 'AI 驅動的服務管理',
    description: '從內部 IT 服務台到對外客戶服務，把請求、事件、資產放進同一套流程，上線後的維運不再各自為政。',
    products: [
      { name: 'Jira Service Management', role: '服務請求、事件與 on-call', icon: 'jsm' },
      { name: 'Customer Service Management', role: '對外客戶服務', icon: 'csm' },
      { name: 'Assets', role: '資產與設定管理', icon: 'assets' },
      { name: 'Rovo', role: '服務 Agent 與智慧搜尋', icon: 'rovo' },
    ],
    link: { label: 'Opsgenie 遷移到 Service Collection 指南', href: 'https://jsm.solutions/', external: true },
  },
  {
    key: 'strategy',
    tab: 'Strategy',
    name: 'Strategy Collection',
    headline: '讓策略與執行對齊',
    description: '把公司目標、資源配置與團隊實際在做的工作連起來，管理層看得到進度，團隊知道為何而做。',
    products: [
      { name: 'Focus', role: '策略與目標管理', icon: 'focus' },
      { name: 'Talent', role: '人力與技能規劃', icon: 'talent' },
      { name: 'Jira Align', role: '大規模敏捷與組合管理', icon: 'align' },
      { name: 'Rovo', role: '用 AI 推動策略', icon: 'rovo' },
    ],
    link: { label: '與顧問聊聊導入規劃', href: 'contact/' },
  },
  {
    key: 'software',
    tab: 'Software',
    name: 'Software Collection',
    headline: '為 AI 時代的開發團隊而生',
    description: '從寫程式、審查、部署到量測開發者體驗，讓工程團隊與 AI Agent 在同一個脈絡下工作。',
    products: [
      { name: 'Rovo Dev', role: '開發者的 AI Agent', icon: 'rovo-dev' },
      { name: 'Bitbucket', role: '程式碼託管與審查', icon: 'bitbucket' },
      { name: 'Pipelines', role: 'CI/CD 自動化', icon: 'bitbucket' },
      { name: 'DX', role: '開發者體驗量測', icon: 'dx' },
    ],
    link: { label: 'Teamwork Graph CLI：專為 AI Agent 而生的工具', href: 'https://twgcli.com/', external: true },
  },
  {
    key: 'product',
    tab: 'Product',
    name: 'Product Collection',
    headline: 'AI 時代更好的產品決策',
    description: '把客戶洞察、產品優先排序與交付放進同一個地方，讓團隊有把握地打造產品。',
    products: [
      { name: 'Feedback', role: '大規模自動收集回饋', icon: 'feedback' },
      { name: 'Jira Product Discovery', role: '優先排序與路線圖', icon: 'jpd' },
      { name: 'Rovo', role: '貫穿產品流程的 AI', icon: 'rovo' },
    ],
    link: { label: '認識 Jira Product Discovery', href: 'products/jpd/' },
  },
];

// 首頁客戶區：logo 對應 src/assets/customers/<logo>（取自各客戶官網），note 是卡片上的案例重點。
// hidden: true 的客戶暫不顯示在首頁（logo 檔保留在 repo，之後要放回來只要拿掉 hidden）。
export const customers: { name: string; logo: string; href: string; note: string; hidden?: boolean }[] = [
  { name: '104 資訊科技', logo: '104.svg', href: 'cases/104-jira-cloud-migration/', note: 'Jira 無痛轉雲端' },
  { name: 'CoCo 都可', logo: 'coco.png', href: 'cases/coco-jira-service-management/', note: 'Jira Service Management', hidden: true },
  { name: 'Appier 沛星', logo: 'appier.svg', href: 'cases/appier-jira-global-collaboration/', note: 'Jira 跨國協作', hidden: true },
  { name: '域動行銷', logo: 'clickforce.png', href: 'cases/clickforce-jira-jsm/', note: 'Jira × JSM 導入' },
  { name: '慈濟基金會', logo: 'tzuchi.svg', href: 'cases/tzuchi-jira-adoption/', note: 'Jira 導入，敏捷落地' },
  { name: '奧義賽博 CyCraft', logo: 'cycraft.svg', href: 'cases/cycraft-rovo-ai-agent/', note: 'Rovo AI Agent' },
];

// 活動資訊：image 對應 src/assets/events/<image>.webp
export const events = [
  { title: 'Harness Context with Rovo', date: 'Jun 2026', image: 'harness-context', href: 'https://www.youtube.com/watch?v=DZj3FO5wUVU', cta: '觀看影片' },
  { title: "Team '26 Asia Connect：人類與 AI 的全新協作模式", date: 'Jun 2026', image: 'team26', href: 'https://www.atlassiantw.com/atlassian-team-26-recap-webinar', cta: '精彩重播' },
  { title: '探索 Teamwork Graph 的強大力量', date: 'Jun 2026', image: 'discover-the-power-of-the-teamwork-graph', href: 'https://twgcli.com', cta: '了解更多' },
  { title: 'AI × Dev 從建設到價值', date: 'Apr 2026', image: 'build-to-value', href: 'https://medium.com/titansoft/0f792f6f0a46', cta: '閱讀報導' },
  { title: 'Loom', date: 'Mar 2026', image: 'loom', href: 'https://loom.tw/', cta: '了解更多' },
  { title: 'AI 代理的知識營運系統的現在進行式', date: 'Mar 2026', image: 'ai-knowledge-ops', href: undefined, cta: '' },
];

// Rovo 連接器跑馬燈：key 為 simple-icons 的圖示名稱
// Rovo 連接器：名稱與圖示沿用 rovo.titansoft.com.sg（圖檔在 src/assets/connectors/），三排各自捲動
export const connectors: { name: string; file: string }[][] = [
  [{ name: "Adobe Sign", file: "adobe-sign.png" }, { name: "Airtable", file: "airtable.png" }, { name: "Atlassian Home", file: "atlassian-home.svg" }, { name: "Box", file: "box.png" }, { name: "Compass", file: "compass.svg" }, { name: "Docusign", file: "docusign.png" }, { name: "Figma", file: "figma.png" }, { name: "Gitlab", file: "gitlab.webp" }, { name: "Google Drive", file: "google-drive.png" }, { name: "Jira Service Management", file: "jira-service-management.svg" }, { name: "Loom", file: "loom.svg" }, { name: "Miro", file: "miro.png" }, { name: "Notion", file: "notion.png" }, { name: "PagerDuty", file: "pagerduty.png" }, { name: "Salesforce", file: "salesforce.png" }, { name: "SharePoint", file: "sharepoint.png" }, { name: "Stripe", file: "stripe.png" }, { name: "WebEx", file: "webex.png" }, { name: "Zeplin", file: "zeplin.png" }],
  [{ name: "Adobe XD", file: "adobe-xd.png" }, { name: "Amplitude", file: "amplitude.png" }, { name: "Azure DevOps", file: "azure-devops.png" }, { name: "Canva", file: "canva.png" }, { name: "Confluence", file: "confluence.svg" }, { name: "Dovetail", file: "dovetail.png" }, { name: "Focus", file: "focus.svg" }, { name: "Gmail", file: "gmail.png" }, { name: "Hubspot", file: "hubspot.png" }, { name: "Jira", file: "jira.svg" }, { name: "Lucid", file: "lucid.png" }, { name: "Monday", file: "monday.png" }, { name: "OneDrive", file: "onedrive.png" }, { name: "Pipedrive", file: "pipedrive.png" }, { name: "Sentry", file: "sentry.png" }, { name: "Slack", file: "slack.png" }, { name: "Todoist", file: "todoist.png" }, { name: "Workday", file: "workday.png" }],
  [{ name: "Aha", file: "aha.png" }, { name: "Asana", file: "asana.png" }, { name: "Bitbucket", file: "bitbucket.svg" }, { name: "ClickUp", file: "clickup.png" }, { name: "Custom websites", file: "custom-websites.png" }, { name: "Dropbox", file: "dropbox.png" }, { name: "GitHub", file: "github.png" }, { name: "Google Calendar", file: "google-calendar.png" }, { name: "Jira Product Discovery", file: "jira-product-discovery.svg" }, { name: "LaunchDarkly", file: "launchdarkly.webp" }, { name: "Microsoft Teams", file: "microsoft-teams.png" }, { name: "Mural", file: "mural.png" }, { name: "Outlook Calendar", file: "outlook-calendar.png" }, { name: "Power BI", file: "power-bi.png" }, { name: "ServiceNow", file: "servicenow.png" }, { name: "Smartsheet", file: "smartsheet.png" }, { name: "Trello", file: "trello.png" }, { name: "Zendesk", file: "zendesk.png" }],
];

// ─────────────────────────────────────────────────────────────
// 產品資料已拆到 src/data/products/（每個產品一個檔案）
export { products } from './products';
