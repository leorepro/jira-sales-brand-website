// 各組 Collection 專屬頁（/collections/<key>/）的內容。key 對應 src/data/site.ts 的 collections。
// 內容依 Atlassian 官方各 Collection 頁面的架構，以繁體中文重新撰寫；FAQ 取自原廠頁面的常見問題。
// 版型在 src/pages/collections/[key].astro。
export type CollectionPage = {
  official: string; // 原廠頁面
  seoTitle: string;
  lede: string; // 頁首說明
  note?: string; // 頁首下方的提醒（例如搶先體驗）
  highlightsTitle: string;
  highlights: { title: string; text: string }[];
  benefitsTitle: string;
  benefits: { title: string; text: string }[];
  faq: { q: string; a: string }[];
  // 選填：運作流程（步驟、配圖與原廠影片連結）。圖片放在 src/assets/collection-media/
  flow?: { title: string; intro: string; steps: { title: string; text: string }[]; images?: { file: string; alt: string }[]; video?: { href: string; label: string; note: string } };
};

export const collectionPages: Record<string, CollectionPage> = {
  teamwork: {
    official: 'https://www.atlassian.com/collections/teamwork',
    seoTitle: 'Teamwork Collection：Jira、Confluence、Loom 協作組合',
    lede: '把團隊已經累積的脈絡，變成從想法到交付的清楚路徑。規劃、文件與交付需要的工具都在同一個地方。',
    highlightsTitle: '讓 Agent 替團隊分擔工作',
    highlights: [
      { title: '把想法變成成果', text: 'Rovo 草擬計畫、摘要進度、找出風險，協助團隊依據當下的實際狀況行動。' },
      { title: 'AI 就在團隊工作的地方', text: 'Rovo 把智慧直接帶進工作流程，在需要的時候把重要的事浮上來。' },
      { title: '把每次對話變成可留存的知識', text: 'Rovo 自動擷取、整理並呈現團隊知識，資訊不遺失，每個人都跟得上。' },
      { title: '把團隊脈絡帶進任何 AI', text: '把 Atlassian MCP Server 連到 Claude、ChatGPT 或你的 IDE，Agent 在哪裡工作都有正確的脈絡。' },
    ],
    benefitsTitle: '建立在安全、合規、可靠的平台上',
    benefits: [
      { title: '安全', text: '依團隊協作的方式設計資安防護，保護你的業務。' },
      { title: '全球合規', text: '支援持續演進的標準與法規要求，符合規範又不拖慢團隊。' },
      { title: '大規模可靠', text: '能配合最複雜的組織結構、流程與團隊擴充，每一層都把可靠性考慮進去。' },
    ],
    faq: [
      { q: 'Teamwork Collection 包含哪些產品？', a: '包含 Jira（專案規劃、追蹤與交付）、Confluence（文件與知識管理）、Loom（影片訊息與 AI 會議記錄）與 Rovo（AI 搜尋、對話與 Agent）。' },
      { q: 'Teamwork Graph 和 Teamwork Collection 是什麼關係？', a: 'Teamwork Graph 把知識、人、決策與彼此的關係連在一起，讓 Agent 帶著組織累積的脈絡行動。Teamwork Collection 裡的產品都建立在這層關聯之上。' },
      { q: '可以把 Atlassian 的工作脈絡用在其他 AI 工具嗎？', a: '可以。透過 Atlassian MCP Server，可以把脈絡連到 Claude、ChatGPT 或 IDE。' },
      { q: '想導入 Teamwork Collection 該怎麼開始？', a: '歡迎與鈦坦科技聯繫，我們會依團隊現況協助評估授權、導入與教育訓練。' },
    ],
  },
  service: {
    official: 'https://www.atlassian.com/collections/service',
    seoTitle: 'Service Collection：JSM、Assets 與 Rovo 服務管理組合',
    lede: '由 AI 驅動的高速服務管理。在同一個平台上串起整個企業的團隊，替員工與客戶提供更好的服務體驗，並讓關鍵服務持續運作。',
    highlightsTitle: 'Service Collection 可以做到的事',
    highlights: [
      { title: '讓每個團隊都能提供服務', text: '把開發、IT 與業務團隊拉在一起，提供良好的員工支援，並提升服務韌性。' },
      { title: '重新打造客戶體驗', text: '用 AI 隊友、完整的客戶脈絡與更緊密的回饋循環，提升對外支援的水準。' },
      { title: '追蹤真正重要的事', text: '看清楚相依關係，管理資產與設定項目、快速排除事件，並降低變更的風險。' },
      { title: '與 AI 協作', text: '從分流與攔截請求，到處理事件、產生知識文件，都能交給 AI 協助。' },
    ],
    benefitsTitle: '所有人都能享有的高速服務',
    benefits: [
      { title: '出色的體驗', text: '讓各團隊建立 AI 驅動的工作流程，替員工與客戶提供有脈絡、全年無休的支援。' },
      { title: '加速創新', text: '在同一個 AI 平台上串起開發、維運與支援團隊，更快交付產品與服務，並把停機時間降到最低。' },
      { title: '更好的價值', text: '快速上手，再依需要擴充，不必承擔傳統平台的成本與複雜度。' },
    ],
    faq: [
      { q: 'Service Collection 包含哪些產品？', a: 'Service Collection 是一組協助團隊為員工與客戶提供服務的應用程式與 AI 體驗，包含 Jira Service Management、Customer Service Management、Assets 與 Rovo。' },
      { q: '如何開始使用 Service Collection？', a: '可以先開始免費試用，或與我們聯繫了解方案。鈦坦科技可以協助評估與導入。' },
      { q: '這對 Jira Service Management 有什麼影響？', a: 'Jira Service Management 現在是 Service Collection 裡的一個應用程式。新客戶購買 Service Collection 就會取得 Jira Service Management；既有的 Jira Service Management 客戶會被移入 Service Collection，並取得 Customer Service Management 的使用權。' },
      { q: 'Service Collection 包含 Rovo 嗎？', a: '包含。Service Collection Standard 以上的方案內含由 Rovo 驅動的 AI 體驗與 Agent，這些功能是為請求、事件與知識管理等服務情境打造的。' },
    ],
  },
  strategy: {
    official: 'https://www.atlassian.com/collections/strategy',
    seoTitle: 'Strategy Collection：Focus、Talent、Align 的策略組合管理',
    lede: 'AI 原生的策略組合管理。讓策略在每個層級都能落實，並依據優先事項、資源、風險與資金的脈絡取得洞察。',
    highlightsTitle: '從策略意圖到實際成果',
    highlights: [
      { title: '看見偏移', text: '看出優先事項、投資與交付在哪裡開始對不上，及早回應。' },
      { title: '有把握地行動', text: '把人力、技能與 AI 對應到最重要的優先事項，找出產能缺口，在拖慢進度前先處理。' },
      { title: '推動成果', text: '把交付進度連到策略目標，評估對業務的影響並調整方向。' },
    ],
    benefitsTitle: '把策略意圖變成整個企業的實際影響',
    benefits: [
      { title: '面對策略變動不失速', text: '用涵蓋整個組合的洞察引導決策，讓策略優先事項維持在軌道上。' },
      { title: '讓人力與 AI 投資發揮更多', text: '讓人力、技能與 AI 預算對齊優先事項，把資源投在對的地方。' },
      { title: '讓團隊一起前進', text: '把優先事項、計畫與交付跨組合整合在一起，計畫改變時每個團隊仍然知道什麼最重要。' },
    ],
    faq: [
      { q: '如何購買 Strategy Collection？', a: 'Strategy Collection 是針對企業組合管理設定的方案，透過業務洽談銷售，不提供自助註冊。歡迎與鈦坦科技聯繫，我們協助評估適合的範圍。' },
      { q: 'Strategy Collection 包含哪些產品？', a: '包含三個應用程式：Focus（策略規劃與組合決策）、Talent（人力與 AI 資本管理）與 Align（企業級組合執行）。' },
      { q: '購買 Strategy Collection 需要先有其他產品嗎？', a: '最低需求是 Jira Cloud Premium。使用 Jira Free 或 Standard 的組織需要先升級，才能購買 Strategy Collection。' },
      { q: '我已經是 Jira Align 客戶，要怎麼取得整組 Collection？', a: '既有的 Jira Align 客戶可以加購 Strategy Collection 的其餘部分，啟用 Focus 與 Talent。' },
    ],
  },
  software: {
    official: 'https://www.atlassian.com/collections/software',
    seoTitle: 'Software Collection：Rovo Dev、Bitbucket 開發組合',
    lede: '又快又好地交付軟體。用 AI 原生的軟體開發生命週期，衡量並提升每個軟體團隊的生產力、品質與速度。',
    highlightsTitle: '給每個團隊的 AI 原生開發流程',
    highlights: [
      { title: 'Rovo Dev：每一步都有 AI 幫忙', text: 'Rovo Dev 橫跨 Jira、VS Code、CLI、Bitbucket 與 GitHub，可以用自然語言執行建置、驗證 PR、排除 Pipeline 問題並自動化程式碼審查。' },
      { title: 'DX：AI 時代的開發者洞察', text: '衡量開發者生產力，用數據加快速度，並掌握往 AI 輔助工程轉變的過程。' },
      { title: 'Pipelines：可擴充的 CI/CD', text: '在程式碼所在的地方建立 CI/CD 流程，由 AI 協助修復失敗的 Pipeline，不必切換工具。' },
      { title: 'Bitbucket：簡化工具鏈', text: '從規劃到上線，內建 AI、CI/CD 與 Jira 整合的原始碼管理。' },
    ],
    benefitsTitle: '改善開發者體驗並降低風險',
    benefits: [
      { title: '用 AI 減少開發流程的阻力', text: '把拖慢開發者的工作自動化，從重複的程式任務、狀態更新到文件。' },
      { title: '讓工程師更有生產力', text: '在開發者需要的時間與地點，提供他們需要的脈絡。' },
      { title: '提升工程標準', text: '透過集中的協調與 AI 建議，引導開發者採用最佳實務。' },
      { title: '掌握全貌', text: '完整檢視開發者體驗，找出阻力、更快解決問題，提升各團隊的生產力。' },
    ],
    faq: [
      { q: 'Software Collection 包含哪些產品？', a: 'Software Collection 匯集了為軟體團隊設計的 Atlassian 應用程式，包含 Rovo Dev、DX、Pipelines 與 Bitbucket。' },
      { q: '如何開始使用 Software Collection？', a: '可以與我們聯繫了解方案，也可以先從 Rovo Dev 開始。' },
      { q: '購買 Software Collection 需要先有其他產品嗎？', a: '不需要。購買 Software Collection 不必先有其他 Atlassian 應用程式。' },
      { q: '還能單獨購買個別產品嗎？', a: '可以。Collection 裡的所有應用程式仍然可以單獨購買。' },
    ],
  },
  product: {
    official: 'https://www.atlassian.com/collections/product',
    seoTitle: 'Product Collection：Feedback 與 Jira Product Discovery 產品決策組合',
    lede: '為 AI 時代更好的產品決策而生。把客戶洞察、產品優先排序與交付放進同一個地方，讓團隊有把握地打造產品。',
    note: 'Product Collection 目前透過搶先體驗計畫（Early Access Program）逐步開放。',
    highlightsTitle: 'Product Collection 可以做到的事',
    highlights: [
      { title: '客戶洞察：把回饋變成產品訊號', text: '自動從客服、業務、通話、聊天與問卷收集回饋，再由 AI 整理並浮現最重要的洞察。' },
      { title: '優先排序與路線圖', text: '讓優先排序透明、有依據。把回饋與產品訊號直接連到想法，發佈利害關係人願意支持的路線圖。' },
      { title: '貫穿流程的 AI', text: '在產品工作的各個環節使用 Rovo，把洞察、排序與交付連起來。' },
    ],
    benefitsTitle: '有把握地打造產品，不只是求快',
    benefits: [
      { title: '讓客戶洞察能被採取行動', text: '收集每個通路的客戶意見，由 AI 整理、標記並歸納出清楚的主題，團隊專注在重要的訊號而不是雜訊。' },
      { title: '加速創新', text: '優先排序有憑有據，回饋與產品訊號直接對應到想法與路線圖。' },
      { title: '串起策略與執行', text: '產品決策持續連著 Jira，脈絡流向工程團隊、進度保持可見，功能上線時客戶會收到通知。' },
    ],
    flow: {
      title: '從客戶回饋到功能上線的流程',
      intro: 'AI 工具讓產品團隊交付得更快，但什麼都做得出來的時候，選對題目更重要。原廠的介紹影片用一條流程說明 Product Collection 怎麼把洞察、路線圖與交付連起來。',
      steps: [
        { title: '收集回饋', text: 'Feedback 收集並追蹤散落在各個工具裡的回饋，不必再靠試算表整理。' },
        { title: '整理成洞察', text: 'AI 把大量回饋整理成可以採取行動、也能搜尋的洞察。' },
        { title: '排序並做成路線圖', text: '在 Jira Product Discovery 用內建的框架排出優先順序，把洞察變成路線圖。目標改變時，Rovo 協助探索不同情境、驗證調整並重新排序。' },
        { title: '用分析資料驗證', text: '可與 Pendo 等產品分析工具整合，用產品數據驗證想法。' },
        { title: '交付並通知客戶', text: '因為與 Jira 相連，脈絡從路線圖流向交付，工程團隊知道要做什麼、為什麼做。工作上線後回饋狀態更新、客戶收到通知，發行說明也會自動起草。' },
      ],
      images: [
        { file: 'product-insights.webp', alt: 'Feedback 把客戶回饋整理成洞察' },
        { file: 'product-roadmap.webp', alt: 'Jira Product Discovery 的評分排序與路線圖' },
      ],
      video: { href: 'https://www.youtube.com/watch?v=2j5AuKzspPw', label: '在 YouTube 觀看原廠介紹影片（英文，約 2 分鐘）', note: '流程依原廠 2026 年 5 月發表的影片「Introducing Atlassian Product Collection」整理。' },
    },
    faq: [
      { q: 'Product Collection 包含哪些產品？', a: '包含 Feedback、Jira Product Discovery，以及 AI 功能（含透過 Rovo 提供的功能）。' },
      { q: '如何申請 Product Collection？', a: '目前 Product Collection 透過搶先體驗計畫（Early Access Program）提供，需要先登記候補名單，Atlassian 會隨著開放範圍擴大，與符合條件的帳戶聯繫。' },
      { q: '加入搶先體驗計畫需要先有其他產品嗎？', a: '最低需求是 Jira Product Discovery Premium。使用 Jira Product Discovery Free 或 Standard 的客戶需要先升級，才符合搶先體驗計畫的資格。' },
    ],
  },
};
