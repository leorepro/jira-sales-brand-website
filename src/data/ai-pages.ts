// AI 專區（/ai/ 與 /ai/<key>/）的內容。內容依 Atlassian 官方 AI 選單底下各頁面的架構，以繁體中文重新撰寫；FAQ 取自原廠頁面。
// 版型：總覽在 src/pages/ai/index.astro，各主題頁在 src/pages/ai/[key].astro。導覽列的 AI 下拉選單也用這份清單。
export type AiPage = {
  key: string;
  group: 'platform' | 'ecosystem'; // 總覽頁的分組：AI 平台 / AI 生態系
  icon?: string; // src/assets/products/<icon>.svg
  title: string;
  tagline: string; // 選單與卡片上的一句話
  seoTitle: string;
  headline: string;
  lede: string;
  official: string;
  sections: { eyebrow: string; title: string; intro?: string; items: { title: string; text: string }[] }[];
  faq: { q: string; a: string }[];
  // 延伸閱讀：鈦坦科技的專題網站或站內頁
  more?: { title: string; label: string; href?: string; path?: string }[];
};

export const aiPages: AiPage[] = [
  {
    key: 'rovo',
    group: 'platform',
    icon: 'rovo',
    title: 'Rovo',
    tagline: '懂你公司的 AI',
    seoTitle: 'Rovo：懂你公司的企業 AI，搜尋、對話與 Agent',
    headline: 'Rovo：懂你公司的 AI',
    lede: 'Rovo 以團隊累積的知識為基礎，提供搜尋、對話與 Agent。不論是把待辦分派給合適的 Agent，或是規劃下一檔行銷活動，Rovo 都能把你需要的資訊找出來，協助你走下一步。',
    official: 'https://www.atlassian.com/software/rovo',
    sections: [
      {
        eyebrow: 'Works everywhere', title: 'Rovo 在你工作的地方都能用',
        intro: '在 Atlassian 應用程式、瀏覽器擴充功能，以及其他工作的地方都能使用 Rovo。',
        items: [
          { title: 'Atlassian 應用程式內', text: '在 Jira、Confluence 等產品裡直接使用。' },
          { title: '桌面與行動裝置', text: '提供桌面版與行動版應用程式。' },
          { title: '瀏覽器擴充功能', text: '可從 Chrome 線上應用程式商店安裝。' },
          { title: '透過 MCP', text: '把 Atlassian 的脈絡帶進其他 AI 工具。' },
          { title: '命令列', text: '開發者可以在終端機使用 Rovo Dev。' },
          { title: '連接第三方 SaaS', text: '搜尋與對話可以涵蓋你常用的 SaaS 應用程式資料。' },
        ],
      },
      {
        eyebrow: 'Trust', title: '團隊可以信任的 AI',
        items: [
          { title: '負責任的設計', text: 'Atlassian 的「負責任技術原則」引導每一項 AI 體驗的設計與推出。' },
          { title: '建立在既有的安全基礎上', text: 'Rovo 建立在你已經熟悉的同一套安全、隱私與合規基礎上。' },
          { title: '由你的政策治理', text: '你的政策決定 Rovo 如何為團隊運作，控制權始終在你手上。' },
        ],
      },
    ],
    faq: [
      { q: '誰可以使用 Rovo？', a: 'Rovo 提供給使用 Jira、Confluence、Service Collection 或 Teamwork Collection 的 Standard、Premium、Enterprise 雲端方案的客戶，以及 Loom 的 Business + AI 與 Enterprise 方案。' },
      { q: 'Rovo credits 是什麼？', a: 'Rovo credits 是 Atlassian 衡量 AI 用量，以及取用 Teamwork Graph 強化脈絡的計量單位。使用的點數取決於使用者或 Agent 與 AI 功能互動的複雜程度。' },
      { q: '一定要啟用 AI 才能用 Rovo 嗎？', a: 'Standard、Premium 與 Enterprise 方案的所有應用程式（包含 Rovo）都會自動啟用 AI。如果組織還沒準備好，組織管理員可以停用。' },
      { q: '我們還在用 Data Center，可以用 Rovo 嗎？', a: '要完整使用 Rovo 的 AI 功能（Search、Chat、Agents 與 Studio），需要 Atlassian Cloud 的 Standard、Premium 或 Enterprise 方案。' },
      { q: 'Rovo 如何保護我的資料？', a: '除了 Atlassian 與 LLM 供應商之間的限制性政策，這些功能也持續遵循各產品既有的安全做法。Rovo 已完成 SOC 2 與 ISO 27001 的外部評估與合規認證。' },
      { q: '哪裡可以了解 Atlassian 的負責任技術做法？', a: 'Atlassian 在打造、部署與使用 AI 時，遵循「負責任技術原則」，重點是透明、信任、當責、以人為本與團隊合作。' },
    ],
    more: [
      { title: 'Atlassian Rovo 企業 AI 專題網站', label: '前往專題網站', href: 'https://rovo.titansoft.com.sg/' },
      { title: 'Rovo 實戰課程', label: '看課程內容', href: 'https://rovodev.tw/' },
      { title: 'Atlassian 用量計費（UBP）與 Rovo credits 公告', label: '看公告', path: 'news/atlassian-usage-based-pricing/' },
    ],
  },
  {
    key: 'teamwork-graph',
    group: 'platform',
    title: 'Teamwork Graph',
    tagline: '在哪裡工作都有脈絡',
    seoTitle: 'Teamwork Graph：讓 AI 帶著組織脈絡工作的關聯圖層',
    headline: 'Teamwork Graph：工作如何完成的活地圖',
    lede: '連結資料、描繪出你獨有的業務脈絡，讓 AI 不論在哪裡工作都更聰明、更有效率。Teamwork Graph 是智慧型組織的脈絡層。',
    official: 'https://www.atlassian.com/platform/teamwork-graph',
    sections: [
      {
        eyebrow: 'Why', title: '讓 AI 專注在重要的事',
        items: [
          { title: '更有意義的回答', text: 'Atlassian 平台位在規劃、建置、交付、支援、分析與迭代等關鍵流程的中心，因此 Teamwork Graph 了解對你的組織最相關、最豐富的脈絡。' },
          { title: '每天都更聰明', text: 'Teamwork Graph 了解你的業務如何運作，讓 AI 隨著時間更聰明，成本也更低。' },
          { title: '可信任、受治理的脈絡', text: '從 Claude 到 Copilot，把共用的脈絡帶進團隊使用的任何 AI 工具，並沿用既有來源的權限。' },
        ],
      },
      {
        eyebrow: 'How', title: '讓 Agent 與團隊站在同一頁',
        items: [
          { title: '統整資料', text: '把工作項目、頁面、想法、服務請求、專案等，跨整個工具組合統整起來。' },
          { title: '描繪脈絡', text: '自動建立資料與資料點之間關係的地圖，背後是 20 多年的團隊協作研究。' },
          { title: '強化 AI', text: '用更豐富的脈絡，讓任何 AI 更有效率、更貼近你的組織。' },
          { title: '脈絡隨工作成長', text: '以團隊每天的行為為基礎，脈絡一天比一天豐富。' },
        ],
      },
      {
        eyebrow: 'Where', title: '把脈絡帶給 Agent，不論在哪裡工作',
        items: [
          { title: '瀏覽器與桌面的 Agent', text: '把常用的 Agent 連到 Teamwork Graph，不必切換分頁，就能取得所有已整合工作應用程式的業務脈絡。' },
          { title: '終端機裡的 Agent', text: '在終端機分析大量日誌、潤飾 Release Notes、除錯複雜的程式碼，並帶著 Atlassian 與其他工具鏈的關聯洞察。' },
        ],
      },
    ],
    faq: [
      { q: 'Teamwork Graph 是什麼？', a: 'Teamwork Graph 把知識、人、決策與彼此的關係連在一起，是讓 AI 與 Agent 取得組織脈絡的圖層。' },
      { q: 'Teamwork Graph 的資料從哪裡來？', a: '除了 Atlassian 產品，也可以透過預先建好的 Teamwork Graph 連接器，或自行建立連接器，把其他工具的資料帶進來。' },
      { q: '把脈絡帶到其他 AI 工具時，權限怎麼處理？', a: 'Teamwork Graph 會沿用並執行既有資料來源帶過來的權限。' },
    ],
    more: [
      { title: 'Teamwork Graph CLI：鈦坦科技打造的命令列工具', label: '前往專題網站', href: 'https://twgcli.com/' },
      { title: 'Rovo 如何用 Teamwork Graph 重建企業知識管理', label: '閱讀文章', path: 'blog/rovo-teamwork-graph-knowledge-management/' },
    ],
  },
  {
    key: 'trust',
    group: 'platform',
    title: 'AI 安全與信任',
    tagline: 'Rovo 如何使用與保護資料',
    seoTitle: 'Atlassian AI 安全與信任：Rovo 如何使用與保護你的資料',
    headline: '負責任打造的 AI',
    lede: 'Rovo 的設計與部署都遵循 Atlassian 的「負責任技術原則」。導入 AI 之前最常被問到的資料、模型與權限問題，這裡整理原廠的說明。',
    official: 'https://www.atlassian.com/trust/ai',
    sections: [
      {
        eyebrow: 'Principles', title: '三個重點',
        items: [
          { title: '控制權在你手上', text: '透過資料政策與控管防止濫用，並限制 LLM 供應商儲存你的輸入與輸出，或用來訓練模型。' },
          { title: '資料保持安全', text: '沿用 Atlassian 雲端平台完整的安全做法與隱私政策，保護資料的完整性。' },
          { title: '落實使用政策', text: '在整個組織加速關鍵業務流程，同時不犧牲機密性。' },
        ],
      },
    ],
    faq: [
      { q: 'Rovo 使用哪些 LLM？', a: 'Rovo 結合開源、自行託管的模型與第三方託管的模型。開放模型包含 Gemma、GPT-oss、Llama、Nemotron 系列；第三方託管的 LLM 包含 OpenAI 的 GPT 系列、Anthropic 的 Claude 系列與 Google 的 Gemini 系列。' },
      { q: 'LLM 供應商會儲存客戶資料嗎？', a: '不會。Atlassian 的 LLM 供應商都不會儲存你送出的資料或收到的回應。' },
      { q: 'Atlassian 會把客戶資料送去訓練 LLM 嗎？', a: '你送出的資料與從 Rovo 收到的回應，不會提供給第三方託管的 LLM 供應商用來訓練或改善他們的服務。' },
      { q: '可以限制使用哪些 LLM 供應商嗎？', a: '預設情況下，Rovo 會在 Atlassian 託管與第三方的模型之間動態路由。符合資格的客戶可以選擇只使用 Atlassian 託管的 LLM。' },
      { q: '組織還沒準備好，可以關閉 AI 功能嗎？', a: 'Rovo 應用程式是 Atlassian 雲端平台的核心部分，無法移除；但組織管理員可以管理（啟用或停用）各 Atlassian 應用程式的 Rovo AI 功能。Rovo Search、Studio 與 Bookmarks 屬於平台的一部分，會維持開啟。' },
      { q: 'Rovo 會遵守既有的權限嗎？', a: '會。Rovo 在每項功能中都遵守既有權限，使用者無法根據自己沒有存取權的資源產生內容；兩位使用者可能因為可存取的內容不同而得到不同結果。' },
      { q: 'Rovo 支援資料落地（Data residency）嗎？', a: '支援。開啟 Rovo 的資料落地後，範圍內的應用程式資料會儲存在你選擇的區域。' },
      { q: 'Rovo 通過哪些合規認證？', a: 'Rovo 已完成 SOC 2、ISO 42001 與 ISO 27001 的外部評估與合規認證，Atlassian 的 AI 功能也會持續納入年度合規稽核。' },
      { q: '第三方連接器預設會開啟嗎？', a: '由管理員管理的連接器預設不會開啟，組織管理員必須逐一手動連接各個第三方應用程式，而且這些連接器會遵守既有的使用者權限。' },
      { q: 'Rovo Agent 如何受到控管？', a: 'Rovo Agent 只能存取並操作使用者本人已有權限檢視或修改的資訊。' },
    ],
    more: [
      { title: 'Atlassian Trust Center 重點說明', label: '看重點說明', path: 'trust/' },
      { title: '導入 AI 之前：Atlassian 管理員的安全檢查清單', label: '閱讀文章', path: 'blog/atlassian-admin-ai-security-checklist/' },
      { title: 'Atlassian Guard 資安指南', label: '前往專題網站', href: 'https://atlassianguard.com/' },
    ],
  },
  {
    key: 'connectors',
    group: 'ecosystem',
    title: 'Teamwork Graph 連接器',
    tagline: '把知識來源集中起來',
    seoTitle: 'Teamwork Graph 連接器：把常用 SaaS 的資料帶進 Rovo',
    headline: '用 Rovo 把知識來源集中起來',
    lede: '連接你常用的 SaaS 應用程式，讓企業搜尋更順暢。在同一個地方得到有脈絡、個人化，並且遵守權限的結果。',
    official: 'https://www.atlassian.com/software/rovo/connectors',
    sections: [
      {
        eyebrow: 'Examples', title: '連接之後可以做到的事',
        items: [
          { title: 'Google Drive', text: '從 Google Drive 的文件取得洞察與答案。' },
          { title: 'GitHub', text: '把 GitHub 的脈絡帶進 Rovo，軟體團隊更快找到、理解並處理實作工作。' },
          { title: 'Figma', text: '立即取用 Design 與 FigJam 檔案。' },
          { title: 'Gmail 與 Google Calendar', text: '讓信件與會議細節能和公司知識一起被搜尋。' },
          { title: 'HubSpot', text: '把 CRM 資料與公司其他知識統整在一起。' },
          { title: '自訂網站', text: '把自家網站的內容帶進搜尋結果。' },
        ],
      },
    ],
    faq: [
      { q: '連接器預設會開啟嗎？', a: '由管理員管理的連接器預設不會開啟，需要組織管理員逐一手動連接各個第三方應用程式。' },
      { q: '連接後，每個人都看得到所有資料嗎？', a: '不會。連接器會遵守既有的使用者權限，搜尋結果只包含使用者本來就有權限看到的內容。' },
      { q: '沒有現成連接器的工具怎麼辦？', a: '除了預先建好的連接器，也可以自行建立連接器，把資料帶進 Teamwork Graph。' },
    ],
  },
  {
    key: 'mcp',
    group: 'ecosystem',
    title: 'Atlassian MCP',
    tagline: '把 Atlassian 帶進你的 AI 工具',
    seoTitle: 'Atlassian MCP Server：把 Jira、Confluence 的脈絡帶進 Claude、ChatGPT 與 IDE',
    headline: '你的 AI 應該懂得更多',
    lede: 'Atlassian 的 MCP Server 把你的 AI 連到團隊的工作與知識，讓每個回答與動作都有脈絡依據，不必切換應用程式就能把事情做完。',
    official: 'https://www.atlassian.com/platform/mcp',
    sections: [
      {
        eyebrow: 'Stay in flow', title: '留在原本的工作流程裡',
        items: [
          { title: '更聰明的輸出', text: '依據人、專案與程式碼之間的脈絡，帶著全貌做決定。' },
          { title: '需要時就有脈絡', text: '在你工作的地方，取用合適的工具與所有 Atlassian 資訊。' },
          { title: '工具自動保持最新', text: '連接一次，之後推出的更新會自動同步到你的 AI 應用程式。' },
        ],
      },
      {
        eyebrow: 'Clients', title: '一鍵連到常用的 AI 工具',
        intro: '可以加到 ChatGPT、Claude、Cursor 與 VS Code 等 AI 用戶端。',
        items: [
          { title: 'ChatGPT', text: '在對話中取用 Atlassian 的工作脈絡。' },
          { title: 'Claude', text: '讓 Claude 讀取並操作 Jira、Confluence 的內容。' },
          { title: 'Cursor', text: '在編輯器裡帶著工作項目與文件的脈絡寫程式。' },
          { title: 'VS Code', text: '不離開 IDE 就能查詢與更新工作。' },
        ],
      },
      {
        eyebrow: 'Governance', title: '安全、受治理的存取',
        intro: '給團隊需要的脈絡，同時有足以向資安單位交代的控管。',
        items: [
          { title: '權限', text: '選擇 MCP 可以讀取、寫入與刪除的範圍。' },
          { title: '資料政策', text: '依站台、空間或分類，允許或封鎖 AI 存取。' },
          { title: '受管理的驗證', text: '透過你自己的 IdP 與 SSO 控制存取。' },
        ],
      },
    ],
    faq: [
      { q: 'Atlassian MCP Server 是什麼？', a: '它把 AI 助理連到團隊在 Atlassian 的工作與知識，讓 AI 的回答與動作都以實際脈絡為依據。' },
      { q: '支援哪些 AI 工具？', a: '原廠頁面列出可以直接加入的用戶端包含 ChatGPT、Claude、Cursor 與 VS Code。' },
      { q: '管理員可以控制 MCP 能做什麼嗎？', a: '可以。管理員能選擇 MCP 可讀取、寫入與刪除的範圍，依站台、空間或分類設定資料政策，並透過自己的 IdP 與 SSO 控制存取。' },
      { q: '需要付費才能開始嗎？', a: '原廠頁面說明可以免費開始，不需要信用卡。' },
    ],
    more: [
      { title: 'Teamwork Graph CLI：專為 AI Agent 而生的工具', label: '前往專題網站', href: 'https://twgcli.com/' },
    ],
  },
];

// 總覽頁另外列出的原廠連結（站內沒有對應頁面）
export const aiExternal = [
  { title: 'Build with Forge：在 Atlassian 平台上開發應用程式', label: '前往開發者網站', href: 'https://developer.atlassian.com/platform/forge/' },
  { title: '開始使用 Rovo', label: '看原廠入門頁', href: 'https://www.atlassian.com/software/rovo/start' },
  { title: 'Atlassian AI 部落格與新聞', label: '前往原廠部落格', href: 'https://www.atlassian.com/blog/category/ai' },
];
