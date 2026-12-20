// Jira Service Management 產品頁（/products/jsm/）的全部內容。改這個檔案只會影響 Jira Service Management 這一頁。
// 版型在 src/pages/products/[key].astro（所有產品共用同一套結構）。
// 圖片放在 src/assets/product-media/jsm/，在下面的 media 填檔名即可；沒有圖的區塊會自動改成純文字版面。
export default {
  // ── 頁首與「核心功能」四格 ──
  key: 'jsm', icon: 'jsm', tone: 'service', name: 'Jira Service Management', category: 'IT 與企業服務管理',
    headline: '請求、事件與變更，放進同一套流程',
    description: '提供服務入口、佇列與 SLA，把服務請求、事件、問題與變更管理串在一起。開發與維運團隊在同一個平台上協作，回應更快。',
    features: [
      { title: '服務入口與表單', text: '員工與客戶從單一入口提出請求，表單數位化。' },
      { title: '佇列與 SLA', text: '依優先順序處理，並追蹤回應與解決時效。' },
      { title: '事件、問題與變更管理', text: '從告警、處理到事後檢討都有記錄。' },
      { title: '資產與 on-call', text: '管理資產與設定項目，安排值班與告警通知。' },
    ],
    link: { label: 'CoCo 都可用 JSM 提升 3 倍服務效率', path: 'cases/coco-jira-service-management/' },

  // ── 圖片：hero 是頁首大圖；groups 的 key 對應下方 overview.groups 的 key ──
  media: {
    // framed: true 表示圖片本身已有背景設計，版面不再加色塊底
    framed: true,
    hero: "hero.webp",
    groups: {"itsm": "itsm.webp", "assets": "assets.png", "ai": "ai.png", "devops": "devops.webp"} as Record<string, string>,
  },

  // ── 相關文章：文章的 tags 有包含下列任一個，就會出現在本頁的「相關案例與文章」──
  relatedTags: ["Jira Service Management", "Opsgenie", "ITSM"],

  // ── 功能介紹（依原廠功能頁的架構，以繁體中文重新撰寫）──
  overview: {
    tone: 'service',
    id: 'jsm-features', eyebrow: 'Jira Service Management features', title: 'Jira Service Management 可以做到的事',
    intro: '把各個服務團隊放到同一個由 AI 驅動的平台上，從請求、事件到變更都能快速回應，服務規模擴大時也跟得上。',
    sourceLabel: 'Atlassian 官方 Jira Service Management 產品頁與功能頁',
    source: 'https://www.atlassian.com/software/jira/service-management/features',
    groups: [
      {
        key: 'itsm', label: '服務管理實務', en: 'ITSM practices', tone: 'yellow',
        summary: '請求、事件、問題與變更四項核心流程，都在同一個平台上處理。',
        items: [
          { title: '請求管理', text: '跨團隊的工作集中在同一個平台，員工與客戶都能很快得到協助。' },
          { title: '事件管理', text: '讓開發與 IT 維運團隊一起快速回應、解決事件，並持續從中學習。' },
          { title: '問題管理', text: '把相關事件歸到同一個問題，加快根因分析並記錄暫時解法，降低事件的影響。' },
          { title: '變更管理', text: '把開發工具中的變更脈絡帶給維運團隊，協助他們做出更好的判斷並降低風險。' },
        ],
      },
      {
        key: 'assets', label: '資產與知識', en: 'Assets & knowledge', tone: 'blue',
        summary: '看得見支撐服務的資產與設定，也讓使用者能自己找到答案。',
        items: [
          { title: '資產管理', text: '集中記錄資產，有效管理庫存、追蹤擁有者與生命週期，並降低成本。' },
          { title: '設定管理', text: '掌握支撐關鍵應用與服務的基礎架構，了解服務之間的相依關係以降低風險。' },
          { title: '知識管理', text: '提供自助服務、減少重複的請求，並讓團隊一起維護知識文章。' },
        ],
      },
      {
        key: 'ai', label: 'AI 服務體驗', en: 'Service with AI', tone: 'purple',
        summary: '讓 AI 處理重複的詢問與分類，服務團隊專注在真正需要人判斷的工作。',
        items: [
          { title: '全天候的支援', text: 'AI Agent 依據既有知識即時回答員工的問題，並持續找出知識缺口、草擬新文章。' },
          { title: '讓 AI 成為團隊的一員', text: 'AI Agent 協助分類請求並建議處理步驟，把服務人員從瑣碎工作中解放出來。' },
          { title: '帶著脈絡的個人化支援', text: 'Teamwork Graph 連結 Atlassian 與第三方工具中的人、工作與目標，AI 不需繁重設定就能取得正確脈絡。' },
        ],
      },
      {
        key: 'devops', label: '開發與維運協作', en: 'Dev + Ops', tone: 'lime',
        summary: '開發與維運在同一個平台上協作，部署更快、服務中斷更少。',
        items: [
          { title: '加速部署、降低風險', text: '開發團隊能快速交付，維運團隊也有足夠的能見度迅速核准變更。' },
          { title: '更快偵測、更快解決', text: '用 AI 把相關告警歸在一起並升級為事件，讓處理人員先處理最重要的問題。' },
          { title: '提升服務韌性', text: '由 AI 產生事件摘要與事後檢討，把經驗留下來，避免同樣的事件再次發生。' },
        ],
      },
    ],
    enterprise: {
      title: '每一種服務團隊都適用',
      text: '不只是 IT。人資、總務等團隊也能用同一套工具建立服務入口，並搭配現成範本快速上線。',
      items: ['IT 支援：快速建立服務台', '工程支援：分類非計畫性工作', '員工支援：自助服務與虛擬服務 Agent', 'IT 維運：自動化變更請求', '人資服務：自訂服務中心與範本', '行動 App：隨時提出、核准與處理'],
    },
    integrations: 'Atlassian Marketplace 上有超過 1,000 項應用與整合，也能透過 REST API 與既有工具串接。Jira Service Management 現已納入 Service Collection。',
  },

  // ── 使用範例：who 是對象、title 是情境、text 是怎麼用 ──
  examples: [
    { who: "IT 服務台", title: "員工的 IT 請求入口", text: "帳號申請、設備報修都從同一個入口進來，依類型自動分派，SLA 快到期時會提醒。", link: { path: 'products/jira/templates/it-service-management/', label: '看 IT 服務管理範本' } },
    { who: "維運與開發", title: "事件處理與變更管理", text: "告警進來後自動建立事件、通知值班人員，事後的檢討與變更都連回同一張單。", link: { path: 'products/confluence/templates/incident-postmortem/', label: '看事件檢討範本' } },
    { who: "人資、總務、法務", title: "非 IT 部門的服務櫃台", text: "用表單收請假、採購、合約審閱等請求，各部門有自己的佇列與流程，員工只要記得一個入口。" },
  ],
};
