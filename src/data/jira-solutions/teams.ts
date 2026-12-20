// Jira 角色頁（/products/jira/teams/<key>/）的內容。
// 依 Atlassian 原廠角色頁以繁體中文重新撰寫，不放原廠頁面上的統計數字與客戶見證。
import type { JiraTeam } from './types';

export const teams: JiraTeam[] = [
  // ── 軟體開發團隊 ──
  {
    key: 'software',
    name: '軟體開發團隊',
    short: '軟體開發',
    en: 'Jira for software teams',
    headline: '人和 AI 代理，在同一套 Jira 裡一起開發',
    lead: '從需求規格、Sprint 規劃到交給 AI 程式代理動手實作，Jira 把工作、程式碼與團隊知識串在一起。不管團隊用哪一種代理或模型，進度、決策與審查紀錄都留在同一個地方。',
    roles: [
      {
        title: '工程師',
        text: '在看板上認領工作項目、連結分支與 PR，也能把明確的小任務交給程式代理處理，自己專心在需要判斷的部分。',
        example: '後端工程師把「訂單匯出加上篩選條件」這張工作項目指派給程式代理，代理開好 PR 後，工程師在 Jira 裡看完代理的執行紀錄，再進行 Code Review 與合併。',
      },
      {
        title: '技術主管與架構師',
        text: '把需求拆成有驗收條件的工作項目，設定團隊的程式規範，確認人和代理產出的程式碼都符合標準。',
        example: '技術主管在 Epic 底下寫好規格與驗收條件，拆成數張可交給代理的子任務；每天站會前從看板確認哪些 PR 已就緒、哪些卡在等待審查。',
      },
      {
        title: '工程主管與產品經理',
        text: '用 Backlog、時程表與報表掌握版本進度，看見跨團隊相依，及早處理風險。',
        example: '產品經理在 Sprint 規劃會議中依優先順序排好 Backlog，工程主管用時程表確認 App 改版與後端 API 的相依，發現卡點就即時調整範圍。',
      },
    ],
    flow: [
      {
        step: 'Plan',
        title: '把想法變成代理能接手的任務',
        text: '從規格開始開發。在 Jira 裡寫清楚需求、拆好任務、估好工作量，從構想到實作之間少掉資訊落差。',
        img: 'plan',
        bullets: ['需求與驗收條件寫在工作項目裡', 'Epic、任務、子任務層級分明', '估算與優先順序一目了然'],
      },
      {
        step: 'Orchestrate',
        title: '指派工作給代理，過程看得見',
        text: '把工作項目指派給 Claude、Cursor、Codex、GitHub Copilot，或 Jira 原生的 Coding Agent。代理依據程式碼與組織知識工作，你隨時看得到它在做什麼。',
        img: 'orchestrate',
        bullets: ['支援多種程式代理與模型', '代理取用程式碼與團隊知識', '執行狀態即時可見'],
      },
      {
        step: 'Review',
        title: '檢查代理的每個決定',
        text: '查看代理做了哪些動作、為什麼這樣決定。完整的工作階段紀錄讓你及早發現偏離，必要時立即修正。',
        img: 'review',
        bullets: ['完整工作階段紀錄', '及早發現偏離需求', '人工審查後再合併'],
      },
      {
        step: 'Scale',
        title: '安心擴大代理的使用範圍',
        text: '讓代理依團隊的程式規範反覆執行並衡量成效，PR 準備好才送到你面前。哪些在跑、哪些卡住，一眼就知道。',
        img: 'scale',
        bullets: ['遵循團隊程式規範', 'PR 就緒才通知審查', '卡住的工作立刻看得到'],
      },
    ],
    features: [
      { title: 'Scrum 與 Kanban 看板', text: '依團隊節奏選擇 Sprint 或持續流動的看板，Backlog 排序、Sprint 規劃與每日站會都在同一處完成。' },
      { title: '指派給程式代理', text: '工作項目可以直接交給程式代理處理，人與代理的工作放在同一個看板上追蹤。' },
      { title: 'Teamwork Graph 與 Rovo MCP', text: 'Teamwork Graph 串連 Jira、Confluence、GitHub 等工具；透過 Atlassian Rovo MCP，Cursor、Claude Desktop 等 MCP 用戶端都能取用這些脈絡。' },
      { title: 'Jira for Slack', text: '在 Slack 討論串裡 @Jira，就能建立工作項目、指派給程式代理並開始修正，不必切換視窗。' },
      { title: '開發工具與 CI/CD 整合', text: '連接 Bitbucket、GitHub 與 CI/CD 工具，分支、Commit、PR 與部署狀態都顯示在工作項目上。' },
      { title: '報表與儀表板', text: '用 Sprint 報表、燃盡圖與累積流量圖掌握交付節奏，看出流程中的瓶頸。' },
    ],
    ai: {
      title: 'Rovo AI 讓開發少做重複的事',
      text: 'Rovo AI 內建在 Jira 裡，可以協助把規格拆成工作項目、整理冗長的討論串、用自然語言產生 JQL 篩選條件。Rovo 的 AI 隊友還能跨工具搜尋資料、撰寫草稿並採取行動，讓工程師把時間留給設計與審查。',
    },
    scenarios: [
      {
        title: '雙週 Sprint 開發',
        text: '產品經理整理好 Backlog，團隊在 Sprint 規劃會議挑選工作、估算點數，兩週後用 Sprint 報表回顧完成度與延誤原因。',
        template: 'scrum',
      },
      {
        title: '把小型需求交給程式代理',
        text: '技術主管在 Sprint Backlog 中標出規格明確的小任務，指派給程式代理實作，工程師負責審查代理開出的 PR。',
        template: 'sprint-backlog',
      },
      {
        title: '產品需求排序',
        text: '業務、客服回報的需求集中到產品 Backlog，產品經理依商業價值與工作量排序，決定下一個版本要做什麼。',
        template: 'product-backlog-template',
      },
      {
        title: '上線後的缺陷追蹤',
        text: '測試與客服發現的問題統一開成 Bug，依嚴重程度排序並連結到修正的 PR，確認修正後隨版本釋出。',
        template: 'bug-tracking',
      },
    ],
    templates: ['scrum', 'sprint-backlog', 'product-backlog-template', 'bug-tracking'],
    products: ['jira', 'bitbucket', 'confluence', 'jpd'],
    faq: [
      {
        q: '我們還沒有用 AI 程式代理，Jira 一樣適合嗎？',
        a: '適合。Scrum、Kanban、Backlog、Bug 追蹤與報表都是 Jira 的核心功能，團隊可以先把開發流程建立起來，之後再視需要把部分工作交給程式代理。',
      },
      {
        q: '程式碼放在 GitHub，不是 Bitbucket，可以整合嗎？',
        a: '可以。Jira 能與 GitHub、Bitbucket 等程式碼管理工具整合，在工作項目上看到分支、Commit 與 PR 的狀態。',
      },
      {
        q: '規格文件要寫在哪裡？',
        a: '常見做法是用 Confluence 撰寫產品需求與技術規格，再從頁面直接建立或連結 Jira 工作項目，讓規格與實作彼此對得上。',
      },
      {
        q: '從其他工具搬到 Jira，需要協助嗎？',
        a: '鈦坦科技提供導入顧問與教育訓練，可以協助規劃專案結構、工作流程與權限，並帶團隊熟悉日常操作。',
      },
    ],
    source: 'https://www.atlassian.com/software/jira/dev',
  },

  // ── 行銷團隊 ──
  {
    key: 'marketing',
    name: '行銷團隊',
    short: '行銷',
    en: 'Jira for marketing teams',
    headline: '好的行銷，從 Jira 開始',
    lead: '從單純的待辦事項到跨部門的大型活動，用 Jira 把行銷工作拆清楚、排好時程、追蹤進度，團隊和主管都看得到全貌。',
    roles: [
      {
        title: '產品行銷',
        text: '和產品團隊在同一套工具裡規劃、準備與上市，讓新產品的訊息與時程一致。',
        example: '新功能上線前，產品行銷在 Jira 建立上市專案，把定位文件、銷售簡報、官網更新與新聞稿拆成工作項目，並連結到研發的版本，研發延期時馬上看得到影響。',
      },
      {
        title: '內容行銷',
        text: '把內容的發想、撰寫、審稿到發布排成固定流程，把心力花在內容本身。',
        example: '內容小編每週在日曆視圖排好部落格、電子報與社群貼文，稿件完成後移到「待審」，主管核准後才進入「已排程」，再也不用在群組裡追進度。',
      },
      {
        title: '行銷主管',
        text: '掌握每個活動的交付進度與目標達成狀況，依實際情況做出決策。',
        example: '行銷主管打開儀表板，就能看到本季各活動的進度、逾期項目與各成員的工作量，在週會上直接討論卡關的地方。',
      },
    ],
    flow: [
      {
        step: 'Plan',
        title: '再複雜的活動也能拆得清楚',
        text: '把行銷活動拆成可管理的小任務，用看板、清單或時程表等視圖規劃，團隊很快就知道下一步要做什麼。',
        img: 'plan',
        bullets: ['活動拆成可追蹤的工作項目', '看板一眼看出每項工作的狀態', '依需要切換不同視圖'],
      },
      {
        step: 'Track',
        title: '所有活動排在同一張日曆上',
        text: '用一個整合的視圖掌握所有行銷活動的時程，發現撞期或資源衝突時可以提早調整。',
        img: 'track',
        bullets: ['日曆視圖看出活動重疊', '跨團隊進度一致', '截止日與負責人清楚'],
      },
      {
        step: 'Report',
        title: '目標、進度與風險都掌握在手',
        text: '用總覽儀表板追蹤目標、進度與可能的阻礙，讓團隊把力氣放在真正重要的工作上。',
        img: 'report',
        bullets: ['總覽儀表板掌握全局', '及早發現逾期與阻礙', '週會直接看報表討論'],
      },
    ],
    features: [
      { title: '自動化規則', text: '把指派、提醒、狀態更新等重複動作交給規則處理，可以自己建立，也能套用現成的自動化範本。' },
      { title: '核准流程', text: '把主管或法務審核嵌入工作流程，不必再一一追問核准進度。' },
      { title: '表單', text: '從設計需求到活動回饋問卷，用表單把各部門的需求與資訊集中收進 Jira。' },
      { title: '多種視圖', text: '看板、清單、日曆與時程表隨時切換，每個人都能用習慣的方式看同一份工作。' },
      { title: '整合常用工具', text: '透過 Atlassian Marketplace 加入團隊慣用的行銷與設計工具，資訊不必在系統間來回複製。' },
      { title: '報表與儀表板', text: '用總覽、客製化儀表板與多種內建報表追蹤每個專案的狀態。' },
    ],
    ai: {
      title: '用 Rovo AI 加快行銷工作',
      text: 'Rovo AI 內建在 Jira 裡，可以把活動企劃拆成工作項目、摘要冗長的留言討論、協助翻譯與改寫內容，也能用自然語言查詢工作進度，讓行銷人把時間花在創意上。',
    },
    scenarios: [
      {
        title: '新品上市活動',
        text: '從上市目標、素材製作、媒體邀約到上線後檢討，所有工作項目與負責人都放在同一個專案，產品與業務也看得到進度。',
        template: 'go-to-market',
      },
      {
        title: '季度整合行銷活動',
        text: '把廣告、社群、實體活動等子項目拆開管理，用時程表看出各項的先後與相依，確保同一天上線。',
        template: 'campaign-management',
      },
      {
        title: '每月內容排程',
        text: '部落格、電子報、社群貼文排在日曆上，每篇內容都有撰稿、審稿與發布狀態，主管一眼看出哪些內容還沒到位。',
        template: 'content-calendar',
      },
      {
        title: '電子報發送流程',
        text: '從名單確認、文案、設計、測試信到正式發送，每個步驟都有負責人與檢查點，減少發錯或漏發。',
        template: 'email-campaign',
      },
    ],
    templates: ['campaign-management', 'content-calendar', 'email-campaign', 'go-to-market'],
    products: ['jira', 'confluence', 'loom'],
    faq: [
      {
        q: '行銷團隊不懂敏捷，也能用 Jira 嗎？',
        a: '可以。行銷團隊多半從簡單的看板與日曆開始，工作狀態只要「待辦、進行中、待審、完成」幾個欄位就能運作，不需要先學 Scrum。',
      },
      {
        q: '其他部門要提需求給行銷，該怎麼收？',
        a: '可以用 Jira 的表單建立需求入口，讓業務或產品團隊填寫需求內容、期限與附件，送出後直接成為行銷看板上的工作項目。',
      },
      {
        q: '和研發用同一套 Jira，會不會互相干擾？',
        a: '不會。行銷可以有自己的專案、欄位與工作流程，同時又能連結研發的版本或 Epic，需要時看得到彼此的進度。',
      },
      {
        q: '導入時有人可以協助設定嗎？',
        a: '鈦坦科技提供導入顧問與教育訓練，可以依團隊的活動流程規劃專案、表單與自動化規則。',
      },
    ],
    source: 'https://www.atlassian.com/jira/solutions/marketing',
  },

  // ── 設計團隊 ──
  {
    key: 'design',
    name: '設計團隊',
    short: '設計',
    en: 'Jira for design teams',
    headline: '在 Jira 裡做設計，脈絡都在手邊',
    lead: '和產品對齊需求、分享設計稿、準時交付，不必犧牲創意。Jira 讓設計工作和產品開發、行銷活動放在一起追蹤。',
    roles: [
      {
        title: '產品設計師',
        text: '和產品經理、工程師對齊需求與時程，安心規劃與設計流暢的使用者體驗。',
        example: 'UI/UX 設計師把 Figma 設計稿嵌入 Jira 工作項目，工程師在同一張卡片上就看得到最新版本與設計說明，不用再問「哪一版才是對的」。',
      },
      {
        title: '視覺設計師',
        text: '減少行政瑣事，把時間花在推動創意設計上。',
        example: '行銷部門透過表單提出 Banner 需求，填好尺寸、文案與期限，設計師直接從看板認領，修改意見都留在工作項目的留言裡。',
      },
      {
        title: '設計主管',
        text: '掌握交付進度與團隊目標，依實際脈絡安排資源與優先順序。',
        example: '設計主管每週從報表查看各設計師手上的工作量與待審稿件，把臨時插單分配給有餘裕的成員，避免有人被淹沒。',
      },
    ],
    flow: [
      {
        step: 'Plan',
        title: '不慌亂的設計衝刺',
        text: '快速記錄需求、分配人力，並透過 Figma 整合把最新設計稿嵌進 Jira，團隊隨時看到同一版。',
        img: 'plan',
        bullets: ['需求與設計稿放在一起', 'Figma 設計稿即時同步', '設計衝刺有明確範圍'],
      },
      {
        step: 'Track',
        title: '設計工作和其他團隊一起排',
        text: '把設計時程和產品開發、行銷活動排在同一個日曆，對齊上線日期與商業目標。',
        img: 'track',
        bullets: ['跨團隊時程一次看', '提早發現撞期', '設計與上線日期對齊'],
      },
      {
        step: 'Report',
        title: '少一點行政，多一點創作',
        text: '用報表掌握交付項目、審稿循環與可能的阻礙，讓團隊專心做最擅長的事。',
        img: 'report',
        bullets: ['審稿循環清楚可追', '待辦與逾期一目了然', '工作量分配更平均'],
      },
    ],
    features: [
      { title: '整合設計工具', text: '整合 Figma、Adobe 等設計工具，把設計檔直接嵌入 Jira 工作項目。' },
      { title: '自動化規則', text: '自動處理任務指派、索取回饋等繁瑣步驟，可以自己建立，也能套用範本。' },
      { title: '自訂工作流程', text: '用自訂狀態與轉換建立符合團隊設計流程的工作流程，例如草稿、內部審查、客戶確認、定稿。' },
      { title: '核准流程', text: '需要主管或需求方簽核時，把核准步驟嵌入專案，不必一再追問。' },
      { title: '表單', text: '用拖拉式表單建立器收集設計需求與回饋，需求資訊一次到位。' },
      { title: '報表與儀表板', text: '掌握交付進度、審稿次數與團隊工作量，作為排程與資源調整的依據。' },
    ],
    ai: {
      title: '用 Rovo AI 減少設計以外的雜事',
      text: 'Rovo AI 內建在 Jira 裡，可以把需求描述整理成清楚的工作項目、摘要冗長的回饋留言、協助撰寫設計說明，讓設計師少花時間在行政工作，多花時間在設計上。',
    },
    scenarios: [
      {
        title: '官網改版',
        text: '從資訊架構、線框圖、視覺設計到前端切版，每個階段都有負責人與審查關卡，產品與工程隨時看得到進度。',
        template: 'web-design-process',
      },
      {
        title: '行銷素材需求池',
        text: '各部門用表單提出素材需求，設計團隊依優先順序與期限排入看板，完成的檔案直接附在工作項目上交付。',
        template: 'asset-creation',
      },
      {
        title: '活動視覺製作',
        text: '配合行銷活動的時程，把主視覺、社群圖、廣告素材拆成工作項目，與行銷團隊共用同一個活動專案。',
        template: 'campaign-management',
      },
      {
        title: '社群圖文排程',
        text: '和內容團隊共用日曆，提前看到下個月要發布的貼文，預留設計與修改的時間。',
        template: 'content-calendar',
      },
    ],
    templates: ['web-design-process', 'asset-creation', 'campaign-management', 'content-calendar'],
    products: ['jira', 'confluence', 'loom'],
    faq: [
      {
        q: '設計師不習慣用專案管理工具，上手會很難嗎？',
        a: '設計團隊通常從看板開始，只要把卡片從左拖到右就能更新狀態。介面可以依團隊需求簡化，不必一開始就用到所有功能。',
      },
      {
        q: 'Figma 的設計稿可以直接放進 Jira 嗎？',
        a: '可以。透過 Figma 整合，設計稿能嵌入 Jira 工作項目，設計更新時，團隊看到的也是最新版本。',
      },
      {
        q: '怎麼避免需求方一直用通訊軟體插單？',
        a: '可以建立設計需求表單作為唯一入口，請需求方填寫尺寸、用途與期限，再搭配核准流程與優先順序，插單也有規則可循。',
      },
      {
        q: '有沒有人可以協助規劃設計團隊的流程？',
        a: '鈦坦科技提供導入顧問與教育訓練，可以依團隊的審稿與交付方式設計工作流程與表單。',
      },
    ],
    source: 'https://www.atlassian.com/jira/solutions/design',
  },

  // ── 營運團隊 ──
  {
    key: 'operations',
    name: '營運團隊',
    short: '營運',
    en: 'Jira for operations teams',
    headline: '好的流程，從 Jira 開始',
    lead: '從流程控管到資源管理，用 Jira 理清複雜的作業流程，讓跨部門協作有跡可循，更快交出成果。',
    roles: [
      {
        title: '營運管理',
        text: '把作業流程視覺化、消除瓶頸、分配資源、持續改善流程，並把日常工作和公司目標連在一起。',
        example: '營運經理把新分店開幕的籌備工作排在時程表上，裝修、人員招募、系統建置與教育訓練各有負責人，任何一項延遲都能立即看到對開幕日的影響。',
      },
      {
        title: '產品營運',
        text: '橫跨研發、行銷、業務等部門，讓各團隊的工作與資訊順暢銜接。',
        example: '產品營運人員在 Jira 追蹤新方案上線的跨部門清單，研發的功能進度、行銷的素材、客服的教育訓練都連到同一個 Epic，上線前一週就能確認還缺什麼。',
      },
      {
        title: '供應鏈與物流',
        text: '用 Jira 改善採購作業：集中收需求、排定優先順序，並持續優化流程。',
        example: '採購人員透過表單收到各部門的設備請購，依金額走不同的核准關卡，核准後追蹤報價、下單、到貨與驗收，每筆請購的狀態都查得到。',
      },
    ],
    flow: [
      {
        step: 'Plan',
        title: '從各自為政到協同合作',
        text: '把各團隊的專案串在同一條時程表上，推行新流程時，誰在做什麼、什麼時候完成都清清楚楚。',
        img: 'plan',
        bullets: ['跨團隊專案排在同一條時程', '相依關係清楚標示', '新流程推行有步驟可循'],
      },
      {
        step: 'Track',
        title: '隨時準備好面對意外',
        text: '持續掌握日期、人力與庫存狀況，問題還沒擴大就先看見，讓團隊永遠快一步。',
        img: 'track',
        bullets: ['狀態總覽一眼掌握', '日期與人力即時監控', '風險提早浮現'],
      },
      {
        step: 'Report',
        title: '採購需求一張表單搞定',
        text: '給同仁一個統一的地方提出物品或庫存申請。表單幾分鐘就能設定好，省下大量來回確認的時間。',
        img: 'report',
        bullets: ['統一的請購入口', '必填欄位一次收齊資訊', '送出即成為可追蹤的工作項目'],
      },
    ],
    features: [
      { title: '多種視圖', text: '時程表、清單、看板、日曆等視圖隨時切換，每個人都能用適合的方式工作。' },
      { title: '自動化規則', text: '少花時間在重複的行政工作上，可以自己建立規則，也能套用自動化範本。' },
      { title: '目標連結', text: '把工作項目連到公司目標，看出每項成果如何推動整體計畫。' },
      { title: '表單', text: '從內部申請到徵求建議書（RFP），用表單把資訊與工作集中到同一處。' },
      { title: '整合常用工具', text: '透過 Atlassian Marketplace 加入團隊常用的工具，讓資料在系統之間流通。' },
      { title: '報表與儀表板', text: '用總覽、客製化儀表板與多種內建報表追蹤各專案的狀態。' },
    ],
    ai: {
      title: '用 Rovo AI 簡化規劃與流程',
      text: 'Rovo AI 內建在 Jira 裡，可以協助把作業計畫拆成工作項目、摘要跨部門的討論、用自然語言查詢逾期或卡關的項目，讓營運團隊更快完成規劃與追蹤。',
    },
    scenarios: [
      {
        title: '標準作業流程管控',
        text: '把例行的作業流程建成工作流程，每個步驟都有負責人與檢核點，流程調整時也留下紀錄，方便持續改善。',
        template: 'process-control',
      },
      {
        title: '內部規章修訂',
        text: '公司政策或作業辦法要修訂時，從草擬、法務審閱、主管核准到公告，每個階段都有紀錄可查。',
        template: 'policy-management',
      },
      {
        title: '請購與採購追蹤',
        text: '各部門用表單提出請購，依規則送交核准，採購人員追蹤報價、下單、到貨與驗收，請購人隨時查得到進度。',
        template: 'procurement',
      },
      {
        title: '年度活動籌辦',
        text: '尾牙、教育訓練或客戶活動的場地、廠商、物資與報名，拆成工作項目排在時程表上，分工與期限清楚。',
        template: 'event-planning',
      },
    ],
    templates: ['process-control', 'policy-management', 'procurement', 'event-planning'],
    products: ['jira', 'confluence', 'jsm'],
    faq: [
      {
        q: 'Jira 不是給工程師用的嗎？營運團隊適合嗎？',
        a: '適合。Jira 提供營運、採購、行政等業務團隊適用的範本與視圖，可以從簡單的清單或看板開始，不需要具備軟體開發背景。',
      },
      {
        q: '請購單需要依金額走不同的核准流程，做得到嗎？',
        a: '可以透過工作流程與自動化規則，依欄位內容把工作項目送到不同的核准步驟。實際設定方式會依公司的核決權限而定。',
      },
      {
        q: '如果要收的是全公司的服務申請，用 Jira 還是 Jira Service Management？',
        a: '部門內部或少量申請可以用 Jira 的表單；若需要服務入口網站、服務水準管理與大量申請處理，建議搭配 Jira Service Management。',
      },
      {
        q: '導入時可以協助規劃流程嗎？',
        a: '鈦坦科技提供導入顧問與教育訓練，可以協助把現有的作業流程轉換成 Jira 的工作流程、表單與自動化規則。',
      },
    ],
    source: 'https://www.atlassian.com/jira/solutions/operations',
  },

  // ── IT 團隊 ──
  {
    key: 'it',
    name: 'IT 團隊',
    short: 'IT',
    en: 'Jira for IT teams',
    headline: '讓 IT 專案交付更輕鬆',
    lead: '從問題追蹤到變更管理，用 Jira 讓 IT 專案更有條理，為內部團隊提供穩定可靠的服務。',
    roles: [
      {
        title: 'IT 維運',
        text: '把重複性工作自動化、改善流程，持續提升系統的穩定度。',
        example: 'IT 維運人員把每月的伺服器修補作業建成固定流程，自動化規則在排程日建立工作項目並指派負責人，完成後自動通知相關部門。',
      },
      {
        title: 'IT 服務',
        text: '從系統移轉到軟體部署，把複雜的專案拆成可以逐步完成的工作。',
        example: 'IT 團隊導入新的 ERP 系統時，把資料移轉、權限設定、測試與教育訓練拆成 Epic 與工作項目，用相依關係標出哪些步驟必須先完成。',
      },
      {
        title: '資訊安全',
        text: '掌握各項工作流程的全貌，讓技術專案與企業目標一致，做出更好的決策。',
        example: '資安人員把弱點掃描的結果開成工作項目，依風險等級設定處理期限，並用儀表板追蹤各系統的修補進度，稽核前就能提出完整紀錄。',
      },
    ],
    flow: [
      {
        step: 'Plan',
        title: '完整掌握工作脈絡',
        text: '用彈性的視圖建立、排序並追蹤問題、里程碑與交付項目，IT 團隊手上的工作一清二楚。',
        img: 'plan',
        bullets: ['問題與專案集中管理', '依優先順序排序', '里程碑與交付項目清楚'],
      },
      {
        step: 'Track',
        title: '和內部團隊更好地協作',
        text: '用拖拉式表單建立器收集內部的需求與問題，回應與處理過程都有紀錄。',
        img: 'track',
        bullets: ['表單收齊必要資訊', '需求直接成為工作項目', '處理進度提出人看得到'],
      },
      {
        step: 'Report',
        title: '用數據持續改善',
        text: '透過摘要、儀表板與洞察報表，以即時資料提升團隊表現。',
        img: 'report',
        bullets: ['即時儀表板', '週期時間與部署頻率', '找出流程瓶頸'],
      },
    ],
    features: [
      { title: '可自訂的範本', text: '看板、清單或其他形式，Jira 的範本可以依團隊的工作方式調整。' },
      { title: '自動化規則', text: '少花時間在重複作業上，可以自己建立規則，也能套用自動化範本。' },
      { title: '洞察與指標', text: '內建報表與分析功能，從部署頻率到週期時間拆解都能衡量。' },
      { title: '版本與部署管理', text: '連接原始碼管理與 CI/CD 工具，追蹤工作項目在交付流程中的每個階段。' },
      { title: '相依關係', text: '標示工作之間的關聯，提早發現並處理阻礙。' },
      { title: '自訂篩選條件', text: '讓 AI 協助產生 JQL（Jira Query Language）篩選條件，從不同角度檢視所有工作。' },
    ],
    ai: {
      title: '用 Rovo AI 加快 IT 工作',
      text: 'Rovo AI 內建在 Jira 裡，可以用自然語言產生 JQL 篩選條件、摘要冗長的問題討論、協助把專案計畫拆成工作項目，讓 IT 團隊更快找到資訊、更快採取行動。',
    },
    scenarios: [
      {
        title: '內部 IT 服務台',
        text: '同仁透過服務入口提出帳號、設備或軟體申請，IT 人員依類別與優先順序處理，事件、變更與問題都有完整紀錄。',
        template: 'it-service-management',
      },
      {
        title: '系統導入專案',
        text: '以 Sprint 推進新系統的建置與測試，每兩週和需求部門確認成果，範圍變動時也能即時調整。',
        template: 'scrum',
      },
      {
        title: '內部系統問題追蹤',
        text: '內部系統的錯誤回報統一開成工作項目，依影響範圍排定修正順序，修正後通知回報人確認。',
        template: 'bug-tracking',
      },
      {
        title: '例行維運作業管控',
        text: '備份檢查、權限盤點、修補更新等例行作業建成標準流程，每次執行都有負責人與完成紀錄，方便稽核。',
        template: 'process-control',
      },
    ],
    templates: ['it-service-management', 'scrum', 'bug-tracking', 'process-control'],
    products: ['jira', 'jsm', 'guard', 'confluence'],
    faq: [
      {
        q: 'IT 團隊該用 Jira 還是 Jira Service Management？',
        a: '兩者常一起使用。IT 專案、系統導入與內部開發適合用 Jira 管理；面對同仁的服務請求、事件與變更管理，則適合用 Jira Service Management，兩邊的工作項目可以互相連結。',
      },
      {
        q: '可以和現有的 CI/CD 與原始碼管理工具整合嗎？',
        a: '可以。Jira 能連接常見的原始碼管理與 CI/CD 工具，在工作項目上看到建置與部署狀態。',
      },
      {
        q: '如何管理 Atlassian 雲端產品的帳號與安全政策？',
        a: '可以搭配 Atlassian Guard，集中管理使用者存取、單一登入與安全政策，並掌握組織內 Atlassian 雲端產品的使用狀況。',
      },
      {
        q: '導入時有人可以協助嗎？',
        a: '鈦坦科技提供導入顧問與教育訓練，可以協助規劃 IT 團隊的專案結構、工作流程與權限，並與 Jira Service Management 一起設計。',
      },
    ],
    source: 'https://www.atlassian.com/jira/solutions/it',
  },
];
