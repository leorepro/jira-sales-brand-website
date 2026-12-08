// Bitbucket 產品頁（/products/bitbucket/）的全部內容。改這個檔案只會影響 Bitbucket 這一頁。
// 版型在 src/pages/products/[key].astro（所有產品共用同一套結構）。
// 圖片放在 src/assets/product-media/bitbucket/，在下面的 media 填檔名即可；沒有圖的區塊會自動改成純文字版面。
export default {
  // ── 頁首與「核心功能」四格 ──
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

  // ── 圖片：hero 是頁首大圖；groups 的 key 對應下方 overview.groups 的 key ──
  media: {
    hero: "hero.webp",
    groups: {"platform": "platform.webp", "ai": "ai.png", "security": "security.webp"} as Record<string, string>,
  },

  // ── 功能介紹（依原廠功能頁的架構，以繁體中文重新撰寫）──
  overview: {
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
  },

  // ── 使用範例：who 是對象、title 是情境、text 是怎麼用 ──
  examples: [
    { who: "開發團隊", title: "Pull Request 與 Code Review", text: "每個 PR 都對應到 Jira 工作項目，合併前要通過檢查與核可，審查記錄完整留存。" },
    { who: "DevOps 團隊", title: "用 Pipelines 自動建置與部署", text: "從提交、測試到部署都寫在同一份設定，部署狀態直接顯示在 Jira 上。" },
    { who: "資安與合規", title: "把安全檢查放進流程", text: "在合併前自動掃描相依套件與機密資訊，搭配分支權限與合併檢查落實規範。" },
  ],

  // ── 影片與示範：thumb 有填就顯示縮圖，沒填顯示純色卡片 ──
  videos: [
    {"title": "What is Bitbucket?", "source": "Atlassian 官方 YouTube", "href": "https://www.youtube.com/watch?v=BR79iEFLHsQ", "thumb": "video.jpg"},
  ] as { title: string; source: string; href: string; thumb?: string }[],
};
