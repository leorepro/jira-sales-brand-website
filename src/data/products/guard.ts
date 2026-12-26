// Atlassian Guard 產品頁（/products/guard/）的全部內容。改這個檔案只會影響 Atlassian Guard 這一頁。
// 版型在 src/pages/products/[key].astro（所有產品共用同一套結構）。
// 圖片放在 src/assets/product-media/guard/，在下面的 media 填檔名即可；影片檔放在 public/product-media/guard/。
export default {
  // ── 頁首與「核心功能」四格 ──
  key: 'guard', icon: 'guard', tone: 'guard', name: 'Atlassian Guard', category: '組織層級資安附加訂閱',
    headline: 'Standard 建立存取的邊界，Premium 涵蓋邊界內的資料與行為',
    description: 'Guard 將身分驗證、資料分級、內容偵測與事件回應整合於單一管理平面，套用對象為整個組織既有的 Jira 與 Confluence，不必另建一套資安系統。',
    features: [
      { title: '強制單一登入', text: '受管帳號一律由公司身分識別提供者驗證。' },
      { title: 'SCIM 自動佈建', text: '於 IdP 停用帳號的同時，解除所有站台的存取權。' },
      { title: '資料分級與內容掃描', text: '依機密等級限制分享與匯出，偵測敏感資料。' },
      { title: '告警與修復動作', text: '可疑活動即時告警，並可直接停用帳號或撤銷 token。' },
    ],
    link: { label: '鈦坦科技 Atlassian Guard 專題網站', href: 'https://atlassianguard.com/' },

  // ── 圖片：hero 是頁首大圖；groups 的 key 對應下方 overview.groups 的 key ──
  media: {
    // framed: true 表示圖片本身已有背景設計，版面不再加色塊底
    framed: false,
    hero: "hero.jpg",
    groups: {"identity": "identity.mp4", "protect": "protect-story.mp4", "detect": "detect-story.mp4", "respond": "respond-story.mp4"} as Record<string, string>,
    // bare：影片本身已有色塊背景的 group key，版面不再加色塊底；影片同名的 .jpg 會當作載入前的預覽圖
    bare: ["protect", "detect", "respond"],
  },

  // ── 相關文章：文章的 tags 有包含下列任一個，就會出現在本頁的「相關案例與文章」──
  relatedTags: ["資安", "Guard", "AI"],

  // ── 功能介紹（依原廠功能頁的架構，以繁體中文重新撰寫）──
  overview: {
    tone: 'guard',
    id: 'guard-features', eyebrow: 'Atlassian Guard features', title: 'Atlassian Guard 可以做到的事',
    intro: '已經有 Jira，為什麼還需要 Guard？產品方案的安全控制作用在單一站台與產品；Guard 的範圍是整個組織的所有帳號與所有 Atlassian 產品，處理的是身分與資料本身。',
    sourceLabel: '原廠公開資料',
    sourceCta: '前往鈦坦科技 Atlassian Guard 專題網站',
    source: 'https://atlassianguard.com/',
    groups: [
      {
        key: 'identity', label: '身分與存取', en: 'Identity & access', tone: 'blue',
        summary: 'Guard 不自行保存密碼，也不另建帳號目錄：登入交給公司的 IdP 驗證，帳號與群組由 IdP 單向同步進 Atlassian 組織。',
        items: [
          { title: '強制單一登入（SSO）', text: '支援 SAML 單一登入，可串接 Okta、Microsoft Entra ID、Google Workspace，密碼原則與多因素驗證由 IdP 統一控管。' },
          { title: 'SCIM 自動佈建與解除佈建', text: '到職時依 IdP 群組取得存取權；離職或轉調時，於 IdP 停用的同時解除所有站台的存取權。' },
          { title: '多組驗證政策', text: '對正職員工、約聘人員與外部協作者分別套用不同強度的控制，並可小範圍先行驗證。' },
          { title: '外部使用者安全政策', text: '對非公司網域的協作者要求單一登入或一次性驗證碼，並設定工作階段時間與 API token 存取。' },
          { title: 'API token 與 service account', text: '設定 token 有效期上限（1 到 365 天）、檢視組織內的 token 清單；service account 上限由 5 個提高到 250 個。' },
        ],
      },
      {
        key: 'protect', label: '保護', en: 'Protect', tone: 'purple',
        summary: '以資料分級與裝置端的規則，降低資料外洩的風險。',
        items: [
          { title: '資料分類與自動分級', text: '分類等級由組織自訂，可用規則依偵測結果自動套用，並限制誰能重新分類（Premium）。' },
          { title: '資料安全政策', text: '六個控制項：匿名存取、資料匯出、附件下載、公開連結、Marketplace 與自訂 app 存取、Atlassian MCP server；依分類等級設例外需要 Premium。' },
          { title: '行動應用程式管理', text: '不必導入完整 MDM，就能限制截圖、螢幕錄影與分享儲存，並要求生物辨識或裝置密碼；支援 Microsoft Intune。' },
        ],
      },
      {
        key: 'detect', label: '偵測', en: 'Detect', tone: 'yellow',
        summary: '將風險盤查從人工抽查，轉為持續性掃描與規則化偵測。',
        items: [
          { title: '組織層級稽核記錄', text: '集中保留組織層的管理事件，訂閱 Guard 後保存 365 天（未訂閱為 180 天）；Premium 另可檢視 Jira、Confluence 的使用者活動紀錄。' },
          { title: '內容掃描', text: '60 項以上內建偵測，涵蓋個人資料、金融資訊、憑證與健康資料，支援全站掃描、新上傳附件掃描與寫入當下的即時判定（Premium）。' },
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
          { title: 'Findings 與遮蔽', text: '在 Atlassian Administration 彙整掃描結果，可標記誤判，並逐筆或批次遮蔽敏感內容（Premium）。' },
          { title: '建議修復動作', text: '直接停用帳號、撤銷 API token、遮蔽敏感內容或重新分類（Premium）。' },
        ],
      },
    ],
    enterprise: {
      title: 'Guard Standard 與 Guard Premium 的差異',
      text: 'Premium 為疊加於 Standard 之上的方案，並非替代選項。Guard Standard 已內含於 Cloud Enterprise，以及 Teamwork Collection 的 Premium 與 Enterprise 方案；升級 Premium 時僅需補足每位使用者的價差。',
      items: ['Standard：強制 SSO 與外部使用者政策', 'Standard：SCIM 佈建與 API token 管控', 'Standard：資料安全政策與稽核記錄', 'Premium：資料分級與內容掃描', 'Premium：可疑活動偵測與告警', 'Premium：SIEM 整合與修復動作'],
    },
    integrations: 'Standard 的控制作用於 Atlassian 帳號層，凡以該帳號登入的產品皆適用；Premium 的掃描引擎目前涵蓋 Jira 與 Confluence。',
  },

  // ── 方案比較與計費（/products/guard/#plans）──
  // 單價不寫在這裡：版型會讀 src/data/cloud-pricing.ts 的 Guard 月繳起始單價（edition 0 = Standard、1 = Premium）。
  // compare 的每一列是 [功能, Standard, Premium]；true 顯示勾、false 顯示「—」，也可以填文字。
  plans: {
    tab: '方案比較與計費', priceKey: 'guard',
    eyebrow: 'Plans & billing', title: '平台內建、Standard、Premium 怎麼分',
    intro: 'Guard Standard 管的是誰能進來、怎麼進來；Guard Premium 管的是進來之後，資料有沒有外洩、有沒有異常行為。Premium 是 Standard 的加購層，包含 Standard 的全部功能。',
    tiers: [
      {
        role: '所有雲端客戶', name: '平台內建', priceText: '不需加購', priceNote: '隨產品方案提供',
        text: '每個 Atlassian Cloud 組織都有的基本保護，適合單一站台、還沒有 IdP 的小型團隊。',
        points: ['兩步驟驗證、密碼政策與閒置工作階段', '可封鎖使用者建立 API token', '組織稽核紀錄保存 180 天'],
        stat: { label: 'service account 上限', value: '5 個' },
      },
      {
        role: '身分、存取與資料出口', name: 'Guard Standard', edition: 0,
        text: '把分散在各站台的帳號、登入方式與資料出口，收回組織層統一管理。',
        points: ['SAML 單一登入與 SCIM 自動佈建', '多組驗證政策與外部使用者政策', 'data security policy 六個控制項', 'shadow IT 探索，稽核紀錄保存 365 天'],
        stat: { label: 'service account 上限', value: '250 個' },
      },
      {
        role: '資料分類、偵測與應變', name: 'Guard Premium', edition: 1,
        text: '在 Standard 之上，找出敏感資料、標上等級、依等級管控，並偵測異常行為。',
        points: ['資料分類與自動分類規則', '內容掃描、Findings 與遮蔽', '使用者活動偵測與警示', '警示送到 Slack、Microsoft Teams 與 SIEM'],
        stat: { label: 'service account 上限', value: '1,000 個' },
      },
    ],
    compare: {
      title: 'Guard Standard 與 Guard Premium 功能對照',
      note: 'service account 的 1,000 個上限依原廠 Guard Premium 產品頁；Premium 的資料分類適用 Jira、Jira Service Management 與 Confluence，內容掃描適用 Jira 與 Confluence。',
      groups: [
        { label: '身分與存取', rows: [
          ['SAML 單一登入', true, true],
          ['SCIM 使用者佈建', true, true],
          ['多組驗證政策', true, true],
          ['固定工作階段時間、API token 有效期上限', true, true],
          ['外部使用者安全政策', true, true],
          ['行動裝置 app 政策，支援 Microsoft Intune', true, true],
          ['service account 上限', '250 個', '1,000 個'],
        ] },
        { label: '資料出口', rows: [
          ['data security policy 六個控制項', true, true],
          ['政策的例外範圍', '空間、app', '空間、app、分類等級'],
        ] },
        { label: '資料分類與敏感資料', rows: [
          ['分類等級與手動分類', false, true],
          ['自動分類規則、重新分類控管', false, true],
          ['即時內容掃描與自訂偵測', false, true],
          ['全站掃描、附件掃描、Findings', false, true],
          ['遮蔽與 information protection policy', false, true],
          ['Rovo Chat 與 connector 的敏感資料防護', false, true],
        ] },
        { label: '偵測與回應', rows: [
          ['使用者活動偵測與警示', false, true],
          ['警示送到 Slack、Microsoft Teams、SIEM', false, true],
          ['內容掃描警示觸發 Automation', false, '需搭配 Jira、Confluence 的 Premium 或 Enterprise 方案'],
        ] },
        { label: '可視性與稽核', rows: [
          ['shadow IT 探索', true, true],
          ['組織稽核紀錄，保存 365 天', true, true],
          ['Jira、JSM、Confluence 的管理操作紀錄', '需搭配產品的 Premium 方案', true],
          ['Jira、JSM、Confluence 的使用者活動紀錄', false, true],
          ['稽核紀錄 webhook，每個組織最多 3 個', false, true],
        ] },
      ],
    },
    guide: {
      title: '逐項功能說明',
      intro: '每一項功能各有一篇管理員指南，附後台畫面、限制與常見誤解。',
      items: [
        { label: '帳號', desc: '網域驗證、單一登入與 SCIM', plan: 'Standard', path: 'blog/atlassian-guard-guide-3-sso-scim/', track: 'Guard 產品頁：管理員指南 帳號篇' },
        { label: '驗證政策', desc: '不同身分套用不同的登入規則', plan: 'Standard', path: 'blog/atlassian-guard-guide-4-authentication-policies/', track: 'Guard 產品頁：管理員指南 驗證政策篇' },
        { label: '憑證與裝置', desc: 'API token、service account 與行動裝置', plan: 'Standard', path: 'blog/atlassian-guard-guide-5-tokens-service-accounts-mobile/', track: 'Guard 產品頁：管理員指南 憑證與裝置篇' },
        { label: '資料出口', desc: 'data security policy 的六個控制項', plan: 'Standard', path: 'blog/atlassian-guard-guide-6-data-security-policy/', track: 'Guard 產品頁：管理員指南 資料出口篇' },
        { label: '可視性', desc: 'shadow IT 與稽核紀錄', plan: 'Standard', path: 'blog/atlassian-guard-guide-7-shadow-it-audit-log/', track: 'Guard 產品頁：管理員指南 可視性篇' },
        { label: '資料分類與 DLP', desc: '找出、標示、遮蔽敏感資料', plan: 'Premium', path: 'blog/atlassian-guard-guide-8-classification-dlp/', track: 'Guard 產品頁：管理員指南 資料分類與 DLP篇' },
        { label: '偵測', desc: 'Guard Detect 的異常行為偵測', plan: 'Premium', path: 'blog/atlassian-guard-guide-9-guard-detect/', track: 'Guard 產品頁：管理員指南 偵測篇' },
      ],
    },
    billing: {
      title: '計費人數怎麼算',
      intro: 'Guard 以整個組織為單位訂閱，採累進級距，人數越多，後段的單價越低。Standard 與 Premium 的計費人數算法不同，估價前要先分開盤點。',
      cols: [
        { name: 'Guard Standard', rows: [
          ['計費', '能存取任一支援產品的受管理帳號，加上外部使用者，每人只算一次。'],
          ['不計費', '只透過入口網站提單的 Jira Service Management 客戶、non-billable policy 內的帳號。'],
          ['已內含', 'Cloud Enterprise，以及 Teamwork Collection 的 Premium 與 Enterprise。'],
        ] },
        { name: 'Guard Premium', rows: [
          ['計費', '能存取至少一個 Jira 或 Confluence 的帳號，每人只算一次。'],
          ['不計費', '只使用 Jira Service Management 或 Jira Product Discovery 的帳號。'],
          ['補差額', '已由 Guard Standard 或 Cloud Enterprise 涵蓋的使用者，只收兩個方案的價差。'],
        ] },
      ],
      notes: [
        '使用 Free 方案產品的受管理帳號也會計費。',
        '外部使用者預設計入 Standard，可改為不計費，但無法要求單一登入。',
        '年繳依人數級距收固定年費，原廠標示最多省 17%。',
        '提供 30 天試用；取消訂閱後，既有的 data security policy 仍會執行，但無法編輯。',
      ],
      links: [
        { label: '選版與計費完整說明', path: 'blog/atlassian-guard-guide-2-plans-billing/', track: 'Guard 產品頁：選版與計費篇' },
        { label: '三層防護各有哪些功能', path: 'blog/atlassian-guard-guide-1-three-layers/', track: 'Guard 產品頁：三層防護篇' },
        { label: '試算 Atlassian Guard 費用', path: 'pricing-calculator/?from=guard', track: '費用試算（Guard 產品頁：方案比較）' },
      ],
    },
    footnote: '功能歸屬與計費規則依原廠支援文件、定價頁與授權說明整理（2026 年 12 月），金額為美元、未稅，正式報價以原廠報價單為準。',
  },

  // ── 使用範例：who 是對象、title 是情境、text 是怎麼用 ──
  examples: [
    { who: "IT 管理員", title: "統一登入與帳號生命週期", text: "強制單一登入，員工到職、離職時由 IdP 自動建立或停用帳號。" },
    { who: "資安團隊", title: "偵測可疑行為並回應", text: "大量匯出、異常登入等行為會觸發告警，可以直接在告警裡調查並採取處置。" },
    { who: "法遵與稽核", title: "資料分級與稽核記錄", text: "為頁面與工作項目標上機密等級，限制分享與匯出，並保留完整的管理稽核記錄。" },
  ],
};
