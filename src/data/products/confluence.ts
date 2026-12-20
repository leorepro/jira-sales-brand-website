// Confluence 產品頁（/products/confluence/）的全部內容。改這個檔案只會影響 Confluence 這一頁。
// 版型在 src/pages/products/[key].astro（所有產品共用同一套結構）。
// 圖片放在 src/assets/product-media/confluence/，在下面的 media 填檔名即可；沒有圖的區塊會自動改成純文字版面。
export default {
  // ── 頁首與「核心功能」四格 ──
  key: 'confluence', icon: 'confluence', tone: 'teamwork', name: 'Confluence', category: '知識管理與文件協作',
    headline: '讓知識找得到，決策有脈絡',
    description: '會議記錄、需求文件、專案計畫與團隊知識集中在同一個工作區，並與 Jira 的工作項目互相連結，新成員也能很快跟上。',
    features: [
      { title: '頁面與範本', text: '用範本快速建立會議記錄、需求與決策文件。' },
      { title: '白板與資料庫', text: '腦力激盪、整理結構化資訊都在同一處。' },
      { title: '與 Jira 雙向連結', text: '文件裡直接看到工作項目的最新狀態。' },
      { title: '空間權限與治理', text: '依部門與專案管理存取範圍與內容生命週期。' },
    ],
    // 在「使用範例」之後加上「功能指南與範本」入口（/products/confluence/guides|templates/）
    guides: true,
    link: { label: 'Confluence 空間治理實戰', path: 'blog/confluence-space-governance/' },

  // ── 圖片：hero 是頁首大圖；groups 的 key 對應下方 overview.groups 的 key ──
  media: {
    // framed: true 表示圖片本身已有背景設計，版面不再加色塊底
    framed: true,
    hero: "hero.png",
    groups: {"create": "create.png", "transform": "transform.png", "stay": "stay.png", "answers": "answers.png"} as Record<string, string>,
  },

  // ── 相關文章：文章的 tags 有包含下列任一個，就會出現在本頁的「相關案例與文章」──
  relatedTags: ["Confluence", "知識管理"],

  // ── 功能介紹（依原廠功能頁的架構，以繁體中文重新撰寫）──
  overview: {
    tone: 'teamwork',
    id: 'confluence-features', eyebrow: 'Confluence features', title: 'Confluence 可以做到的事',
    intro: '從脈絡出發，而不是從零開始。Confluence 把文件、討論、會議與決策變成團隊與 AI Agent 都能信任的知識。',
    sourceLabel: 'Atlassian 官方 Confluence 產品頁',
    source: 'https://www.atlassian.com/software/confluence',
    groups: [
      {
        key: 'create', label: '建立', en: 'Create', tone: 'blue',
        summary: '不必面對空白頁面，依工作性質選擇合適的內容類型，把想法快速變成文件。',
        items: [
          { title: '從提示產生草稿', text: '輸入需求，就能得到一份根據各工具既有脈絡寫成的初稿。' },
          { title: '頁面與即時文件', text: '用 Pages 留下正式文件，用 Live docs 讓多人同時編輯、即時更新。' },
          { title: '白板與資料庫', text: '在白板上發想與整理流程，用資料庫管理結構化的資訊。' },
          { title: '影片與簡報', text: '用影片說明、用簡報呈現，同一個工作區就能完成溝通。' },
        ],
      },
      {
        key: 'transform', label: '轉換', en: 'Transform work', tone: 'purple',
        summary: '同一份內容可以換成不同形式，重複的整理工作交給 AI 與 Agent。',
        items: [
          { title: '一鍵改變呈現方式', text: '把一段文字變成圖表，或把整頁內容轉成簡報，不需要手動重做。' },
          { title: '把 Agent 加進工作', text: '將工作交給內建或自訂的 Agent，把時間留給只有你能做的事。' },
          { title: '在慣用的 Agent 裡使用 Confluence', text: '透過 Rovo MCP Server 把 Confluence 接上 Claude、ChatGPT 或 IDE，Agent 隨時有正確脈絡。' },
        ],
      },
      {
        key: 'stay', label: '跟上進度', en: 'Stay up to date', tone: 'lime',
        summary: '不必逐頁閱讀也能掌握重點，並讓知識庫的內容保持可信。',
        items: [
          { title: '摘要與語音簡報', text: '把頁面與留言整理成摘要或語音簡報，在任何地方都能跟上最新進展。' },
          { title: '保持內容新鮮', text: '狀態標記與自動化會標示過期的頁面，今天的工作才能成為明天可信的脈絡。' },
          { title: '與工作項目相連', text: '透過 Teamwork Graph 連結工具、團隊與工作，脈絡會出現在你正在做的事情旁邊。' },
        ],
      },
      {
        key: 'answers', label: '找到答案', en: 'Get answers', tone: 'yellow',
        summary: '搭配 Rovo，在需要的地方找到、理解並運用組織的知識。',
        items: [
          { title: '跨工具取得答案', text: '搜尋所有已連接的知識來源，直接得到相關且準確的答案，不必在頁面與工具之間翻找。' },
          { title: '整合常用工具', text: '團隊熟悉的工具都能與 Confluence 順暢整合，知識不再分散各處。' },
          { title: '單一可信來源', text: '把分散的資訊集中起來，讓 Confluence 成為團隊文件的唯一依據。' },
        ],
      },
    ],
  },

  // ── 使用範例：who 是對象、title 是情境、text 是怎麼用 ──
  examples: [
    { who: "產品與研發團隊", title: "需求文件與會議記錄", text: "用範本寫需求規格，會議記錄直接連到 Jira 工作項目，決策的來龍去脈之後都查得到。", link: { path: 'products/confluence/templates/product-requirements/', label: '看產品需求文件範本' } },
    { who: "人資與行政", title: "員工手冊與新人報到", text: "把制度、流程與常見問題整理成一個空間，新人第一天就知道去哪裡找答案。", link: { path: 'products/confluence/templates/employee-handbook/', label: '看員工手冊範本' } },
    { who: "全公司", title: "跨部門知識庫", text: "各團隊的文件集中在同一個地方，搭配 Rovo 搜尋，用問的就能找到散落在各空間的內容。", link: { path: 'products/confluence/guides/navigate/', label: '看怎麼找到內容' } },
  ],
};
