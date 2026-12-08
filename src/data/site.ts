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
  news: { label: '最新公告', path: 'news', intro: '產品異動、服務調整與活動通知，重要消息都會公告在這裡。' },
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
    title: 'Atlassian Guard 資安指南',
    topic: '資安',
    description: 'Guard Standard 與 Premium 完整比較：身分串接、資料分級、內容偵測與事件回應，一次看懂功能對照、合規與導入步驟。',
    url: 'https://atlassianguard.com/',
    accent: 'blue',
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
  { label: '產品', path: 'products/' },
  { label: '解決方案', path: 'solutions/' },
  { label: '成功案例', path: 'cases/' },
  { label: '專題資源', path: 'resources/', dropdown: true },
  { label: '技術文章', path: 'blog/' },
  { label: '媒體報導', path: 'press/' },
] as const;

// ─────────────────────────────────────────────────────────────
// Atlassian 組合方案（Collections）：首頁分頁區塊使用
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
      { name: 'Compass', role: '軟體元件目錄', icon: 'compass' },
      { name: 'DX', role: '開發者體驗量測', icon: 'dx' },
    ],
    link: { label: 'TWG CLI：專為 AI Agent 而生的工具', href: 'https://twgcli.com/', external: true },
  },
];

// 客戶跑馬燈：目前以文字呈現。取得客戶商標授權後，可在這裡加上 logo 欄位改為圖片。
// 客戶標誌：logo 對應 src/assets/customers/<logo>（取自各客戶官網）
export const customers = [
  { name: '104 資訊科技', logo: '104.svg', href: 'cases/104-jira-cloud-migration/' },
  { name: 'CoCo 都可', logo: 'coco.png', href: 'cases/coco-jira-service-management/' },
  { name: 'Appier 沛星', logo: 'appier.svg', href: 'cases/appier-jira-global-collaboration/' },
  { name: '域動行銷', logo: 'clickforce.png', href: 'cases/clickforce-jira-jsm/' },
  { name: '慈濟基金會', logo: 'tzuchi.svg', href: 'cases/tzuchi-jira-adoption/' },
  { name: '奧義賽博 CyCraft', logo: 'cycraft.svg', href: 'cases/cycraft-rovo-ai-agent/' },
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
// 主力產品：/products/ 產品頁、頁尾「產品」欄使用
// icon 對應 src/assets/products/<icon>.svg
// tone 採 Atlassian 官方 Collection 配色：teamwork 藍 / service 黃 / strategy 橘 / software 萊姆綠 / guard 灰
export const products = [
  {
    key: 'jira', icon: 'jira', tone: 'teamwork', name: 'Jira', category: '專案與工作管理',
    headline: '從規劃到交付，所有工作都在同一個地方',
    description: '用工作項目、看板與時程表把團隊的工作攤開來，搭配自動化規則減少重複操作。軟體、行銷、營運等不同團隊都能用同一套工具協作。',
    features: [
      { title: 'Scrum 與 Kanban 看板', text: '依團隊工作方式建立看板、Backlog 與 Sprint。' },
      { title: '時程表與相依性', text: '用 Timeline 規劃 Epic，看見跨團隊的相依與風險。' },
      { title: '自動化規則', text: '把指派、通知、狀態更新交給規則處理。' },
      { title: '報表與儀表板', text: '即時掌握進度、速率與瓶頸。' },
    ],
    link: { label: '鈦坦科技如何用 Jira 實踐敏捷', path: 'cases/titansoft-jira-agile-transformation/' },
  },
  {
    key: 'confluence', icon: 'confluence', tone: 'teamwork', name: 'Confluence', category: '知識管理與文件協作',
    headline: '讓知識找得到，決策有脈絡',
    description: '會議記錄、需求文件、專案計畫與團隊知識集中在同一個工作區，並與 Jira 的工作項目互相連結，新成員也能很快跟上。',
    features: [
      { title: '頁面與範本', text: '用範本快速建立會議記錄、需求與決策文件。' },
      { title: '白板與資料庫', text: '腦力激盪、整理結構化資訊都在同一處。' },
      { title: '與 Jira 雙向連結', text: '文件裡直接看到工作項目的最新狀態。' },
      { title: '空間權限與治理', text: '依部門與專案管理存取範圍與內容生命週期。' },
    ],
    link: { label: 'Confluence 空間治理實戰', path: 'blog/confluence-space-governance/' },
  },
  {
    key: 'loom', icon: 'loom', tone: 'teamwork', name: 'Loom', category: '影片訊息與會議記錄',
    headline: '用影片把話說清楚，讓工作繼續往前',
    description: 'Loom 把螢幕錄影與會議錄製變成清楚的脈絡與下一步。錄一段畫面、邊錄邊說明，同事與 AI 工具都能立刻接手，少開許多會。',
    features: [
      { title: '螢幕錄影與截圖', text: '幾下點擊就能錄製、標註並用連結分享。' },
      { title: 'Loom AI', text: '自動產生標題、章節與摘要，並把影片轉成文件。' },
      { title: 'AI 會議記錄', text: '自動錄製會議、整理筆記與待辦事項並寄出回顧。' },
      { title: '錄給 Agent 看', text: '把畫面、點擊與網址整理成提示，直接交給 AI Agent。' },
    ],
    link: { label: 'Teamwork Collection 組合方案', path: 'solutions/#collections' },
  },
  {
    key: 'trello', icon: 'trello', tone: 'teamwork', name: 'Trello', category: '個人與小團隊的任務管理',
    headline: '隨時隨地收集、整理並完成待辦事項',
    description: 'Trello 用看板、清單與卡片把工作視覺化，上手快、彈性高。不論是個人待辦、行銷活動還是小型專案，建立看板就能開始。',
    features: [
      { title: 'Inbox 收件匣', text: '把 Email、Slack 等來源的待辦集中收進 Trello。' },
      { title: '看板', text: '從「待處理」到「已完成」，進度一目了然。' },
      { title: 'Planner 行事曆', text: '把重要任務拖進行事曆，替它們排出專注時段。' },
      { title: '自動化與 Power-Ups', text: '用規則省去重複操作，並串接團隊常用的工具。' },
    ],
    link: { label: '填寫表單，了解 Trello 方案', href: 'https://gotica.io/jira_contact' },
  },
  {
    key: 'bitbucket', icon: 'bitbucket', tone: 'software', name: 'Bitbucket', category: '程式碼託管與 CI/CD',
    headline: '程式碼、審查與部署，和 Jira 緊密相連',
    description: '以 Git 為基礎的程式碼託管服務，內建 Pull Request 審查與 Bitbucket Pipelines，並能把分支、提交與部署狀態帶回 Jira 的工作項目。',
    features: [
      { title: 'Git 儲存庫', text: '私有儲存庫、分支權限與合併檢查。' },
      { title: 'Pull Request 審查', text: '行內留言、審查者與任務清單，讓審查有跡可循。' },
      { title: 'Bitbucket Pipelines', text: '內建 CI/CD，從建置、測試到部署自動化。' },
      { title: '與 Jira 連動', text: '在工作項目上直接看到分支、提交與部署。' },
    ],
    link: { label: 'Software Collection 組合方案', path: 'solutions/#collections' },
  },
  {
    key: 'jsm', icon: 'jsm', tone: 'service', name: 'Jira Service Management', category: 'IT 與企業服務管理',
    headline: '請求、事件與變更，放進同一套流程',
    description: '提供服務入口、佇列與 SLA，把服務請求、事件、問題與變更管理串在一起。開發與維運團隊在同一個平台上協作，回應更快。',
    features: [
      { title: '服務入口與表單', text: '員工與客戶從單一入口提出請求，表單數位化。' },
      { title: '佇列與 SLA', text: '依優先順序處理，並追蹤回應與解決時效。' },
      { title: '事件、問題與變更管理', text: '從告警、處理到事後檢討都有記錄。' },
      { title: '資產與 on-call', text: '管理資產與設定項目，安排值班與告警通知。' },
    ],
    link: { label: 'CoCo 都可用 JSM 提升 3 倍服務效率', path: 'cases/coco-jira-service-management/' },
  },
  {
    key: 'guard', icon: 'guard', tone: 'guard', name: 'Atlassian Guard', category: '組織層級資安附加訂閱',
    headline: 'Standard 建立存取的邊界，Premium 涵蓋邊界內的資料與行為',
    description: 'Guard 將身分驗證、資料分級、內容偵測與事件回應整合於單一管理平面，套用對象為整個組織既有的 Jira 與 Confluence，不必另建一套資安系統。',
    features: [
      { title: '強制單一登入與兩步驟驗證', text: '受管帳號一律由公司身分識別提供者驗證。' },
      { title: 'SCIM 自動佈建', text: '於 IdP 停用帳號的同時，解除所有站台的存取權。' },
      { title: '資料分級與內容掃描', text: '依機密等級限制分享與匯出，偵測敏感資料。' },
      { title: '告警與修復動作', text: '可疑活動即時告警，並可直接停用帳號或撤銷 token。' },
    ],
    link: { label: 'Guard Standard 與 Premium 完整比較', href: 'https://atlassianguard.com/' },
  },
];

// ─────────────────────────────────────────────────────────────
// Jira 功能總覽：/products/#jira-features 使用
// 內容依 Atlassian 官方功能頁（atlassian.com/software/jira/features）的架構，以繁體中文重新撰寫。
export const jiraFeatures = {
  tone: 'teamwork',
  id: 'jira-features', eyebrow: 'Jira features', title: 'Jira 可以做到的事',
  intro: '從想法到上線，Jira 的專案管理功能可以分成規劃、追蹤、協作與報告四個階段。',
  sourceLabel: 'Atlassian 官方 Jira 功能頁',
  source: 'https://www.atlassian.com/software/jira/features',
  groups: [
    {
      key: 'plan', label: '規劃', en: 'Plan', tone: 'blue',
      summary: '先排出真正有影響力的工作，把大型專案拆成清楚的任務，讓每件事都有人負責。',
      items: [
        { title: '讓工作對齊目標', text: '把心力放在能帶來成果的工作上，也找得到朝同一個目標前進的跨部門夥伴。' },
        { title: '拆解並指派工作', text: '把大方向拆成可執行的任務，並由 Rovo AI 協助指派給合適的人。' },
        { title: '掌握完整脈絡', text: 'Rovo AI 會把 Confluence、Figma 與第三方應用中的相關資料連到工作項目上，規劃時不必四處找資料。' },
        { title: '用範本快速開始', text: '從敏捷 Sprint 到行銷活動，都有現成且可調整的專案範本。' },
      ],
    },
    {
      key: 'track', label: '追蹤', en: 'Track', tone: 'lime',
      summary: '從跨團隊的大型計畫到單一任務的細節，每個專案的狀態都一目了然。',
      items: [
        { title: '在常用工具裡更新進度', text: '在 Slack、Figma、Gmail 等工具中就能追蹤與更新工作，並有 AI 從旁協助。' },
        { title: '用喜歡的方式看進度', text: '看板、清單、時程表、行事曆，選擇最適合團隊的檢視方式。' },
        { title: '省去手動作業', text: '請 Rovo AI 建立自動化規則，從定期提醒到自動推進工作狀態都能交給系統。' },
        { title: '管理相依關係', text: '把工程、產品與行銷的計畫串起來，協調跨團隊的大型發布。' },
      ],
    },
    {
      key: 'collaborate', label: '協作', en: 'Collaborate', tone: 'purple',
      summary: 'Jira 把團隊、工具與 AI 放在一起，讓整個組織保持同步、更快交付成果。',
      items: [
        { title: '簡化需求提出', text: '用表單讓合作團隊輕鬆提出需求，並隨時查看處理進度。' },
        { title: '分享關鍵資訊', text: '內容行事曆、發布公告等重要資源集中分享，大家看的是同一份資訊。' },
        { title: '自動化工作流程', text: '可自訂的工作流程能與現有技術工具整合，流程擴大時也不必增加人工。' },
      ],
    },
    {
      key: 'report', label: '報告', en: 'Report', tone: 'yellow',
      summary: '內建報表加上 Rovo AI，把過去的工作記錄變成可以行動的洞察，更早做出更好的決策。',
      items: [
        { title: '追蹤目標達成進度', text: '隨著專案推進，即時看見公司在重點目標上的進展。' },
        { title: '即時分享現況', text: '讓利害關係人掌握最新狀態，並由 AI Agent 主動找出潛在風險。' },
        { title: '了解團隊表現', text: '週期時間、燃盡圖、容量規劃，都有對應的報表協助工作維持在軌道上。' },
        { title: '邊交付邊學習', text: '由 Rovo AI 找出趨勢、發現新機會，並協助排除瓶頸。' },
      ],
    },
  ],
  enterprise: {
    title: '大小專案都適用的彈性與管控',
    text: '在安全、隱私與工作流程上都能細緻設定，從小團隊到大型企業都能使用同一套工具。',
    items: ['全域與專案層級的設定', '可自訂的欄位與工作流程', '完整的 API', '權限與隱私控管', '資料落地、資料安全與合規', 'SAML 與單一登入（SSO）'],
  },
  integrations: 'Atlassian Marketplace 上有超過 3,000 項整合，團隊常用的工具幾乎都能接上 Jira。',
};

// Confluence 功能總覽：/products/#confluence-features 使用
// 內容依 Atlassian 官方 Confluence 產品頁（atlassian.com/software/confluence）的架構，以繁體中文重新撰寫。
export const confluenceFeatures = {
  tone: 'teamwork',
  id: 'confluence-features', eyebrow: 'Confluence features', title: 'Confluence 可以做到的事',
  intro: '從脈絡出發，而不是從零開始。Confluence 把文件、討論、會議與決策變成團隊與 AI Agent 都能信任的知識。',
  sourceLabel: 'Atlassian 官方 Confluence 產品頁',
  source: 'https://www.atlassian.com/software/confluence',
  groups: [
    {
      key: 'create', label: '建立', en: 'Create', tone: 'blue',
      summary: '不必面對空白頁面，依工作性質選擇合適的內容類型，把想法快速變成文件。',
      items: [
        { title: '從提示產生草稿', text: '輸入需求，就能得到一份根據各工具既有脈絡寫成的初稿。' },
        { title: '頁面與即時文件', text: '用 Pages 留下正式文件，用 Live docs 讓多人同時編輯、即時更新。' },
        { title: '白板與資料庫', text: '在白板上發想與整理流程，用資料庫管理結構化的資訊。' },
        { title: '影片與簡報', text: '用影片說明、用簡報呈現，同一個工作區就能完成溝通。' },
      ],
    },
    {
      key: 'transform', label: '轉換', en: 'Transform work', tone: 'purple',
      summary: '同一份內容可以換成不同形式，重複的整理工作交給 AI 與 Agent。',
      items: [
        { title: '一鍵改變呈現方式', text: '把一段文字變成圖表，或把整頁內容轉成簡報，不需要手動重做。' },
        { title: '把 Agent 加進工作', text: '將工作交給內建或自訂的 Agent，把時間留給只有你能做的事。' },
        { title: '在慣用的 Agent 裡使用 Confluence', text: '透過 Rovo MCP Server 把 Confluence 接上 Claude、ChatGPT 或 IDE，Agent 隨時有正確脈絡。' },
      ],
    },
    {
      key: 'stay', label: '跟上進度', en: 'Stay up to date', tone: 'lime',
      summary: '不必逐頁閱讀也能掌握重點，並讓知識庫的內容保持可信。',
      items: [
        { title: '摘要與語音簡報', text: '把頁面與留言整理成摘要或語音簡報，在任何地方都能跟上最新進展。' },
        { title: '保持內容新鮮', text: '狀態標記與自動化會標示過期的頁面，今天的工作才能成為明天可信的脈絡。' },
        { title: '與工作項目相連', text: '透過 Teamwork Graph 連結工具、團隊與工作，脈絡會出現在你正在做的事情旁邊。' },
      ],
    },
    {
      key: 'answers', label: '找到答案', en: 'Get answers', tone: 'yellow',
      summary: '搭配 Rovo，在需要的地方找到、理解並運用組織的知識。',
      items: [
        { title: '跨工具取得答案', text: '搜尋所有已連接的知識來源，直接得到相關且準確的答案，不必在頁面與工具之間翻找。' },
        { title: '整合常用工具', text: '團隊熟悉的工具都能與 Confluence 順暢整合，知識不再分散各處。' },
        { title: '單一可信來源', text: '把分散的資訊集中起來，讓 Confluence 成為團隊文件的唯一依據。' },
      ],
    },
  ],
};

// Jira Service Management 功能總覽：/products/#jsm-features 使用
// 內容依 Atlassian 官方 JSM 產品頁與功能頁的架構，以繁體中文重新撰寫。
export const jsmFeatures = {
  tone: 'service',
  id: 'jsm-features', eyebrow: 'Jira Service Management features', title: 'Jira Service Management 可以做到的事',
  intro: '把各個服務團隊放到同一個由 AI 驅動的平台上，從請求、事件到變更都能快速回應，服務規模擴大時也跟得上。',
  sourceLabel: 'Atlassian 官方 Jira Service Management 產品頁與功能頁',
  source: 'https://www.atlassian.com/software/jira/service-management/features',
  groups: [
    {
      key: 'itsm', label: '服務管理實務', en: 'ITSM practices', tone: 'yellow',
      summary: '請求、事件、問題與變更四項核心流程，都在同一個平台上處理。',
      items: [
        { title: '請求管理', text: '跨團隊的工作集中在同一個平台，員工與客戶都能很快得到協助。' },
        { title: '事件管理', text: '讓開發與 IT 維運團隊一起快速回應、解決事件，並持續從中學習。' },
        { title: '問題管理', text: '把相關事件歸到同一個問題，加快根因分析並記錄暫時解法，降低事件的影響。' },
        { title: '變更管理', text: '把開發工具中的變更脈絡帶給維運團隊，協助他們做出更好的判斷並降低風險。' },
      ],
    },
    {
      key: 'assets', label: '資產與知識', en: 'Assets & knowledge', tone: 'blue',
      summary: '看得見支撐服務的資產與設定，也讓使用者能自己找到答案。',
      items: [
        { title: '資產管理', text: '集中記錄資產，有效管理庫存、追蹤擁有者與生命週期，並降低成本。' },
        { title: '設定管理', text: '掌握支撐關鍵應用與服務的基礎架構，了解服務之間的相依關係以降低風險。' },
        { title: '知識管理', text: '提供自助服務、減少重複的請求，並讓團隊一起維護知識文章。' },
      ],
    },
    {
      key: 'ai', label: 'AI 服務體驗', en: 'Service with AI', tone: 'purple',
      summary: '讓 AI 處理重複的詢問與分類，服務團隊專注在真正需要人判斷的工作。',
      items: [
        { title: '全天候的支援', text: 'AI Agent 依據既有知識即時回答員工的問題，並持續找出知識缺口、草擬新文章。' },
        { title: '讓 AI 成為團隊的一員', text: 'AI Agent 協助分類請求並建議處理步驟，把服務人員從瑣碎工作中解放出來。' },
        { title: '帶著脈絡的個人化支援', text: 'Teamwork Graph 連結 Atlassian 與第三方工具中的人、工作與目標，AI 不需繁重設定就能取得正確脈絡。' },
      ],
    },
    {
      key: 'devops', label: '開發與維運協作', en: 'Dev + Ops', tone: 'lime',
      summary: '開發與維運在同一個平台上協作，部署更快、服務中斷更少。',
      items: [
        { title: '加速部署、降低風險', text: '開發團隊能快速交付，維運團隊也有足夠的能見度迅速核准變更。' },
        { title: '更快偵測、更快解決', text: '用 AI 把相關告警歸在一起並升級為事件，讓處理人員先處理最重要的問題。' },
        { title: '提升服務韌性', text: '由 AI 產生事件摘要與事後檢討，把經驗留下來，避免同樣的事件再次發生。' },
      ],
    },
  ],
  enterprise: {
    title: '每一種服務團隊都適用',
    text: '不只是 IT。人資、總務等團隊也能用同一套工具建立服務入口，並搭配現成範本快速上線。',
    items: ['IT 支援：快速建立服務台', '工程支援：分類非計畫性工作', '員工支援：自助服務與虛擬服務 Agent', 'IT 維運：自動化變更請求', '人資服務：自訂服務中心與範本', '行動 App：隨時提出、核准與處理'],
  },
  integrations: 'Atlassian Marketplace 上有超過 1,000 項應用與整合，也能透過 REST API 與既有工具串接。Jira Service Management 現已納入 Service Collection。',
};

// Bitbucket 功能總覽：/products/#bitbucket-features 使用
// 內容依 Atlassian 官方 Bitbucket 產品頁（bitbucket.org/product）的架構，以繁體中文重新撰寫。
export const bitbucketFeatures = {
  tone: 'software',
  id: 'bitbucket-features', eyebrow: 'Bitbucket features', title: 'Bitbucket 可以做到的事',
  intro: '程式碼與 CI/CD 放在同一個平台，與 Jira 緊密相連並由 AI 輔助，加快從想法、程式碼到正式環境的每一步。',
  sourceLabel: 'Atlassian 官方 Bitbucket 產品頁',
  source: 'https://bitbucket.org/product',
  groups: [
    {
      key: 'platform', label: '一站式平台', en: 'All-in-one', tone: 'lime',
      summary: '工作追蹤、原始碼、容器映像庫與 CI/CD 都在同一個平台，其他工具需要時再接上。',
      items: [
        { title: '程式碼與 CI/CD 相連', text: '程式碼、Pipeline 與 Jira 工作項目彼此連結，每一行變更都能追溯到為什麼要改。' },
        { title: '全組織的 CI/CD 編排', text: '使用代管或自有的 Runner 執行流程，集中檢視 Pipeline 狀態、測試政策與部署環境。' },
        { title: '不需自建基礎架構', text: 'Bitbucket Cloud 是 Atlassian 雲端平台的一部分，免維護伺服器即可使用。' },
        { title: '整合既有工具', text: '可串接 AI 程式碼生成、資安、測試、監控等夥伴工具，也能自行開發整合。' },
      ],
    },
    {
      key: 'ai', label: '貫穿開發流程的 AI', en: 'AI across the SDLC', tone: 'purple',
      summary: 'AI 不只產生程式碼，還協助搜尋、程式碼審查、Pipeline 問題排查，甚至更新 Jira。',
      items: [
        { title: 'Rovo Dev', text: '給開發者的代理式 AI：產生實作計畫、把 Jira 工作項目轉成程式碼、協助審查。' },
        { title: '懂得脈絡的 AI', text: 'AI 了解 Bitbucket 的程式碼、Jira 的工作項目與 Confluence 的文件，在 CLI 裡也能使用。' },
        { title: '新成員第一天就能貢獻', text: '搭配 Rovo，團隊隨時掌握討論、文件與工作項目的狀態，快速進入任何程式庫。' },
        { title: '與其他 AI 工具整合', text: '透過 Remote MCP Server，把 Atlassian 的企業知識帶進其他 LLM 或 IDE。' },
      ],
    },
    {
      key: 'security', label: '安全與合規', en: 'Security & compliance', tone: 'blue',
      summary: '用一致的標準、政策與合規檢查管理所有程式碼與 CI/CD，放心交付軟體。',
      items: [
        { title: '大規模的程式碼合規', text: '以標準化且可自訂的合併檢查，在整個組織落實程式碼品質政策與合規要求。' },
        { title: '安全左移', text: '在寫程式、程式碼審查與 CI/CD 階段就導入安全檢查，可使用內建功能或夥伴整合。' },
        { title: '細緻的存取權限', text: '可在工作區、專案或儲存庫層級設定權限，並細分到分支、環境與套件（含容器映像）。' },
      ],
    },
  ],
};

// Atlassian Guard 功能總覽：/products/#guard-features 使用
// 內容取自鈦坦科技自有的 atlassianguard.com。
export const guardFeatures = {
  tone: 'guard',
  id: 'guard-features', eyebrow: 'Atlassian Guard features', title: 'Atlassian Guard 可以做到的事',
  intro: '已經有 Jira，為什麼還需要 Guard？產品方案的安全控制作用在單一站台與產品；Guard 的範圍是整個組織的所有帳號與所有 Atlassian 產品，處理的是身分與資料本身。',
  sourceLabel: '鈦坦科技 Atlassian Guard 專題網站',
  sourceCta: '查看完整功能對照、合規與定價',
  source: 'https://atlassianguard.com/',
  groups: [
    {
      key: 'identity', label: '身分與存取', en: 'Identity & access', tone: 'blue',
      summary: 'Guard 不自行保存密碼，也不另建帳號目錄：登入交給公司的 IdP 驗證，帳號與群組由 IdP 單向同步進 Atlassian 組織。',
      items: [
        { title: '強制單一登入（SSO）', text: '支援 SAML 與 OIDC，可串接 Okta、Microsoft Entra ID、Google Workspace，密碼原則與多因素驗證由 IdP 統一控管。' },
        { title: 'SCIM 自動佈建與解除佈建', text: '到職時依 IdP 群組取得存取權；離職或轉調時，於 IdP 停用的同時解除所有站台的存取權。' },
        { title: '多組驗證政策', text: '對正職員工、約聘人員與外部協作者分別套用不同強度的控制，並可小範圍先行驗證。' },
        { title: 'API token 管控', text: '可禁止使用者自行建立 API token，或設定到期時間以強制輪替。' },
      ],
    },
    {
      key: 'protect', label: '保護', en: 'Protect', tone: 'purple',
      summary: '以資料分級與裝置端的規則，降低資料外洩的風險。',
      items: [
        { title: '資料分類與自動分級', text: '建立 Public、Internal、Confidential、Restricted 四級標籤，內容寫入時比對敏感樣式並自動套用（Premium）。' },
        { title: '資料安全政策', text: '限制匯出、公開連結、匿名存取與第三方應用程式存取，並可依分類等級設定條件。' },
        { title: '行動應用程式管理', text: '不必導入完整 MDM，就能限制截圖、螢幕錄影與檔案下載，並要求生物辨識或裝置密碼。' },
      ],
    },
    {
      key: 'detect', label: '偵測', en: 'Detect', tone: 'yellow',
      summary: '將風險盤查從人工抽查，轉為持續性掃描與規則化偵測。',
      items: [
        { title: '組織層級稽核記錄', text: '集中保留跨所有站台與產品的管理事件；Premium 另含使用者活動稽核與 API token 使用追蹤。' },
        { title: '內容掃描', text: '60 項以上內建偵測，涵蓋個人資料、金融資訊、憑證與健康資料，支援全站掃描與寫入當下的即時判定（Premium）。' },
        { title: '自訂偵測規則', text: '可涵蓋本地格式，例如台灣的身分證字號與統一編號（Premium）。' },
        { title: '產品探索', text: '識別組織內未納管的 Atlassian 站台，成員自行建立新產品時發出通知。' },
      ],
    },
    {
      key: 'respond', label: '回應', en: 'Respond', tone: 'lime',
      summary: '在威脅升級為事件之前處置，並讓告警銜接既有的資安作業流程。',
      items: [
        { title: '告警儀表板', text: '統一檢視異常登入、大量匯出等行為，含行為者脈絡與事件時間軸（Premium）。' },
        { title: 'SIEM 整合', text: '稽核記錄與告警可經 Webhook 與 REST API 串流至 Splunk 等平台（Premium）。' },
        { title: 'Slack 與 Microsoft Teams 通知', text: '命中偵測規則後，將告警送至團隊既有的通訊管道（Premium）。' },
        { title: '建議修復動作', text: '直接停用帳號、撤銷 API token、遮蔽敏感內容或重新分類（Premium）。' },
      ],
    },
  ],
  enterprise: {
    title: 'Guard Standard 與 Guard Premium 的差異',
    text: 'Premium 為疊加於 Standard 之上的方案，並非替代選項。Guard Standard 已內含於 Cloud Enterprise，以及 Teamwork Collection 的 Premium 與 Enterprise 方案；升級 Premium 時僅需補足每位使用者的價差。',
    items: ['Standard：強制 SSO 與兩步驟驗證', 'Standard：SCIM 佈建與 API token 管控', 'Standard：組織稽核記錄與產品探索', 'Premium：資料分級與內容掃描', 'Premium：可疑活動偵測與告警', 'Premium：SIEM 整合與修復動作'],
  },
  integrations: 'Standard 的控制作用於 Atlassian 帳號層，凡以該帳號登入的產品皆適用；Premium 的掃描引擎目前涵蓋 Jira 與 Confluence。',
};

// Loom 功能總覽：/products/#loom-features 使用
// 內容依 Atlassian 官方 Loom 產品頁（含 AI 會議、螢幕錄影、截圖、Loom AI、Agents 各頁）的架構，以繁體中文重新撰寫。
export const loomFeatures = {
  tone: 'teamwork',
  id: 'loom-features', eyebrow: 'Loom features', title: 'Loom 可以做到的事',
  intro: '不只是螢幕錄影工具。Loom 把影片訊息與會議錄製，變成同事與 AI 工具都能使用的脈絡與下一步。',
  sourceLabel: 'Atlassian 官方 Loom 產品頁',
  source: 'https://www.atlassian.com/software/loom',
  groups: [
    {
      key: 'record', label: '螢幕錄影', en: 'Screen recorder',
      summary: '錄下畫面、邊錄邊說明，更新、回饋與簡報都不必再約會議。',
      items: [
        { title: '各種裝置都能錄', text: '支援 macOS、Windows 與 Chrome 擴充功能，iOS 與 Android 也能錄製畫面與聲音。' },
        { title: '用連結立即分享', text: '錄完就產生連結，可嵌入任何地方，對方能留言、回覆表情，並有字幕輔助觀看。' },
        { title: '快速編輯與標註', text: '在瀏覽器或行動 App 中剪輯，使用繪圖工具強調重點，並可加上外部連結。' },
        { title: '全新的 Mac 版 App', text: '預設 4K 錄製，可隱藏雜亂的桌面圖示、使用提詞功能、自訂鏡頭外框，並精準框選錄製範圍。' },
      ],
    },
    {
      key: 'screenshot', label: '截圖', en: 'Screenshot',
      summary: '擷取畫面後直接以連結分享，回饋更清楚。',
      items: [
        { title: '立即擷取', text: '用桌面 App、Chrome 擴充功能或快捷鍵擷取整個畫面或拖曳選取的區域。' },
        { title: '編輯與標註', text: '加上標題、文字、圖形與箭頭，幫觀看者聚焦在重點上。' },
        { title: '集中管理與分享', text: '截圖存放在 Loom 資料庫，每張都有專屬連結，並可透過隱私設定管理存取權。' },
      ],
    },
    {
      key: 'ai', label: 'Loom AI', en: 'Loom AI',
      summary: '按下錄製，其餘交給 Loom AI：自動美化影片，並把內容轉成文件。',
      items: [
        { title: '自動標題、摘要與章節', text: '觀看者在按下播放前就知道影片重點。' },
        { title: '移除贅詞與停頓', text: '自動去掉口頭禪與空白片段，訊息更清楚。' },
        { title: '把影片變成文件', text: '一鍵產生 SOP、操作指南或 Pull Request 說明，加快知識累積。' },
        { title: '建立工作項目與訊息', text: '錄下 Bug 後自動帶入細節並送到 Jira，也能產生搭配影片連結的文字訊息；支援 50 種以上語言。' },
      ],
    },
    {
      key: 'meeting', label: 'AI 會議記錄', en: 'AI meeting notes',
      summary: '連結行事曆後，Loom 自動錄製會議、整理筆記與待辦事項。',
      items: [
        { title: '專心討論，不必做筆記', text: 'Loom AI 記錄重點並追蹤待辦事項，團隊可以全程投入討論。' },
        { title: '沒出席也能跟上', text: '會議結束後自動寄出回顧信，所有人都掌握結論。' },
        { title: '單一可信來源', text: '會議與錄影中的知識和脈絡，可以在 Atlassian 產品之間被找到。' },
        { title: '把會議換成影片', text: '部分會議改用 Loom 錄影取代，或在會前先錄一段說明背景，行事曆多出空檔。' },
      ],
    },
    {
      key: 'agents', label: '錄給 Agent 看', en: 'Record for agents',
      summary: '文字提示無法呈現全貌。用錄的把任務交給 AI，就像錄給同事看一樣簡單。',
      items: [
        { title: '示範一次就好', text: '展示、圈選並說明任務，Loom 擷取畫面、點擊與網址，產生結構化的提示供任何 Agent 執行。' },
        { title: '從畫面直接動工', text: '圈出要修改的介面元素、錄下多步驟流程，或說明新功能來產生規格文件與原型。' },
        { title: '透過 Atlassian MCP 連接 AI 工具', text: '把 Loom 資料庫的脈絡帶進慣用的 AI 工具，摘要影片、擷取會議重點、整理資料庫。' },
        { title: '搭配 Rovo 找出洞察', text: '直接在 Loom 裡與 Rovo 對話，搜尋、摘要並針對錄過的內容提問。' },
      ],
    },
  ],
};

// Trello 功能總覽：/products/#trello-features 使用
// 內容依 Trello 官方網站（trello.com）的架構，以繁體中文重新撰寫。
export const trelloFeatures = {
  tone: 'teamwork',
  id: 'trello-features', eyebrow: 'Trello features', title: 'Trello 可以做到的事',
  intro: '擺脫雜亂，把生產力找回來。不論專案、流程或團隊類型，Trello 都能協助你把事情整理好：註冊、建立看板，就可以開始。',
  sourceLabel: 'Trello 官方網站',
  source: 'https://trello.com/home',
  groups: [
    {
      key: 'capture', label: '收集與整理', en: 'Capture & organize',
      summary: '想到什麼就先收進來，再安排到看板與行事曆上。',
      items: [
        { title: 'Inbox 收件匣', text: '隨時隨地記下待辦事項，Email、Slack 等來源的重要細節都能直接收進 Trello。' },
        { title: '看板', text: '待辦清單再長也管得住，從「要處理的事」到「任務完成」都看得見。' },
        { title: 'Planner 行事曆', text: '同步行事曆，把最重要的任務拖放進去，替真正重要的事留出專注時段。' },
        { title: '把信件與訊息變成待辦', text: '把 Email 轉寄到 Trello Inbox，AI 會整理成帶有連結的待辦；Slack 或 Google Chat 的訊息也能直接送進來。' },
      ],
    },
    {
      key: 'automate', label: '自動化與整合', en: 'Automate & integrate',
      summary: '把重複的操作交給 Trello，並接上團隊已經在用的工具。',
      items: [
        { title: '自動化', text: '用規則自動處理任務與工作流程。' },
        { title: 'Power-Ups', text: '透過外掛把團隊常用的工具連到看板上。' },
        { title: '整合', text: '找到團隊已經在用的應用程式，或發現在 Trello 完成工作的新方法。' },
        { title: '範本', text: '採用業界領導者與 Trello 社群提供的範本，替團隊準備好成功的藍圖。' },
        { title: 'MCP Server', text: '把 Trello 連接到任何 AI 工具。' },
      ],
    },
    {
      key: 'teams', label: '各種團隊都適用', en: 'For every team',
      summary: '現成的做法可以直接套用，不同類型的團隊都能很快上手。',
      items: [
        { title: '行銷團隊', text: '新品上市、行銷活動或內容製作，都能用看板管理。' },
        { title: '產品管理', text: '用管理看板與路線圖功能，簡化複雜的專案與流程。' },
        { title: '工程團隊', text: '更快交付程式碼，讓開發者有更敏捷的工作空間。' },
        { title: '設計團隊', text: '整理創意需求，讓跨團隊協作更順暢。' },
        { title: '新創與小型企業', text: '從達成營收目標到管理工作流程，都能用 Trello 支撐。' },
        { title: '遠距團隊', text: '不論成員身在何處，都能保持連結與動力。' },
      ],
    },
  ],
  enterprise: {
    title: '從個人到企業都有合適的方案',
    text: '不論團隊是 2 人還是 2,000 人，Trello 的彈性計價讓你只為需要的功能付費。常見用途包含任務管理、資源中心與專案管理。',
    items: ['Free：個人或小團隊整理工作', 'Standard：需要管理更多工作並擴大協作的團隊', 'Premium：百人以內、需追蹤多個專案並以多種方式檢視工作', 'Enterprise：企業團隊與管理員所需的完整管理功能'],
  },
  integrations: '想知道哪個方案適合你的團隊，歡迎與鈦坦科技聯繫。',
};

export const featureOverviews = [jiraFeatures, confluenceFeatures, loomFeatures, trelloFeatures, bitbucketFeatures, jsmFeatures, guardFeatures];
