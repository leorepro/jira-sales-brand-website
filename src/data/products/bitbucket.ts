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
    // framed: true 表示圖片本身已有背景設計，版面不再加色塊底
    framed: true,
    hero: "hero.webp",
    groups: {"platform": "platform.webp", "review": "review.webp", "pipelines": "pipelines.webp", "jira": "jira.webp", "ai": "ai.png", "devsecops": "devsecops.webp", "security": "security.webp"} as Record<string, string>,
  },

  // ── 相關文章：文章的 tags 有包含下列任一個，就會出現在本頁的「相關案例與文章」──
  relatedTags: ["Bitbucket", "DevOps"],

  // ── 功能介紹（依原廠功能頁的架構，以繁體中文重新撰寫）──
  overview: {
    tone: 'software',
    id: 'bitbucket-features', eyebrow: 'Bitbucket features', title: 'Bitbucket 可以做到的事',
    intro: '程式碼與 CI/CD 放在同一個平台，與 Jira 緊密相連並由 AI 輔助，加快從想法、程式碼到正式環境的每一步。',
    sourceLabel: 'Atlassian 官方 Bitbucket 產品頁與各功能頁',
    source: 'https://bitbucket.org/product',
    groups: [
      {
        key: 'platform', label: '一站式平台', en: 'All-in-one', tone: 'lime',
        summary: '工作追蹤、原始碼、套件庫與 CI/CD 都在同一個平台，其他工具需要時再接上。',
        items: [
          { title: '程式碼與 CI/CD 相連', text: '程式碼、Pipeline 與 Jira 工作項目彼此連結，每一行變更都能追溯到為什麼要改。' },
          { title: '內建套件庫 Bitbucket Packages', text: '容器映像與 npm、Maven 套件和程式碼放在一起，權限沿用儲存庫設定，Pipelines 推送與拉取不需要個人 token。' },
          { title: '建置一次，各環境重複使用', text: '從 Pipelines 發布一次映像或套件，開發、測試與正式環境共用，每個版本都能追溯到產生它的提交。' },
          { title: '不需自建基礎架構', text: 'Bitbucket Cloud 是 Atlassian 雲端平台的一部分，免維護伺服器即可使用，並可串接資安、測試、監控等夥伴工具。' },
        ],
      },
      {
        key: 'review', label: 'Pull Request 與程式碼審查', en: 'Code review', tone: 'purple',
        summary: '以程式碼為中心的審查畫面，把差異、留言、任務、建置與掃描結果放在同一頁，合併前該確認的事一目了然。',
        items: [
          { title: '大型差異也好讀', text: '並排檢視搭配行內留言與檔案樹導覽，變更橫跨多個檔案時也能快速找到要看的地方。' },
          { title: '把意見變成任務', text: '審查意見可以轉成待辦任務，也能建立不依附在留言上的任務，或直接在 Pull Request 裡開 Jira 工作項目。' },
          { title: '合併檢查', text: '可設定最少核可人數、建置通過、任務全部完成等條件；Premium 方案可強制執行，條件未滿足就無法合併。' },
          { title: 'Code Insights 與合併佇列', text: '測試報告與安全掃描結果直接顯示在 Pull Request；合併佇列會依序以最新程式碼測試已核可的 PR，維持主分支穩定。' },
        ],
      },
      {
        key: 'pipelines', label: 'Bitbucket Pipelines', en: 'CI/CD', tone: 'lime',
        summary: '內建在 Bitbucket Cloud 的 CI/CD，不必安裝外掛或管理基礎架構，就能自動建置、測試與部署。',
        items: [
          { title: '範本與 Pipes', text: '提供依語言分類的範本；用 Pipes 串接測試、資安、監控等第三方工具，原廠提供超過 100 個現成整合。' },
          { title: '代管或自有 Runner', text: '容量隨需求調整，支援 Linux、Windows 與 macOS，以及 x86 與 ARM 架構，也能使用自行架設的 Runner。' },
          { title: 'Pipeline 與部署狀態一覽', text: '在 Bitbucket 裡追蹤進度、查看紀錄與排除問題，並掌握各環境目前部署的版本。' },
          { title: '動態 Pipeline 與全組織標準', text: '可依程式碼變更或外部系統的資訊在執行時調整流程；平台團隊能把測試、資安與合規標準寫成程式碼，套用到所有儲存庫（Premium）。' },
          { title: '代理式 Pipeline', text: '把修補安全問題、更新文件、修正不穩定的測試等例行工作交給 Rovo 或 Claude 執行。' },
        ],
      },
      {
        key: 'jira', label: '與 Jira 雙向整合', en: 'Jira integration', tone: 'blue',
        summary: '在提交訊息、分支名稱或 Pull Request 標題寫上工作項目鍵值，開發狀態就會自動回到 Jira，不必另外回報進度。',
        items: [
          { title: '在 Jira 看開發進度', text: '工作項目的開發面板顯示分支、提交、Pull Request 與建置狀態，也能直接建立分支。' },
          { title: '部署與發布資訊', text: 'Jira 的 Deployments 檢視呈現哪些工作項目已部署到哪個環境、何時部署，以及建置是否通過。' },
          { title: '在 Bitbucket 處理 Jira 工作', text: '在 Bitbucket 裡查看指派給自己的工作項目，並直接檢視、編輯與留言，不必切換工具。' },
          { title: '跨產品自動化', text: '以提交或 Pull Request 作為觸發條件，自動更新工作項目狀態或轉派給 QA。' },
        ],
      },
      {
        key: 'ai', label: '貫穿開發流程的 AI', en: 'AI across the SDLC', tone: 'purple',
        summary: 'AI 不只產生程式碼，還協助搜尋、程式碼審查、Pipeline 問題排查，甚至更新 Jira。',
        items: [
          { title: 'AI 程式碼審查與 PR 說明', text: '依程式碼變更與提交訊息自動產生 Pull Request 說明，並協助審查者提出修改建議、調整留言語氣。' },
          { title: '懂得脈絡的 AI', text: 'AI 了解 Bitbucket 的程式碼、Jira 的工作項目與 Confluence 的文件，在 CLI 裡也能使用。' },
          { title: '使用最新的程式碼生成模型', text: '透過 Rovo CLI 使用 Claude 與 Codex 模型，儲存庫仍留在 Bitbucket。' },
          { title: '與其他 AI 工具整合', text: '透過 Remote MCP Server，把 Atlassian 的企業知識帶進其他 LLM 或 IDE。' },
        ],
      },
      {
        key: 'devsecops', label: '內建的 DevSecOps 掃描', en: 'DevSecOps', tone: 'lime',
        summary: '原生的安全掃描工具不另外收費，也不必管理整合，每位開發者都能在流程裡檢查弱點。',
        items: [
          { title: '機密資訊偵測', text: '偵測寫死在程式碼裡的密碼、API 金鑰與 token，支援超過 400 種類型。' },
          { title: '相依套件掃描', text: '掃描開源相依套件，降低軟體供應鏈攻擊的風險。' },
          { title: '基礎架構即程式碼（IaC）掃描', text: '檢查 IaC 設定檔的錯誤設定與不安全的存取控制，避免問題進入正式環境。' },
          { title: '部署前就修好', text: '在 Pull Request 裡檢視掃描報告與建議的修正方式；也能用自訂合併檢查，要求掃描完成且弱點已修復才能合併。' },
          { title: '串接既有的資安工具', text: '用 Pipes 把 Snyk、Sonar 等工具放進 Pipeline，並可在全組織的 Pipeline 自動加入掃描步驟。' },
        ],
      },
      {
        key: 'security', label: '治理、權限與合規', en: 'Governance & compliance', tone: 'blue',
        summary: '用一致的標準、政策與合規檢查管理所有程式碼與 CI/CD，放心交付軟體。',
        items: [
          { title: '全組織的合併檢查', text: '在工作區層級設定自訂的合併檢查，讓所有團隊遵守同一套程式碼品質與合規政策。' },
          { title: '細緻的存取權限', text: '可在工作區、專案或儲存庫層級設定權限，並細分到分支、環境與套件；部署權限可限制誰能從哪個分支部署。' },
          { title: '帳號與連線安全', text: 'Premium 方案可強制兩步驟驗證、設定 IP 允許清單、要求提交必須有可驗證的簽章；SAML 單一登入需搭配 Atlassian Guard。' },
          { title: '資料加密與合規認證', text: '儲存庫以 AES-256 靜態加密、傳輸採 TLS 1.2 以上；原廠合規計畫涵蓋 SOC 2、SOC 3、ISO/IEC 27001、ISO/IEC 27018 與 PCI DSS。' },
          { title: '變更管理自動化', text: '把提交連到 Jira Service Management，由 IT 維運在上線前做最後審核，核准後自動開始部署。' },
        ],
      },
    ],
  },

  // ── 方案比較：單價讀 src/data/cloud-pricing.ts 的 Bitbucket 月繳起始單價（edition 0 = Standard、1 = Premium）──
  // compare 的每一列是 [功能, Standard, Premium]；true 顯示勾、false 顯示「—」，也可以填文字。
  plans: {
    tab: '方案比較', priceKey: 'bb',
    eyebrow: 'Plans', title: 'Free、Standard、Premium 怎麼選',
    intro: '三個方案都有不限數量的私有儲存庫、Pull Request、Bitbucket Pipelines 與 Jira 整合。差別在建置分鐘數與儲存空間、AI 功能，以及 Premium 才有的強制性管控。',
    tiers: [
      {
        role: '個人與小型團隊', name: 'Free', priceText: '免費', priceNote: '最多 5 位使用者',
        text: '先熟悉 Bitbucket 的程式碼託管、審查與 CI/CD。',
        points: ['不限數量的私有儲存庫', '每月 50 分鐘建置時間', '工作區儲存空間 1 GB', '合併檢查與 Jira 整合'],
        stat: { label: '每月建置分鐘', value: '50' },
      },
      {
        role: '成長中的團隊', name: 'Standard', edition: 0,
        text: '不限使用者人數，補上套件庫、合併佇列與 AI 輔助。',
        points: ['每月 2,500 分鐘建置時間', 'Bitbucket Packages 套件庫', '合併佇列', 'AI 產生 Pull Request 說明與留言輔助', '每人每月 25 點 Rovo credits'],
        stat: { label: '每月建置分鐘', value: '2,500' },
      },
      {
        role: '需要治理與合規的組織', name: 'Premium', edition: 1,
        text: '在 Standard 之上，加入可強制執行的品質與安全管控。',
        points: ['每月 3,500 分鐘建置時間', '強制合併檢查與部署權限', '動態 Pipeline 與全組織的 CI/CD 標準', '強制兩步驟驗證與 IP 允許清單', '每人每月 70 點 Rovo credits'],
        stat: { label: '每月建置分鐘', value: '3,500' },
      },
    ],
    compare: {
      title: 'Standard 與 Premium 功能對照',
      note: 'Free 方案的額度：使用者上限 5 人、建置 50 分鐘、Git LFS 1 GB、部署環境 10 個，不含套件庫、合併佇列與 AI 功能。Code Insights 的數字是可顯示結果的第三方整合數量。',
      groups: [
        { label: '額度', rows: [
          ['使用者人數', '不限', '不限'],
          ['每月建置分鐘', '2,500', '3,500'],
          ['Git LFS 大型檔案儲存', '5 GB', '10 GB'],
          ['部署環境', '100 個', '100 個'],
          ['套件庫儲存空間', '1 GB', '2 GB'],
          ['套件庫網路傳輸', '5 GB', '7 GB'],
          ['自架 Runner 的並行建置', '1 個', '2 個'],
          ['Rovo credits（每人每月）', '25 點', '70 點'],
        ] },
        { label: '程式碼審查與 CI/CD', rows: [
          ['不限數量的私有儲存庫與審查者', true, true],
          ['合併檢查', true, true],
          ['合併佇列', true, true],
          ['Bitbucket Packages 套件庫', true, true],
          ['AI 產生 Pull Request 說明、留言與文字潤飾', true, true],
          ['Code Insights', '3 個整合', '不限'],
          ['強制合併檢查', false, true],
          ['動態 Pipeline', false, true],
          ['跨儲存庫共用 CI 流程', false, true],
          ['部署權限', false, true],
        ] },
        { label: '安全與合規', rows: [
          ['傳輸與靜態資料加密', true, true],
          ['存取權杖（Access Token）層級', '儲存庫', '儲存庫、專案與工作區'],
          ['強制兩步驟驗證', false, true],
          ['IP 允許清單', false, true],
          ['強制簽章提交', false, true],
          ['SAML 單一登入與組織稽核紀錄', '需搭配 Atlassian Guard', '需搭配 Atlassian Guard'],
        ] },
      ],
    },
    billing: {
      title: '用量超過額度時怎麼算',
      intro: 'Bitbucket 依使用者人數訂閱，建置分鐘、Git LFS 與套件庫各有內含額度，超過的部分可以另外加購。',
      cols: [
        { name: '建置與儲存', rows: [
          ['建置分鐘', '每月每加購 1,000 分鐘 US$10。'],
          ['Git LFS', '每月每加購 100 GB US$10。'],
          ['自架 Runner', '依並行建置數計算，每多一個每月 US$15。'],
        ] },
        { name: '套件庫（Bitbucket Packages）', rows: [
          ['支援格式', '容器映像、npm 與 Maven；原廠預告將支援 PyPI 與 NuGet。'],
          ['儲存空間', '超過內含額度後，每 GB 每月 US$0.35。'],
          ['網路傳輸', '超過內含額度後，每 GB 每月 US$0.70。'],
        ] },
      ],
      notes: [
        '建置分鐘是 Pipeline 處於執行中（In progress）的時間。',
        'Premium 方案另含 99.9% 可用性 SLA 與原廠 Premium 支援。',
        '從 Bitbucket Data Center 搬遷到 Cloud，原廠提供與現有授權相同人數的延長試用。',
      ],
      links: [
        { label: '試算 Bitbucket 費用', path: 'pricing-calculator/?from=bitbucket', track: '費用試算（Bitbucket 產品頁：方案比較）' },
        { label: 'Software Collection 組合方案', path: 'solutions/#collections', track: 'Bitbucket 產品頁：Software Collection' },
      ],
    },
    footnote: '方案內容與加購價格依原廠 Bitbucket 定價頁與 Premium 產品頁整理（2026 年 12 月），金額為美元、未稅，正式報價以原廠報價單為準。',
  },

  // ── 使用範例：who 是對象、title 是情境、text 是怎麼用 ──
  examples: [
    { who: "開發團隊", title: "Pull Request 與 Code Review", text: "每個 PR 都對應到 Jira 工作項目，合併前要通過檢查與核可，審查記錄完整留存。" },
    { who: "DevOps 團隊", title: "用 Pipelines 自動建置與部署", text: "從提交、測試到部署都寫在同一份設定，部署狀態直接顯示在 Jira 上。" },
    { who: "資安與合規", title: "把安全檢查放進流程", text: "在合併前自動掃描相依套件與機密資訊，搭配分支權限與合併檢查落實規範。" },
    { who: "平台工程團隊", title: "全組織一致的 CI/CD 標準", text: "把測試、資安掃描與合規要求寫成共用的 Pipeline 設定，新舊儲存庫都套用同一套流程。" },
    { who: "IT 維運", title: "上線前的變更審核", text: "部署請求送進 Jira Service Management，由維運人員核准後自動開始部署，審核紀錄與變更內容都留存。" },
    { who: "正在評估搬遷的團隊", title: "從 Data Center 移到 Cloud", text: "先用與現有授權相同人數的延長試用驗證流程，再以原廠的搬遷工具移轉程式碼與使用者。" },
  ],
};
