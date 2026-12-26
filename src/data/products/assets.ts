// Assets 產品頁（/products/assets/）的全部內容。改這個檔案只會影響這一頁。
// 版型在 src/pages/products/[key].astro（所有產品共用同一套結構）。
// 圖片放在 src/assets/product-media/assets/（取自原廠 Assets 頁面），功能圖示在同資料夾的 caps/。
export default {
  // ── 頁首與「核心功能」四格 ──
  key: 'assets', icon: 'assets', tone: 'teamwork', name: 'Assets', category: '業務物件與資產管理',
    seoTitle: 'Assets｜Atlassian 資產與業務物件管理：功能介紹與 F1 車隊案例',
    headline: '把組織營運仰賴的一切，集中到同一個地方管理',
    description: 'Assets 可以為組織仰賴的任何東西建立模型，例如產品、服務、合約、設備與軟體授權，並與 Jira、Jira Service Management、Confluence 裡的工作相連，也能直接交給 AI 與自動化使用。',
    features: [
      { title: '在工作情境中看到物件', text: '各團隊都有一份有結構、彼此相連的紀錄，由負責那份工作的人自己建立。' },
      { title: '一份可信、相連的資料', text: '分散的紀錄集中成相連的物件，改一次，所有引用的地方同步更新。' },
      { title: '現成範本', text: '從預先建好的 schema 開始，不必從空白畫面設計資料結構。' },
      { title: '第一天就能搭配 AI 與自動化', text: '物件進入 Teamwork Graph，Rovo 的回答有依據，物件一變動自動化就接手。' },
    ],
    link: { label: '專人諮詢，了解 Assets 導入方式', href: 'https://gotica.io/jira_contact' },

  // ── 圖片：hero 是頁首大圖；groups 的 key 對應下方 overview.groups 的 key ──
  media: {
    // framed: true 表示圖片本身已有背景設計，版面不再加色塊底
    framed: true,
    hero: "hero.webp",
    // heroWide: true 表示頁首大圖改放在文字下方、佔滿整個版面寬度（圖片為去背圖，不加外框與陰影）
    heroWide: true,
    groups: {"context": "context.webp", "connected": "connected.webp", "templates": "templates.webp", "ai": "ai.webp"} as Record<string, string>,
  },

  // ── 相關文章：文章的 tags 有包含下列任一個，就會出現在本頁的「相關案例與文章」──
  relatedTags: ["Assets", "資產管理", "CMDB"],

  // ── 功能介紹（依原廠產品頁的架構，以繁體中文重新撰寫）──
  overview: {
    tone: 'teamwork',
    id: 'assets-features', eyebrow: 'Connected, intelligent, intuitive', title: 'Assets 可以做到的事',
    intro: '行銷、業務、法務、財務、工程與 IT 仰賴的東西，往往散落在不同工具、試算表與清冊裡。Assets 讓每個團隊都有一份相連的紀錄。',
    sourceLabel: 'Assets 官方網站',
    source: 'https://www.atlassian.com/platform/platform-apps/assets',
    groups: [
      {
        key: 'context', label: '在工作情境中看到物件', en: 'Surface objects in context',
        summary: '物件不是另外開一個系統查，而是出現在團隊正在處理的工作旁邊。',
        items: [
          { title: '每個團隊都有自己的紀錄', text: '行銷、業務、法務、財務、工程與 IT，都能為自己仰賴的東西建立有結構的紀錄。' },
          { title: '由負責工作的人建立', text: '最貼近工作的團隊可以用範本與匯入自己建好，不必先向管理員提出需求。' },
        ],
      },
      {
        key: 'connected', label: '一份可信、相連的資料', en: 'One trusted, connected view',
        summary: '把分散的紀錄集中成彼此相連的物件，而不是再多一份複本。',
        items: [
          { title: '改一次，處處更新', text: '物件更新之後，Jira、Service Collection 與 Teamwork Collection 裡所有引用它的地方都會是最新的內容。' },
          { title: '看得到物件之間的關係', text: '用關聯圖檢視一個物件連到哪些物件，例如一個底盤連到哪些零件與車隊。' },
        ],
      },
      {
        key: 'templates', label: '現成範本', en: 'Ready to use templates',
        summary: '從預先建好的 schema 開始，再依團隊的做法調整。',
        items: [
          { title: 'Assets Common Data Model', text: '原廠提供一組彼此相連、依最佳實務設計的資料結構。依原廠文件，目前只開放給參加 Beta 計畫的客戶。' },
          { title: '保留調整的彈性', text: '範本只是起點，物件類型、屬性與關聯都可以依組織的需要擴充。' },
        ],
      },
      {
        key: 'ai', label: '第一天就能搭配 AI 與自動化', en: 'Ready for AI & automation',
        summary: 'Assets 的物件會進入 Teamwork Graph，成為 AI 回答問題時的依據。',
        items: [
          { title: '用自然語言問業務物件', text: '例如問 Rovo「接下來兩週有哪些零件需要測試」，得到附上來源紀錄的答案。' },
          { title: '物件一變動，自動化就接手', text: '物件或屬性改變的當下，就能觸發後續的工作。' },
        ],
      },
    ],
    enterprise: {
      title: '已包含在你現有的方案裡',
      text: 'Assets 包含在 Service Collection、Jira 與 Teamwork Collection 的付費雲端方案中，每個方案附有物件額度，並以整個組織合併計算。用量可以隨時在 Atlassian Administration 查看。',
      items: ['Jira：每個組織 1,000 個物件', 'Teamwork Collection：每個組織 5,000 個物件', 'Service Collection Standard：5,000 個物件', 'Service Collection Premium：50,000 個物件', 'Service Collection Enterprise：500,000 個物件', '超過額度：每個物件每月 US$0.02'],
    },
    integrations: '額度依原廠授權頁面於 2026 年 12 月的說明。Jira 與 Teamwork Collection 目前先開放給單一站台的 Standard 與 Premium 組織，多站台組織後續開放。接近額度前會收到通知，可以升級方案、預購物件或依用量付費。',
  },

  // ── 功能一覽：左邊點功能，右邊顯示說明。key 對應 caps/ 資料夾的圖示檔名 ──
  caps: {
    tab: '九項功能',
    eyebrow: 'Everything you need', title: '為業務建立模型需要的九項功能',
    intro: '點選任一項功能，看它在做什麼、實際怎麼用。',
    footnote: '功能說明依原廠產品頁與說明文件整理，實際可用功能依方案而異。',
    items: [
      { key: 'templates', title: '範本', en: 'Templates', lead: '用現成的 schema 快速開始，再依團隊的工作方式調整。', points: [
        '建立 schema 時可以選擇範本，也可以從空白的 schema 開始；這個動作需要 Jira 管理員權限。',
        'Assets Common Data Model 是一組可直接使用的系統 schema，包含人員、地理位置、外部組織與硬體。',
        '系統 schema 不能刪除或改名，但可以加上自訂的屬性與物件類型。',
        '依原廠文件，Common Data Model 目前只開放給參加 Beta 計畫的客戶。',
      ], source: 'https://support.atlassian.com/assets/docs/what-is-the-assets-common-data-model/' },
      { key: 'custom-objects', title: '自訂物件', en: 'Custom objects', lead: '為任何東西建立模型，並設定對你重要的屬性與關聯。', points: [
        '資料模型由 schema、物件類型、物件、屬性、關聯、狀態與圖示組成，Jira 與 Jira Service Management 都能使用。',
        '屬性類型分成八大類，包含一般型別、物件、使用者、群組、專案、狀態與 Bitbucket repository。',
        '一般型別涵蓋文字、整數、小數、布林、日期、網址、電子郵件、下拉選項與 IP 位址等。',
        '計算用量時，一個物件就是一筆你在追蹤的東西；屬性與關聯不另外計數，schema 也不計費。',
      ], source: 'https://support.atlassian.com/assets/docs/attribute-types/' },
      { key: 'graph', title: '物件關聯與關聯圖', en: 'Object references and Graph View', lead: '看出所有東西如何相連，並沿著關聯一路查下去。', points: [
        '關聯透過屬性把兩個物件連起來，分成向外與向內兩個方向。',
        '每個關聯可以帶有類型，例如相依（Dependency）、連結（Link）、被取代（Replaced by）。',
        '可以用物件與 schema 的關聯圖查看彼此如何相連，從一個物件向外追蹤相依關係。',
      ], source: 'https://support.atlassian.com/assets/docs/what-is-a-reference/' },
      { key: 'live-links', title: 'Jira 與 Confluence 即時連結', en: 'Live links in Jira and Confluence', lead: '在工作項目與頁面中引用物件，物件改一次，所有引用處同步更新。', points: [
        'Jira：由管理員建立「Assets objects」自訂欄位，可以用 AQL 限定可選的範圍，一個欄位最多存放 200 個物件。',
        'Confluence：在頁面或 live doc 輸入「/」選擇 Assets 巨集，插入物件表格，並指定 schema、AQL 條件與要顯示的欄位。',
        '表格可以顯示關聯物件的屬性；檢視者沒有權限的物件會顯示為空白或 Unknown。',
        '依原廠文件，沒有 Premium 授權的使用者無法插入或更新 Assets 巨集。',
      ], source: 'https://support.atlassian.com/assets/docs/display-your-assets-data-on-a-confluence-page/' },
      { key: 'automation', title: '自動化', en: 'Automation', lead: '物件或屬性一變動，就觸發後續的工作。', points: [
        '觸發條件有兩種：物件被建立、更新或刪除，以及屬性值變更。',
        '動作包含建立物件、編輯物件、編輯 Assets 欄位屬性，以及用 AQL 查詢物件（一次最多 100 個）。',
        'AQL 分支可以對查詢到的物件逐一執行動作，一次最多 50 個。',
        '原廠文件對適用產品的標示不一致：自動化文件標為僅限 Jira Service Management，Assets 文件則列為 Jira 與 Teamwork Collection 也可使用，導入前建議先在自己的站台確認。',
      ], source: 'https://support.atlassian.com/cloud-automation/docs/jira-automation-triggers/' },
      { key: 'rovo', title: 'Rovo 與 AI', en: 'Rovo and AI', lead: '用自然語言搜尋與提問，答案會附上引用的紀錄。', points: [
        'Assets 的紀錄會成為 Teamwork Graph 的節點，Rovo 與已連接的 Agent 回答時會附上依據的紀錄。',
        'Rovo Search 可以搜尋 Assets 物件，並依 schema 與物件類型篩選。',
        'Rovo Chat 有「Search Assets data」技能，會把問題轉成 AQL 查詢；也可以在 Rovo Studio 的 Agent 上啟用，並限定可查的 schema。',
        '回答遵守既有權限，不會讓使用者看到原本看不到的資料。依原廠 2026 年 5 月的說明，Assets 資料在 Rovo 中為唯讀。',
      ], source: 'https://community.atlassian.com/forums/Atlassian-AI-Rovo-articles/Your-Assets-data-at-your-fingertips-with-Rovo/ba-p/3241671' },
      { key: 'mcp-cli', title: 'MCP 與 CLI 存取', en: 'MCP and CLI access', lead: '任何已連接的 Agent 都能依據你的物件進行推理。', points: [
        'Atlassian MCP server 提供一組讀取 Assets 的工具，共 13 個，例如搜尋物件、用 AQL 查詢物件、列出 schema。',
        '支援 OAuth 2.1 或 API token 驗證；目前文件列出的 Assets 工具都是讀取用途。',
        'Teamwork Graph CLI 是原廠的官方命令列工具，可以用 AQL 查詢 Assets 的物件、schema 與物件類型。',
        'Claude Code、Codex、Gemini、Cursor 等 Agent 都可以透過 CLI 取用這些資料。',
      ], source: 'https://support.atlassian.com/atlassian-ai-gateway/docs/supported-tools/' },
      { key: 'import', title: '匯入與整合', en: 'Import and integrations', lead: '從 CSV、JSON、SQL 與 30 多種轉接器把資料帶進來。', points: [
        '內建匯入支援 CSV 與 JSON，也可以透過 Imports REST API 寫入；匯入結構可以自動建立物件類型與屬性。',
        'SQL 與各種轉接器屬於 Data Manager，資料來源包含 SQL 與 ODBC、Active Directory、Entra ID、Intune、Jamf、ServiceNow、Lansweeper 等。',
        '依原廠文件，Data Manager 包含在 Service Collection Premium 與 Enterprise 方案中。',
        'Data Manager 與 Assets Discovery 目前標示為 Jira Service Management 與 Service Collection 專屬，只有 Jira 或 Teamwork Collection 的組織不適用。',
      ], source: 'https://support.atlassian.com/assets/docs/learn-about-adapters/' },
      { key: 'reporting', title: '報表', en: 'Reporting', lead: '監控資料的正確性、負責人、生命週期與風險。', points: [
        'Assets 儀表板提供長條圖、折線圖、環圈圖與表格。',
        '可用的指標包含物件數量、連結到物件的工作項目、屬性彙總，以及兩個屬性的交叉分析。',
        'Atlassian Analytics 另有現成的 Assets 報表儀表板範本。',
        'Assets 儀表板目前標示為 Jira Service Management 與 Service Collection 專屬；各版本是否包含，原廠文件的說法不一，導入前建議先確認。',
      ], source: 'https://support.atlassian.com/assets/docs/about-charts-in-assets-dashboards/' },
    ] as { key: string; title: string; en: string; lead: string; points: string[]; source?: string }[],
  },

  // ── 使用範例：以原廠公開的 Atlassian Williams F1 Team 案例為主 ──
  examplesHead: {
    tab: 'F1 車隊案例',
    eyebrow: 'Atlassian Williams F1 Team',
    title: 'F1 車隊怎麼用 Assets 管理賽車',
    intro: 'Atlassian Williams F1 Team 是一支 1,200 人的車隊，要管理設計、測試與製造賽車用到的大量零件、工具與系統。他們用 Assets 搭配 Jira Service Management，建立從車庫到賽道的單一資料來源。',
    sourceNote: '案例內容依原廠 2026 年 8 月 5 日發表的文章整理。',
    source: 'https://www.atlassian.com/blog/jira-service-management/how-atlassian-williams-f1-team-manages-assets',
    sourceCta: '閱讀原廠案例全文（英文）',
  },
  examples: [
    { who: "賽道現場團隊", title: "回報零件故障，資料自動帶出", text: "車隊在 Assets 追蹤超過 35 萬個零件。賽車每次上場後發現的故障，會開成 Jira Service Management 的工單；選取對應的零件後，3D 圖、組裝圖、設計者與發行紀錄等資料隨即可查，從故障發生到修復完成都能追溯。" },
    { who: "材料科學團隊", title: "機台預約與停機時間", text: "車隊另外把 1,700 多台工廠機台同步到 Assets。預約機台的工單加上機台欄位與起訖日期，再用自行開發的 Forge 應用程式以行事曆呈現，避免重複預約，也看得出停機的影響。" },
    { who: "測試與驗證團隊", title: "同一套模型直接沿用", text: "幾週後，測試與驗證團隊提出同樣的預約需求。因為資產已經同步進來，幾乎相同的模型就能套用，不必另建系統，也沒有增加費用或技術債。" },
  ],
  tips: {
    title: '車隊給導入團隊的四個建議',
    items: [
      { title: '從你在意的東西開始', text: '先問組織裡大家最常談論的是什麼。車隊的答案是零件、機台、比賽與測試，這些就是最先放進 Assets 的物件。' },
      { title: '建立資料同步', text: '把來源資料同步進 Assets 是最費力的一段。API 已公開可用，車隊的產品負責人不是軟體工程師出身，也自己寫了多個整合。' },
      { title: '把物件放進既有流程', text: '不必改變團隊的工作方式，只要在原本就會碰到這些物件的流程裡加上資產欄位，脈絡就會隨著工作累積。' },
      { title: '把資料開放出去', text: '與 ERP、PLM、設計系統等其他系統的資料相接，並透過 API、分析工具或 Rovo 呈現，是車隊認為價值成長最快的階段。' },
    ],
  },
};
