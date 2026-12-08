// Loom 產品頁（/products/loom/）的全部內容。改這個檔案只會影響 Loom 這一頁。
// 版型在 src/pages/products/[key].astro（所有產品共用同一套結構）。
// 圖片放在 src/assets/product-media/loom/，在下面的 media 填檔名即可；沒有圖的區塊會自動改成純文字版面。
export default {
  // ── 頁首與「核心功能」四格 ──
  key: 'loom', icon: 'loom', tone: 'teamwork', name: 'Loom', category: '影片訊息與會議記錄',
    headline: '用影片把話說清楚，讓工作繼續往前',
    description: 'Loom 把螢幕錄影與會議錄製變成清楚的脈絡與下一步。錄一段畫面、邊錄邊說明，同事與 AI 工具都能立刻接手，少開許多會。',
    features: [
      { title: '螢幕錄影與截圖', text: '幾下點擊就能錄製、標註並用連結分享。' },
      { title: 'Loom AI', text: '自動產生標題、章節與摘要，並把影片轉成文件。' },
      { title: 'AI 會議記錄', text: '自動錄製會議、整理筆記與待辦事項並寄出回顧。' },
      { title: '錄給 Agent 看', text: '把畫面、點擊與網址整理成提示，直接交給 AI Agent。' },
    ],
    link: { label: 'Teamwork Collection 組合方案', path: 'solutions/#collections' },

  // ── 圖片：hero 是頁首大圖；groups 的 key 對應下方 overview.groups 的 key ──
  media: {
    hero: "hero.png",
    groups: {"record": "record.png", "screenshot": "screenshot.png", "ai": "ai.png", "meeting": "meeting.png", "agents": "agents.png"} as Record<string, string>,
  },

  // ── 功能介紹（依原廠功能頁的架構，以繁體中文重新撰寫）──
  overview: {
    tone: 'teamwork',
    id: 'loom-features', eyebrow: 'Loom features', title: 'Loom 可以做到的事',
    intro: '不只是螢幕錄影工具。Loom 把影片訊息與會議錄製，變成同事與 AI 工具都能使用的脈絡與下一步。',
    sourceLabel: 'Atlassian 官方 Loom 產品頁',
    source: 'https://www.atlassian.com/software/loom',
    groups: [
      {
        key: 'record', label: '螢幕錄影', en: 'Screen recorder',
        summary: '錄下畫面、邊錄邊說明，更新、回饋與簡報都不必再約會議。',
        items: [
          { title: '各種裝置都能錄', text: '支援 macOS、Windows 與 Chrome 擴充功能，iOS 與 Android 也能錄製畫面與聲音。' },
          { title: '用連結立即分享', text: '錄完就產生連結，可嵌入任何地方，對方能留言、回覆表情，並有字幕輔助觀看。' },
          { title: '快速編輯與標註', text: '在瀏覽器或行動 App 中剪輯，使用繪圖工具強調重點，並可加上外部連結。' },
          { title: '全新的 Mac 版 App', text: '預設 4K 錄製，可隱藏雜亂的桌面圖示、使用提詞功能、自訂鏡頭外框，並精準框選錄製範圍。' },
        ],
      },
      {
        key: 'screenshot', label: '截圖', en: 'Screenshot',
        summary: '擷取畫面後直接以連結分享，回饋更清楚。',
        items: [
          { title: '立即擷取', text: '用桌面 App、Chrome 擴充功能或快捷鍵擷取整個畫面或拖曳選取的區域。' },
          { title: '編輯與標註', text: '加上標題、文字、圖形與箭頭，幫觀看者聚焦在重點上。' },
          { title: '集中管理與分享', text: '截圖存放在 Loom 資料庫，每張都有專屬連結，並可透過隱私設定管理存取權。' },
        ],
      },
      {
        key: 'ai', label: 'Loom AI', en: 'Loom AI',
        summary: '按下錄製，其餘交給 Loom AI：自動美化影片，並把內容轉成文件。',
        items: [
          { title: '自動標題、摘要與章節', text: '觀看者在按下播放前就知道影片重點。' },
          { title: '移除贅詞與停頓', text: '自動去掉口頭禪與空白片段，訊息更清楚。' },
          { title: '把影片變成文件', text: '一鍵產生 SOP、操作指南或 Pull Request 說明，加快知識累積。' },
          { title: '建立工作項目與訊息', text: '錄下 Bug 後自動帶入細節並送到 Jira，也能產生搭配影片連結的文字訊息；支援 50 種以上語言。' },
        ],
      },
      {
        key: 'meeting', label: 'AI 會議記錄', en: 'AI meeting notes',
        summary: '連結行事曆後，Loom 自動錄製會議、整理筆記與待辦事項。',
        items: [
          { title: '專心討論，不必做筆記', text: 'Loom AI 記錄重點並追蹤待辦事項，團隊可以全程投入討論。' },
          { title: '沒出席也能跟上', text: '會議結束後自動寄出回顧信，所有人都掌握結論。' },
          { title: '單一可信來源', text: '會議與錄影中的知識和脈絡，可以在 Atlassian 產品之間被找到。' },
          { title: '把會議換成影片', text: '部分會議改用 Loom 錄影取代，或在會前先錄一段說明背景，行事曆多出空檔。' },
        ],
      },
      {
        key: 'agents', label: '錄給 Agent 看', en: 'Record for agents',
        summary: '文字提示無法呈現全貌。用錄的把任務交給 AI，就像錄給同事看一樣簡單。',
        items: [
          { title: '示範一次就好', text: '展示、圈選並說明任務，Loom 擷取畫面、點擊與網址，產生結構化的提示供任何 Agent 執行。' },
          { title: '從畫面直接動工', text: '圈出要修改的介面元素、錄下多步驟流程，或說明新功能來產生規格文件與原型。' },
          { title: '透過 Atlassian MCP 連接 AI 工具', text: '把 Loom 資料庫的脈絡帶進慣用的 AI 工具，摘要影片、擷取會議重點、整理資料庫。' },
          { title: '搭配 Rovo 找出洞察', text: '直接在 Loom 裡與 Rovo 對話，搜尋、摘要並針對錄過的內容提問。' },
        ],
      },
    ],
  },

  // ── 使用範例：who 是對象、title 是情境、text 是怎麼用 ──
  examples: [
    { who: "工程團隊", title: "用影片回報 Bug 與 Code Review", text: "錄下重現步驟或走一遍程式碼，比打一長串文字更清楚，對方有空再看、直接在時間點上留言。" },
    { who: "業務與客戶成功", title: "給客戶的產品導覽", text: "錄一段客製的操作示範寄給客戶，省下一場會議，也看得到對方看了多少。" },
    { who: "主管與遠距團隊", title: "非同步的進度更新", text: "用幾分鐘的影片取代例行會議，Loom AI 自動產生標題、摘要與章節，沒空看完也抓得到重點。" },
  ],

  // ── 影片與示範：thumb 有填就顯示縮圖，沒填顯示純色卡片 ──
  videos: [
    {"title": "Loom 產品介紹", "source": "Atlassian 官方產品頁", "href": "https://www.atlassian.com/software/loom"},
  ] as { title: string; source: string; href: string; thumb?: string }[],
};
