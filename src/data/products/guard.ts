// Atlassian Guard 產品頁（/products/guard/）的全部內容。改這個檔案只會影響 Atlassian Guard 這一頁。
// 版型在 src/pages/products/[key].astro（所有產品共用同一套結構）。
// 圖片放在 src/assets/product-media/guard/，在下面的 media 填檔名即可；影片檔放在 public/product-media/guard/。
export default {
  // ── 頁首與「核心功能」四格 ──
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

  // ── 圖片：hero 是頁首大圖；groups 的 key 對應下方 overview.groups 的 key ──
  media: {
    hero: "hero.jpg",
    groups: {"identity": "identity.mp4", "protect": "protect.mp4", "detect": "detect.mp4", "respond": "respond.mp4"} as Record<string, string>,
  },

  // ── 功能介紹（依原廠功能頁的架構，以繁體中文重新撰寫）──
  overview: {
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
  },

  // ── 使用範例：who 是對象、title 是情境、text 是怎麼用 ──
  examples: [
    { who: "IT 管理員", title: "統一登入與帳號生命週期", text: "強制 SSO 與兩步驟驗證，員工到職、離職時由 IdP 自動建立或停用帳號。" },
    { who: "資安團隊", title: "偵測可疑行為並回應", text: "大量匯出、異常登入等行為會觸發告警，可以直接在告警裡調查並採取處置。" },
    { who: "法遵與稽核", title: "資料分級與稽核記錄", text: "為頁面與工作項目標上機密等級，限制分享與匯出，並保留完整的管理稽核記錄。" },
  ],

  // ── 影片與示範：thumb 有填就顯示縮圖，沒填顯示純色卡片 ──
  videos: [
    {"title": "Safeguard mission-critical work with Atlassian Guard", "source": "Atlassian 官方 YouTube", "href": "https://www.youtube.com/watch?v=4NUYNM5H4RI", "thumb": "video.jpg"},
  ] as { title: string; source: string; href: string; thumb?: string }[],
};
