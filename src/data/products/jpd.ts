// Jira Product Discovery 產品頁（/products/jpd/）的全部內容。改這個檔案只會影響這一頁。
// 版型在 src/pages/products/[key].astro（所有產品共用同一套結構）。
// 圖片放在 src/assets/product-media/jpd/，在下面的 media 填檔名即可；沒有圖的區塊會自動改成純文字版面。
export default {
  // ── 頁首與「核心功能」四格 ──
  key: 'jpd', icon: 'jpd', tone: 'strategy', name: 'Jira Product Discovery', category: '產品探索與優先排序',
    headline: '收集想法、排出優先順序，再把決策接到 Jira 交付',
    description: 'Jira Product Discovery 讓產品團隊在同一個地方收集想法與回饋、用一致的方式評分排序，並做出能分享給利害關係人的路線圖，再把決定要做的項目連到 Jira 的開發工作。',
    features: [
      { title: '收集想法與洞察', text: '把機會、回饋與需求集中到同一個有結構的地方。' },
      { title: '彈性的優先排序', text: '用自訂欄位與評分，依團隊選擇的方法比較想法。' },
      { title: '可分享的路線圖', text: '把路線圖分享給利害關係人，收集留言、投票與回應。' },
      { title: '連結 Jira 交付', text: '產品決策連到 Jira 的執行工作，路線圖保持同步。' },
    ],
    link: { label: '專人諮詢，了解 Jira Product Discovery 方案', href: 'https://gotica.io/jira_contact' },

  // ── 圖片：hero 是頁首大圖；groups 的 key 對應下方 overview.groups 的 key ──
  media: {
    // framed: true 表示圖片本身已有背景設計，版面不再加色塊底
    framed: true,
    hero: "hero.webp",
    groups: {"capture": "capture.webp", "prioritize": "prioritize.webp", "engage": "engage.webp", "connect": "connect.webp"} as Record<string, string>,
  },

  // ── 相關文章：文章的 tags 有包含下列任一個，就會出現在本頁的「相關案例與文章」──
  relatedTags: ["Jira Product Discovery", "JPD"],

  // ── 功能介紹（依原廠產品頁的架構，以繁體中文重新撰寫）──
  overview: {
    tone: 'strategy',
    id: 'jpd-features', eyebrow: 'Jira Product Discovery features', title: 'Jira Product Discovery 可以做到的事',
    intro: '找出真正值得做的事。把團隊拉到同一個地方，用看得見的依據做產品決策，從想法一路走到交付。',
    sourceLabel: 'Jira Product Discovery 官方網站',
    source: 'https://www.atlassian.com/software/jira/product-discovery',
    groups: [
      {
        key: 'capture', label: '收集', en: 'Capture',
        summary: '想法、回饋與需求不再散落各處。',
        items: [
          { title: '集中收集想法', text: '把機會、客戶回饋與內部需求收進同一個有結構的地方。' },
          { title: '留下決策依據', text: '每個想法都能附上相關的洞察與佐證，之後排序時有憑有據。' },
        ],
      },
      {
        key: 'prioritize', label: '排序', en: 'Prioritize',
        summary: '讓優先順序透明、可重複，而不是憑感覺。',
        items: [
          { title: '內建排序框架', text: '用內建的框架與一致的評分方式權衡取捨，把佐證轉成優先順序。' },
          { title: '自訂欄位與評分', text: '依團隊選擇的方法，用自訂欄位與分數比較不同的想法。' },
        ],
      },
      {
        key: 'engage', label: '對齊', en: 'Engage',
        summary: '做出團隊願意跟著走的路線圖。',
        items: [
          { title: '可分享的路線圖', text: '發佈彈性的路線圖，說明每項工作背後的原因，不必再靠進度報告對齊。' },
          { title: '收集利害關係人意見', text: '路線圖可以分享給任何利害關係人，包含組織外的對象，並收集留言、投票與回應。' },
        ],
      },
      {
        key: 'connect', label: '交付', en: 'Connect',
        summary: '從探索到交付，產品工作都在同一個地方。',
        items: [
          { title: '連結 Jira 開發工作', text: '把想法連到 Jira 的交付工作，減少在工具之間切換。' },
          { title: '路線圖保持同步', text: '產品決策與 Jira 的執行進度相連，路線圖隨著進度更新。' },
        ],
      },
    ],
    integrations: '想知道 Jira Product Discovery 適不適合你的產品團隊，歡迎與鈦坦科技聯繫。',
  },

  // ── 使用範例：who 是對象、title 是情境、text 是怎麼用 ──
  examples: [
    { who: "產品經理", title: "每季功能優先排序", text: "把候選功能列成想法，依影響與投入評分，排出下一季要做的項目。" },
    { who: "產品與業務團隊", title: "集中客戶回饋", text: "業務與客服把客戶需求送進同一個清單，產品團隊看得到每個想法背後有多少聲音。" },
    { who: "主管與利害關係人", title: "對外分享路線圖", text: "把路線圖分享出去，讓大家直接留言與投票，不必另外準備進度簡報。" },
  ],
};
