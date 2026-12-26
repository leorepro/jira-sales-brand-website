// Feedback 產品頁（/products/feedback/）的全部內容。改這個檔案只會影響這一頁。
// 版型在 src/pages/products/[key].astro（所有產品共用同一套結構）。
// 圖片放在 src/assets/product-media/feedback/（取自原廠 Feedback 頁面）。
export default {
  // ── 頁首與「核心功能」四格 ──
  key: 'feedback', icon: 'feedback', tone: 'product', name: 'Feedback', category: '客戶回饋與洞察',
    seoTitle: 'Feedback｜Atlassian 客戶回饋收集與 AI 洞察（Product Collection）',
    headline: '把各通路的客戶回饋，變成看得懂的產品洞察',
    description: 'Feedback 自動收集來自各個通路的客戶回饋，用 AI 整理成清楚的產品洞察，並在功能上線時回頭通知客戶。Feedback 是 Product Collection 的一部分，目前透過候補名單逐步開放。',
    features: [
      { title: '自動收集回饋', text: '客服工具、CRM、業務通話、Slack、社群與公開評論的回饋，集中到同一個地方。' },
      { title: 'AI 整理成洞察', text: '把回饋歸納成清楚的主題與有優先順序的洞察，不必再翻試算表。' },
      { title: '連到路線圖與交付', text: '洞察直接連到排好優先順序的路線圖，以及實際上線的工作。' },
      { title: '上線後通知客戶', text: '客戶提出的需求交付時通知對方，每次上線都累積信任。' },
    ],
    link: { label: '專人諮詢，了解 Feedback 與 Product Collection', href: 'https://gotica.io/jira_contact' },

  // ── 搶先體驗階段的產品：頁面上的按鈕與說明改為「評估諮詢」，不寫實機 Demo 與授權 ──
  cta: {
    hero: '洽詢 Product Collection 評估',
    trust: ['Atlassian Gold Solution Partner', '繁體中文在地顧問', '協助評估 Product Collection 的導入條件'],
    tab: '評估諮詢',
    demoTitle: '想評估 Feedback 適不適合你的團隊？',
    demoText: 'Feedback 目前透過候補名單逐步開放。填寫表單告訴我們你的情境，鈦坦科技顧問會協助你了解申請條件與 Jira Product Discovery 的搭配方式。',
    demoBtn: '預約諮詢 →',
    serviceName: 'Feedback 與 Product Collection 評估諮詢',
    band: '想了解 Product Collection 怎麼評估？',
  },

  // ── 圖片：hero 是頁首大圖；groups 的 key 對應下方 overview.groups 的 key ──
  media: {
    // framed: true 表示圖片本身已有背景設計，版面不再加色塊底
    framed: true,
    hero: "hero.webp",
    groups: {"centralize": "centralize.webp", "insights": "insights.webp", "loop": "loop.webp"} as Record<string, string>,
  },

  // ── 相關文章：文章的 tags 有包含下列任一個，就會出現在本頁的「相關案例與文章」──
  relatedTags: ["Feedback", "Product Collection", "Jira Product Discovery", "JPD"],

  // ── 功能介紹（依原廠產品頁的架構，以繁體中文重新撰寫）──
  overview: {
    tone: 'product',
    id: 'feedback-features', eyebrow: 'Transform feedback into insight', title: 'Feedback 可以做到的事',
    intro: '分散各處的回饋幫不上忙。把客戶真正說過的話放在每個決策背後，產品判斷才有依據。',
    sourceLabel: 'Feedback 官方網站',
    source: 'https://www.atlassian.com/software/feedback',
    groups: [
      {
        key: 'centralize', label: '集中回饋', en: 'Centralize feedback',
        summary: '大量回饋自動收進同一個地方，每個決策都能反映客戶的聲音。',
        items: [
          { title: '涵蓋各種來源', text: '客服工具、CRM 系統、業務通話、Slack、社群管道與公開評論的回饋都能自動收集。' },
          { title: '一個集中的地方', text: '不必在各個工具之間翻找，團隊看的是同一份回饋。' },
        ],
      },
      {
        key: 'insights', label: '浮現洞察', en: 'Surface insights',
        summary: '用 AI 把回饋整理成清楚的主題與有優先順序的洞察。',
        items: [
          { title: '找出有意義的模式', text: 'AI 歸納並整理回饋，把反覆出現的主題與趨勢浮上來。' },
          { title: '替路線圖找到依據', text: '用真實的客戶回饋驗證產品直覺，為路線圖的取捨提出有力的理由。' },
        ],
      },
      {
        key: 'loop', label: '完成回饋循環', en: 'Close the loop',
        summary: '從洞察一路連到上線的工作，再回頭告訴客戶。',
        items: [
          { title: '洞察連到路線圖', text: '把洞察直接連到排好優先順序的路線圖與已交付的工作。' },
          { title: '需求交付時通知客戶', text: '客戶提出的需求上線時通知對方，把客戶變成支持者。' },
        ],
      },
    ],
    enterprise: {
      title: '目前透過候補名單逐步開放',
      text: 'Feedback 是 Atlassian Product Collection 的一部分。Product Collection 目前以搶先體驗計畫（Early Access Program）提供，需要先登記候補名單，原廠會隨著開放範圍擴大，與符合條件的帳戶聯繫。',
      items: ['屬於 Product Collection', '需先登記候補名單', '最低需求：Jira Product Discovery Premium', '搭配 Jira Product Discovery 排序與做路線圖'],
    },
    integrations: '想評估 Feedback 與 Product Collection 是否適合你的產品團隊，歡迎與鈦坦科技聯繫。',
  },

  // ── 使用範例：who 是對象、title 是情境、text 是怎麼用 ──
  examplesHead: { title: 'Feedback 可以這樣用', intro: '以下是依原廠說明整理的幾個使用情境。Feedback 仍在搶先體驗階段，實際功能以開放時的內容為準。' },
  examples: [
    { who: "產品經理", title: "排下一季優先順序前先看回饋", text: "把各通路的回饋集中後，由 AI 歸納出主題，排序時看得到每個想法背後有哪些客戶的聲音。", link: { path: 'collections/product/', label: '看 Product Collection 介紹' } },
    { who: "客服與業務團隊", title: "客戶意見不再只留在對話裡", text: "客服工單與業務通話裡的回饋自動收集，不必另外整理試算表再轉交給產品團隊。" },
    { who: "產品與客戶成功團隊", title: "功能上線後回頭通知客戶", text: "需求交付時通知當初提出的客戶，讓對方知道意見有被採納。", link: { path: 'products/jpd/', label: '看 Jira Product Discovery' } },
  ],
};
