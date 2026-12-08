// Trello 產品頁（/products/trello/）的全部內容。改這個檔案只會影響 Trello 這一頁。
// 版型在 src/pages/products/[key].astro（所有產品共用同一套結構）。
// 圖片放在 src/assets/product-media/trello/，在下面的 media 填檔名即可；沒有圖的區塊會自動改成純文字版面。
export default {
  // ── 頁首與「核心功能」四格 ──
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

  // ── 圖片：hero 是頁首大圖；groups 的 key 對應下方 overview.groups 的 key ──
  media: {
    // framed: true 表示圖片本身已有背景設計，版面不再加色塊底
    framed: true,
    hero: "hero.webp",
    groups: {"capture": "inbox.webp", "organize": "card.webp", "plan": "planner.webp", "automate": "automation.webp", "teams": "teams.webp"} as Record<string, string>,
  },

  // ── 相關文章：文章的 tags 有包含下列任一個，就會出現在本頁的「相關案例與文章」──
  relatedTags: ["Trello"],

  // ── 功能介紹（依原廠功能頁的架構，以繁體中文重新撰寫）──
  overview: {
    tone: 'teamwork',
    id: 'trello-features', eyebrow: 'Trello features', title: 'Trello 可以做到的事',
    intro: '擺脫雜亂，把生產力找回來。不論專案、流程或團隊類型，Trello 都能協助你把事情整理好：註冊、建立看板，就可以開始。',
    sourceLabel: 'Trello 官方網站',
    source: 'https://trello.com/home',
    groups: [
      {
        key: 'capture', label: '收集待辦', en: 'Capture',
        summary: '想到什麼就先收進來，不必擔心漏掉。',
        items: [
          { title: 'Inbox 收件匣', text: '隨時隨地記下待辦事項，Email、Slack 等來源的重要細節都能直接收進 Trello。' },
          { title: '把信件與訊息變成待辦', text: '把 Email 轉寄到 Trello Inbox，AI 會整理成帶有連結的待辦；Slack 或 Google Chat 的訊息也能直接送進來。' },
        ],
      },
      {
        key: 'organize', label: '看板與卡片', en: 'Boards & cards',
        summary: '把待辦整理到看板上，每件事的細節都收在卡片裡。',
        items: [
          { title: '看板', text: '待辦清單再長也管得住，從「要處理的事」到「任務完成」都看得見。' },
          { title: '卡片', text: '每張卡片都能指派成員、加上標籤與到期日，並用檢查清單追蹤完成進度。' },
        ],
      },
      {
        key: 'plan', label: '安排時間', en: 'Plan your day',
        summary: '把待辦排進行事曆，替真正重要的事留出時間。',
        items: [
          { title: 'Planner 行事曆', text: '同步行事曆，在同一個畫面看到會議與待辦。' },
          { title: '專注時段', text: '把最重要的任務拖放進行事曆，替它們排出專注時段。' },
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
  },

  // ── 使用範例：who 是對象、title 是情境、text 是怎麼用 ──
  examples: [
    { who: "小型團隊", title: "每週工作看板", text: "用「待辦、進行中、完成」三個列表管理本週的工作，誰在做什麼一眼就看得到。" },
    { who: "行銷團隊", title: "內容行事曆", text: "每篇文章一張卡片，掛上負責人、截止日與素材，從發想到發佈都在同一個看板。" },
    { who: "個人", title: "收集每天的待辦", text: "把信件、Slack 訊息與臨時想到的事丟進收件匣，之後再整理到對應的看板。" },
  ],
};
