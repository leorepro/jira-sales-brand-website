// Jira 產品頁（/products/jira/）的全部內容。改這個檔案只會影響 Jira 這一頁。
// 版型在 src/pages/products/[key].astro（所有產品共用同一套結構）。
// 圖片放在 src/assets/product-media/jira/，在下面的 media 填檔名即可；沒有圖的區塊會自動改成純文字版面。
export default {
  // ── 頁首與「核心功能」四格 ──
  key: 'jira', icon: 'jira', tone: 'teamwork', name: 'Jira', category: '專案與工作管理',
    // 搜尋結果標題（完整 <title>，不會再加結尾）；沒填就用「名稱｜分類：導入、授權與教育訓練｜GO Jira」
    seoTitle: 'GO Jira｜新加坡商鈦坦科技｜Jira 導入、授權與教育訓練',
    headline: '從規劃到交付，所有工作都在同一個地方',
    description: '用工作項目、看板與時程表把團隊的工作攤開來，搭配自動化規則減少重複操作。軟體、行銷、營運等不同團隊都能用同一套工具協作。',
    features: [
      { title: 'Scrum 與 Kanban 看板', text: '依團隊工作方式建立看板、Backlog 與 Sprint。' },
      { title: '時程表與相依性', text: '用 Timeline 規劃 Epic，看見跨團隊的相依與風險。' },
      { title: '自動化規則', text: '把指派、通知、狀態更新交給規則處理。' },
      { title: '報表與儀表板', text: '即時掌握進度、速率與瓶頸。' },
    ],
    // 在「使用範例」之後加上「依團隊／範本／產業」入口（/products/jira/teams|templates|industries/）
    solutions: true,
    link: { label: '鈦坦科技如何用 Jira 實踐敏捷', path: 'cases/titansoft-jira-agile-transformation/' },

  // ── 圖片：hero 是頁首大圖；groups 的 key 對應下方 overview.groups 的 key ──
  media: {
    // framed: true 表示圖片本身已有背景設計，版面不再加色塊底
    framed: false,
    hero: "hero.webp",
    groups: {"plan": "plan.webp", "track": "track.webp", "collaborate": "collaborate.webp", "report": "report.webp"} as Record<string, string>,
  },

  // ── 相關文章：文章的 tags 有包含下列任一個，就會出現在本頁的「相關案例與文章」──
  relatedTags: ["Jira", "Scrum", "敏捷轉型"],

  // ── 功能介紹（依原廠功能頁的架構，以繁體中文重新撰寫）──
  editions: {
    tab: '方案功能差異', eyebrow: 'Editions', title: 'Free、Standard、Premium、Enterprise 的功能差異',
    intro: 'Jira Cloud 有四個方案。專案管理的基本功能四個方案都有，差別在人數與用量額度、AI、跨團隊規劃，以及管理與安全控管。',
    compareTitle: '四個方案的差異對照',
    commonCols: 4,
    common: ['不限數量的目標與工作項目', '不限數量的空間與表單', '自訂工作流程與自訂欄位', '範本', 'Backlog、清單與看板檢視', '時間軸、行事曆與摘要檢視', '報表與洞察', 'Apps 與整合', 'iOS 與 Android App', '網域驗證與帳號認領', '密碼政策', '傳輸中與靜態資料加密'],
    note: '下表只列出四個方案不同的項目。Automation 與 Rovo credits 超過內含額度時的計算方式，請以原廠最新說明為準；Assets 物件額度在原廠頁面標有附註。',
    footnote: '內容依 Atlassian 原廠 Jira 方案頁整理（2026 年 12 月），實際可用功能與額度以原廠最新公告為準。',
    groups: [
      { label: '人數與用量額度', rows: [
        ['每個站台的使用者上限', '10 人', '100,000 人', '100,000 人', '100,000 人'],
        ['站台數量', '1 個', '1 個', '1 個', '最多 150 個'],
        ['檔案儲存空間', '2 GB', '250 GB', '不限', '不限'],
        ['Automation 每月 step', '整個訂閱 150', '每人 400', '每人 750', '每人 1,000'],
        ['電子郵件通知', '每天 100 封', '不限', '不限', '不限'],
        ['Assets 物件', false, '每月 1,000 個', '每月 1,000 個', '每月 1,000 個'],
      ] },
      { label: 'AI 與 Rovo', rows: [
        ['Rovo credits（每人每月）', false, '25 點', '70 點', '150 點'],
        ['Rovo 可索引的物件（每人）', false, '100 個', '250 個', '625 個'],
        ['Agents in Jira 與 Agent Sessions', false, true, true, true],
        ['Rovo MCP Server 與第三方 agent', false, true, true, true],
        ['Teamwork Graph CLI', false, true, true, true],
        ['Rovo Studio', false, false, true, true],
      ] },
      { label: '協作與權限', rows: [
        ['使用者角色與權限', false, true, true, true],
        ['匿名存取', false, true, true, true],
        ['免費的訪客存取', false, true, true, true],
        ['工作項目層級的安全性', false, true, true, true],
        ['自訂範本', false, 'Team-managed 空間', 'Team-managed 空間', true],
        ['Data connectors', false, true, true, true],
      ] },
      { label: '跨團隊規劃', rows: [
        ['進階規劃（Plans）', false, false, true, true],
        ['相依性管理', '單一專案', '單一專案', '跨專案', '跨專案'],
        ['容量管理', false, false, true, true],
        ['可擴充的工作類型階層', false, false, true, true],
        ['情境模擬（Scenario Modeling）', false, false, true, true],
        ['Approvals', false, false, true, true],
        ['Custom onboarding', false, false, true, true],
      ] },
      { label: '管理', rows: [
        ['Admin insights', false, false, true, true],
        ['Sandbox', false, false, true, true],
        ['Release tracks', false, false, true, true],
        ['空間封存', false, false, true, true],
        ['Site Optimizer', false, false, true, true],
        ['Insights', true, true, true, '含強化的資料管理與治理'],
        ['Atlassian Data Lake', false, false, false, true],
        ['User counts', false, false, false, true],
        ['Centralized user subscriptions', false, false, false, true],
        ['Product requests', false, false, false, true],
      ] },
      { label: '安全與合規', rows: [
        ['AI governance', false, true, true, true],
        ['稽核紀錄（站台變更）', false, true, true, true],
        ['Data residency', false, true, true, true],
        ['IP allowlisting', false, false, true, true],
        ['多個身分提供者（IdP）', false, false, false, true],
        ['稽核紀錄（使用者活動）', false, false, false, true],
        ['Atlassian Guard Standard（SSO、SCIM、Active Directory 同步）', '需另購', '需另購', '需另購', '內含'],
      ] },
      { label: '支援', rows: [
        ['支援服務', '社群支援', '當地上班時間', '24/7 Premium 支援', '24/7 Enterprise 支援'],
        ['保證的 uptime SLA', false, false, '99.9%', '99.95%'],
      ] },
    ],
  },
  overview: {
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
  },

  // ── 使用範例：who 是對象、title 是情境、text 是怎麼用 ──
  examples: [
    { who: "軟體開發團隊", title: "兩週一個 Sprint 的產品開發", text: "用 Backlog 排優先順序、看板追蹤每日進度，Sprint 結束時用燃盡圖與速率報表回顧，下一輪的規劃就有依據。", link: { path: 'products/jira/teams/software/', label: '看軟體開發團隊範例' } },
    { who: "行銷與營運團隊", title: "跨部門的活動上線專案", text: "把活動拆成設計、文案、投放等工作項目，用時程表對齊各部門的交期，相依的工作卡住時第一時間看得到。", link: { path: 'products/jira/teams/marketing/', label: '看行銷團隊範例' } },
    { who: "主管與 PMO", title: "多個專案的整體進度", text: "用儀表板與目標把分散在各團隊的專案收在同一個畫面，不必等週會才知道哪裡落後。", link: { path: 'products/jira/teams/operations/', label: '看營運團隊範例' } },
  ],
};
