// Customer Service Management 產品頁（/products/csm/）的全部內容。改這個檔案只會影響這一頁。
// 版型在 src/pages/products/[key].astro（所有產品共用同一套結構）。
// 圖片放在 src/assets/product-media/csm/，在下面的 media 填檔名即可；沒有圖的區塊會自動改成純文字版面。
export default {
  // ── 頁首與「核心功能」四格 ──
  key: 'csm', icon: 'csm', tone: 'service', name: 'Customer Service Management', category: '對外客戶服務',
    headline: '讓 AI 與客服團隊一起，主動解決客戶問題',
    description: 'Customer Service Management 是 Atlassian Service Collection 的一員。透過 AI Agent、完整的客戶脈絡與跨團隊協作，讓客戶的請求更快解決，甚至在發生前就先避免。',
    features: [
      { title: 'AI Agent 與真人協作', text: 'AI 處理常見請求，複雜問題再交給客服人員。' },
      { title: '全通路對話', text: '網頁、聊天、Email、語音都在同一段對話裡。' },
      { title: '完整客戶脈絡', text: 'Teamwork Graph 串起知識庫、客戶紀錄與跨團隊資料。' },
      { title: '連結開發與產品團隊', text: '帶著完整脈絡把問題升級給開發，把回饋交給產品。' },
    ],
    link: { label: '專人諮詢，了解 Customer Service Management', href: 'https://gotica.io/jira_contact' },

  // ── 圖片：hero 是頁首大圖；groups 的 key 對應下方 overview.groups 的 key ──
  media: {
    // framed: true 表示圖片本身已有背景設計，版面不再加色塊底
    framed: true,
    hero: "hero.webp",
    groups: {"support": "support.webp", "context": "context.webp", "teams": "teams.webp"} as Record<string, string>,
  },

  // ── 相關文章：文章的 tags 有包含下列任一個，就會出現在本頁的「相關案例與文章」──
  relatedTags: ["Customer Service Management", "CSM"],

  // ── 功能介紹（依原廠產品頁的架構，以繁體中文重新撰寫）──
  overview: {
    tone: 'service',
    id: 'csm-features', eyebrow: 'Customer Service Management features', title: 'Customer Service Management 可以做到的事',
    intro: '跟得上客戶的支援服務：AI 與真人一起，在每個通路、每次互動與每個團隊之間，提供快速而主動的協助。',
    sourceLabel: 'Customer Service Management 官方網站',
    source: 'https://www.atlassian.com/software/customer-service-management',
    groups: [
      {
        key: 'support', label: 'AI 與全通路支援', en: 'Human-AI support',
        summary: 'AI 與客服人員一起，在客戶習慣的通路上提供協助。',
        items: [
          { title: '幾分鐘內啟用 AI 客服', text: '部署 AI Agent 處理常見請求，遇到複雜問題就升級；客服人員接手時，AI 協助找答案、摘要問題。' },
          { title: '全通路工作區', text: '客戶在網頁、聊天、Email、語音與真人客服之間切換時，客服人員看到的仍是同一段帶有完整脈絡的對話。' },
          { title: '24 小時接聽的 Voice AI', text: '來電會自動變成附有逐字稿的工作項目，協助團隊應付大量來電與突發尖峰，縮短等待時間。' },
        ],
      },
      {
        key: 'context', label: '完整客戶脈絡', en: 'Customer context',
        summary: '讓 AI 與客服團隊都拿到完整脈絡，回答更快、更準。',
        items: [
          { title: 'Teamwork Graph 串起資料', text: '自動連結知識庫、客戶紀錄、服務流程，以及事件、Bug、功能需求等跨團隊資料，涵蓋 Atlassian 與第三方工具。' },
          { title: 'Agent Studio', text: '建立、測試並調整你的 AI Agent，自訂語氣、行為與可執行的動作。' },
          { title: '持續改善', text: 'AI 從 Jira、JSM 與 Confluence 的資料中找出模式與知識缺口，協助提前預防問題。' },
        ],
      },
      {
        key: 'teams', label: '跨團隊協作', en: 'Unite teams',
        summary: '客服、工程、產品與維運圍繞著客戶一起工作。',
        items: [
          { title: '需要時把開發拉進來', text: '帶著完整脈絡把請求升級到專屬的 Jira 收件匣，開發人員可以直接接手修復。' },
          { title: '掌握服務狀態', text: '查看並對外說明進行中的事件、變更與近期部署，也把客戶端的即時狀況回報給 IT 維運。' },
          { title: '把回饋變成功能', text: '把客戶的第一手回饋直接交給產品團隊，依據真實需求改善產品。' },
        ],
      },
      {
        key: 'trust', label: '安全與治理', en: 'Trust',
        summary: '在每個通路部署 AI，同時守住安全與治理。',
        items: [
          { title: '企業級信任控管', text: '內建 AI 防護機制、細緻的資料權限與垃圾訊息防護。' },
          { title: '合規', text: '符合 SOC 2 與 ISO 27001。' },
        ],
      },
    ],
    integrations: 'Customer Service Management 屬於 Atlassian Service Collection。想了解它與 Jira Service Management 如何搭配，歡迎與鈦坦科技聯繫。',
  },

  // ── 使用範例：who 是對象、title 是情境、text 是怎麼用 ──
  examples: [
    { who: "客服團隊", title: "常見問題交給 AI", text: "AI Agent 依知識庫回覆常見請求，客服人員把時間留給需要判斷的複雜案件。" },
    { who: "客服與工程團隊", title: "客訴升級給開發", text: "客戶回報的問題帶著對話紀錄與客戶資料進到 Jira，開發不必再回頭問一次。" },
    { who: "產品團隊", title: "從客服對話看見需求", text: "把客戶反覆提到的問題與期待整理成回饋，交給產品團隊排進規劃。" },
  ],
};
