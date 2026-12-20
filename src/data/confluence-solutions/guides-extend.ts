// Confluence 指南（延伸應用與整合）：整合總覽、Jira、Jira Service Management、Loom、Slack／Microsoft Teams、資料洞察。
// 內容依 Atlassian 原廠指南頁以繁體中文重新撰寫，媒體順序對應原廠頁面。
import type { CfGuide } from './types';

export const guidesExtend: CfGuide[] = [
  // ───────────── 整合總覽 ─────────────
  {
    slug: 'integrations',
    group: 'extend',
    name: 'Confluence 可以整合哪些工具？',
    short: '整合與擴充',
    en: 'Confluence integrations',
    summary: '用 Rovo Connectors、Rovo MCP 與 Atlassian Marketplace 應用程式，把 Confluence 接上團隊每天在用的工具。',
    lead: '團隊的資料散落在各種工具裡，Confluence 可以把它們接起來。透過 Rovo Connectors 把其他應用程式的知識帶進 Atlassian，透過 Rovo MCP 讓外部 AI 助理讀取 Confluence 內容，再加上 Atlassian Marketplace 上的應用程式，補齊 Confluence 原生沒有的功能。',
    sections: [
      {
        id: 'what-are-integrations',
        title: '什麼是 Confluence 整合？',
        text: 'Confluence 整合是把 Confluence 和團隊已經在用的工具連起來，集中資訊，也擴充 Confluence 本身能做的事。Atlassian Marketplace 上有大量可直接安裝到工作區的應用程式，能補上原生沒有的功能，或把 Confluence 接到其他服務。',
        bullets: [
          '常見類型：團隊協作、文件管理、圖表與流程圖、主題與版面、原型與投票',
          'Rovo Connectors 與 Rovo MCP 可把 Google Drive、Slack、Salesforce、GitHub、Microsoft Teams 等工具的知識納入 AI 搜尋、對話與工作流程',
        ],
        media: { type: 'image', file: 'integrations-1', alt: 'Confluence 頁面整合影片、Jira 與 Figma 連結的成果頁範例' },
      },
      {
        id: 'rovo-connectors',
        title: 'Rovo Connectors：把其他工具的知識帶進來',
        text: 'Confluence 與 AI 的整合有兩個方向。Rovo Connectors 負責把其他應用程式的內容帶進 Atlassian，讓搜尋、對話與 Rovo 代理都能跨工具找到答案。',
        bullets: [
          'Google Drive：從文件取得洞察與答案，檔案納入統一搜尋',
          'Microsoft Teams：讓 Teams 訊息可以在 Confluence 裡被搜尋到',
          'Slack：在 Confluence 裡搜尋 Slack 上的決策與公告',
          'SharePoint：從 SharePoint 文件取得答案，並把檔案帶進 Confluence',
          'GitHub：跨 PR、Issue、Commit 與 Repo 搜尋開發相關資訊',
        ],
        media: { type: 'image', file: 'integrations-2', alt: 'Confluence 的 Rovo Connectors 連接器清單' },
      },
      {
        id: 'rovo-mcp',
        title: 'Rovo MCP：讓外部 AI 助理讀懂 Confluence',
        text: '另一個方向是 Rovo MCP：透過標準介面，讓你慣用的 AI 助理直接讀取 Confluence 內容並執行動作，例如找出正確的頁面、摘要規格文件，不必切換分頁。',
        bullets: [
          'Claude：把 Confluence 帶進研究與寫程式的工作流程',
          'Cursor：寫程式時直接引用 Confluence 文件與規格',
          'ChatGPT：依團隊工作區的脈絡，在 Confluence 建立代理商簡報',
          'Google Gemini：在 Gemini 的對話與工作流程中引用 Confluence 知識',
        ],
        media: { type: 'video', file: 'integrations-v1', alt: '外部 AI 助理透過 Rovo MCP 讀取 Confluence 內容的示範' },
      },
      {
        id: 'team-collaboration-apps',
        title: '團隊協作應用程式',
        text: '把 Confluence 接上團隊常用的協作工具，大家就不必在不同應用程式之間來回切換。',
        bullets: [
          'Microsoft Teams：不離開 Teams 就能建立、編輯 Confluence 頁面並協作',
          'Slack：接收 Confluence 通知、看到連結預覽，並直接在 Slack 回覆留言',
          'Loom：原生嵌入 Confluence，不需安裝，可在任何頁面錄製與分享影片',
        ],
        media: { type: 'video', file: 'integrations-v2', alt: 'Confluence 與團隊協作工具整合的操作示範' },
      },
      {
        id: 'charts-and-diagrams',
        title: '圖表與流程圖',
        text: '一張好圖勝過好幾段文字。這類應用程式讓你直接在 Confluence 頁面中製作並嵌入視覺內容。',
        bullets: [
          'Mermaid Diagrams：用程式碼產生流程圖、循序圖、甘特圖等',
          'Table Filter and Charts：把 Confluence 表格轉成長條圖、圓餅圖等圖表',
          'Confluence 本身也內建白板，可畫流程圖、心智圖、排優先順序，並即時一起腦力激盪',
        ],
      },
      {
        id: 'document-management',
        title: '文件管理',
        text: '用應用程式把各處的文件集中到 Confluence，讓頁面成為團隊的單一資訊來源。',
        bullets: [
          'Google Drive：貼上連結並使用智慧連結的嵌入檢視，直接在 Confluence 裡編輯',
          'SharePoint：從 SharePoint 與 OneDrive 上傳並同步 Excel、PowerPoint、Word 檔案到頁面',
          'Comala Document Management：指派審閱或核准者、自訂文件流程，並以電子簽核維持合規',
          '把 Google Drive 與 SharePoint 接上 Rovo，檔案就能成為 AI 工作流程的一部分',
        ],
        media: { type: 'image', file: 'integrations-3', alt: '在 Confluence 頁面中嵌入 Google 試算表' },
      },
      {
        id: 'themes-and-styling',
        title: '主題與版面',
        text: '想讓頁面更有自己的風格，可以用這些應用程式增加排版與設計元素。',
        bullets: [
          'Optics：加入分頁標籤、圖片輪播、按鈕等視覺呈現',
          'Render Markdown：在頁面中使用 Markdown，並為程式碼區塊加上語法標示',
          'Aura：加入按鈕、輪播、倒數計時，讓讀者注意力停在重點上',
          'Mosaic：加入分頁、提示框，在表格中巢狀放置元素，排出更複雜的版面',
        ],
      },
      {
        id: 'prototyping-and-voting',
        title: '原型與投票',
        text: '想分享點子、蒐集回饋再對外呈現，可以用這些整合工具。',
        bullets: [
          'Balsamiq Wireframes：直接在 Confluence 裡快速畫線框圖，和團隊分享想法',
          'ConfiForms：建立表單，用來蒐集回饋、做問卷或投票',
          'Polls for Confluence：在頁面加入投票，快速收集意見',
        ],
      },
    ],
    products: ['confluence', 'loom'],
    source: 'https://www.atlassian.com/software/confluence/resources/guides/extend-functionality/integrations',
  },

  // ───────────── Confluence × Jira ─────────────
  {
    slug: 'confluence-jira',
    group: 'extend',
    name: 'Confluence 與 Jira 怎麼一起用？',
    short: '搭配 Jira',
    en: 'Tutorial: Using Confluence Cloud and Jira together',
    summary: '連結 Confluence 與 Jira 空間，讓文件與工作項目互相引用、互相建立，專案脈絡與進度都在同一處。',
    lead: 'Jira 負責規劃與追蹤專案工作，Confluence 負責整理過程中產生的想法、內容與檔案。兩者連結後，工作項目可以直接附上相關文件，文件裡也能即時看到 Jira 進度，團隊不再需要共用磁碟和資料夾，也少了很多來回切換。',
    sections: [
      {
        id: 'link-confluence-and-jira',
        title: '連結 Confluence 與 Jira 空間',
        text: '第一步是把 Jira 空間連到存放專案文件的 Confluence 空間，之後就能在 Jira 裡檢視、建立與編輯頁面和白板。再互相加上捷徑，兩邊切換只要一下。',
        bullets: [
          '在 Jira 空間的導覽列點「Pages」，選「Connect to Confluence」，再搜尋要連結的 Confluence 空間',
          '在 Confluence 左側欄點「+」新增捷徑，貼上 Jira 空間網址並命名',
          '管理員可在 Jira 空間導覽列用「Add Shortcut」加入 Confluence 頁面捷徑',
          '連結後，Jira 的分享、提及與留言通知也會出現在 Confluence 通知中',
        ],
        media: { type: 'video', file: 'confluence-jira-v1', alt: '在 Jira 空間把專案連結到 Confluence 空間的操作' },
      },
      {
        id: 'use-confluence-in-jira',
        title: '在 Jira 裡檢視、建立與編輯頁面',
        text: 'Jira 空間連上 Confluence 後，不必離開 Jira 就能使用 Confluence 的頁面、Live Doc 與白板。點選頁面會在內嵌視窗開啟，也能從空白頁或範本新增內容。',
        bullets: [
          '在空間的 Pages 區塊點選頁面，即在 Jira 內開啟',
          '新增頁面時可選空白頁或範本',
          '滑鼠移到內嵌頁面上點鉛筆圖示，就能直接編輯',
        ],
        media: { type: 'image', file: 'confluence-jira-1', alt: '在 Jira 任務中建立 Confluence 頁面或白板的畫面' },
      },
      {
        id: 'add-confluence-to-work-items',
        title: '把頁面、Live Doc 與白板加到 Jira 工作項目',
        text: '在工作項目裡直接附上文件，任務的背景脈絡就不會遺漏。從工作項目建立的頁面、Live Doc 或白板會自動連結，並列在「Confluence Content」區塊。',
        bullets: [
          '在工作項目點「+（Add or create related work）」旁的下拉選單，選 Page、Live Doc 或 Whiteboard 後建立',
          '新內容會自動連結到工作項目，且可以直接在 Jira 裡編輯',
          '把 Confluence 網址貼進工作項目描述會變成 Smart Link，可設定為 URL、Inline、Card 或 Embed 顯示',
          '反過來，貼在 Confluence 頁面、Live Doc 或白板裡的 Jira 網址，也會出現在該工作項目的 Confluence 內容區塊',
        ],
        media: { type: 'video', file: 'confluence-jira-v4', alt: 'Jira 工作項目中顯示已連結的 Confluence 頁面' },
      },
      {
        id: 'create-single-work-item',
        title: '從 Confluence 建立單一 Jira 工作項目',
        text: '在 Confluence 頁面或 Live Doc 反白一段文字，就能把它變成 Jira 工作項目，反白內容會自動帶入描述，建立後也會連回原頁面。',
        bullets: [
          '反白文字後，在浮動工具列點「...」，選「+ Create Jira work item」',
          '在對話框設定空間、類型、摘要等欄位後按 Create',
          '開啟「Use AI to generate summary and description」，可由 AI 依反白內容預填摘要與描述',
          '編輯頁面時也能直接建立，不必先發布頁面',
        ],
        media: { type: 'video', file: 'confluence-jira-v7', alt: '在 Confluence 反白時程表文字並建立 Jira 工作項目' },
      },
      {
        id: 'create-multiple-work-items',
        title: '一次建立多個 Jira 工作項目',
        text: '專案計畫或需求文件寫好後，可以一次轉成多筆 Jira 工作，從規劃直接銜接到執行。',
        bullets: [
          '表格轉換：選取表格中多列的儲存格，點「...」選「Create Jira work items」，設定空間、工作類型與欄位對應後按「Create all」',
          'AI 批次建立：在頁面點「Ask Rovo AI」並選「Create Jira work item」，AI 會掃描頁面並列出建議任務，檢查、增刪後一次建立（需先啟用 AI）',
          '白板便利貼：點便利貼選「+ Create a Jira work item」，建立後便利貼會換成工作項目連結',
        ],
        media: { type: 'video', file: 'confluence-jira-v9', alt: '用 AI 掃描 Confluence 頁面並批次建立 Jira 工作項目' },
      },
      {
        id: 'track-jira-in-confluence',
        title: '在 Confluence 裡追蹤 Jira 工作',
        text: '把 Jira 連結貼到 Confluence 頁面，發布後會顯示工作項目編號、標題、類型與目前狀態；Jira 工作項目上也會出現這個頁面的連結。',
        bullets: [
          '白板底部工具列選「Import from Jira」，可搜尋並匯入一或多個工作項目',
          '把白板網址貼進 Jira 工作項目描述並設為 Embed，即可在 Jira 裡直接操作白板',
          '輸入「/jira」可插入動態工作項目清單，支援用 JQL、篩選器或關鍵字搜尋，並以表格或數量呈現',
          'Jira 工作項目收集器（Work Item Collector）可在頁面放一個按鈕，讓看得到頁面的人填表單建立 Jira 工作項目',
        ],
        media: { type: 'video', file: 'confluence-jira-v10', alt: '在 Confluence 頁面中顯示 Jira 工作項目狀態' },
      },
      {
        id: 'jira-roadmap-in-confluence',
        title: '把 Jira 時程表放進 Confluence',
        text: '把即時更新的 Jira 時程表嵌入頁面，分享規劃與進度時就不必另外複製貼上。',
        bullets: [
          '編輯頁面時點「+」插入，選「Jira Road Map」，挑選時程表或計畫後插入',
          '也可以輸入「/jira roadmap」，貼上 Jira 網址並選擇空間與看板',
        ],
        media: { type: 'image', file: 'confluence-jira-3', alt: '在 Confluence 頁面用巨集加入 Jira 時程表' },
      },
      {
        id: 'embed-jira-reports',
        title: '用 Smart Link 嵌入 Jira 報表內容',
        text: '利害關係人多的時候，清楚的進度呈現很重要。複製 Jira 內容的網址，貼到 Confluence 編輯中的頁面，就會自動變成 Smart Link 預覽。',
        bullets: [
          '支援 Jira 看板、Backlog、儀表板與小工具、版本發布',
          '點預覽可調整顯示設定，完成後儲存或發布頁面',
        ],
        media: { type: 'video', file: 'confluence-jira-v13', alt: '在 Confluence 頁面嵌入 Jira 儀表板' },
      },
      {
        id: 'jira-report-template',
        title: '用 Jira Report 範本產生報告',
        text: 'Jira Report 範本可以快速分享目前版本的進度，或整理兩次發布之間的變更紀錄。',
        bullets: [
          '用 Jira Report 範本建立頁面，選擇要報告的 Jira 空間',
          '範本會自動產生狀態報告，依優先順序、工作類型等欄位繪製圓餅圖',
          '可改選其他欄位，呈現對團隊與利害關係人最重要的資訊',
        ],
        media: { type: 'video', file: 'confluence-jira-v14', alt: '在 Confluence 範本庫選用 Jira Report 範本' },
      },
      {
        id: 'sprint-retrospective',
        title: '結束 Sprint 時直接建立回顧',
        text: '在 Jira 完成 Sprint 時，可以順手在 Confluence 建立回顧頁面或白板，記錄團隊的想法，回顧內容也會連回該 Sprint。',
        bullets: [
          '在 Jira 的 Sprint 中按「Complete Sprint」，勾選「Create a retrospective for this sprint」',
          '選擇 Confluence 空間或上層位置，再選 Confluence Page 或 Whiteboard 後建立',
          'Jira 會產生含 Sprint 相關連結與資訊的頁面或白板，有預設範本時會套用',
        ],
        media: { type: 'video', file: 'confluence-jira-v15', alt: '在 Jira 完成 Sprint 並建立 Confluence 回顧' },
      },
    ],
    faq: [
      {
        q: 'Confluence 和 Jira 要怎麼開始連結？',
        a: '在 Jira 空間導覽列的「Pages」點「Connect to Confluence」，搜尋並選擇要連結的 Confluence 空間即可。之後就能在 Jira 裡檢視、建立與編輯 Confluence 頁面和白板。',
      },
      {
        q: '能把 Confluence 的需求表格直接變成 Jira 任務嗎？',
        a: '可以。在頁面或 Live Doc 選取表格中多列的儲存格，點「...」選「Create Jira work items」，設定空間、工作類型與欄位對應後按「Create all」，所有工作項目會一次建立並回填到表格中。',
      },
    ],
    products: ['confluence', 'jira'],
    templates: ['retrospective', 'product-requirements', 'project-plan'],
    source: 'https://www.atlassian.com/software/confluence/resources/guides/extend-functionality/confluence-jira',
  },

  // ───────────── Confluence × JSM ─────────────
  {
    slug: 'confluence-jsm',
    group: 'extend',
    name: '用 Confluence 為 Jira Service Management 建立知識庫',
    short: '搭配 JSM 知識庫',
    en: 'Tutorial: using Confluence and Jira Service Management together',
    summary: '把 Confluence 空間連結為 Jira Service Management 知識庫，讓客戶自助找答案，客服人員也能邊處理請求邊引用文章。',
    lead: 'Confluence 與 Jira Service Management 整合後，IT 與客服團隊可以把已解決的問題沉澱成知識庫，用 ITSM 範本記錄變更管理，並在共用頁面上一起討論與決策。這篇聚焦最常見的用法：把 Confluence 當作 Jira Service Management 的知識庫。',
    sections: [
      {
        id: 'what-is-a-knowledge-base',
        title: '什麼是知識庫？',
        text: '知識庫（Knowledge Base）用來存放常見問題、操作教學、疑難排解文章等，讓團隊與客戶隨時查閱。它通常涵蓋產品文件沒寫到的特殊情境與複雜狀況，可以讓使用者自助，也常由 IT 或客服人員在了解問題後，把合適的文章轉給客戶。',
      },
      {
        id: 'link-knowledge-base',
        title: '把 Confluence 空間連結為知識庫',
        text: '資深客服累積的訣竅與變通做法，往往沒有寫在任何文件裡。連結知識庫後，在空間發布的文章會自動出現在服務台的知識庫中，能檢視服務台的人都看得到；只想給內部看的文章，用頁面權限限制即可，不會出現在說明中心。',
        bullets: [
          '在服務台專案進入 Project settings > Knowledge base',
          '選「Link to a Confluence space」，再從下拉選單選 Confluence 網站',
          '選擇既有空間，或選「Create a knowledge base space」建立新空間並命名，按 Next',
          'Confluence 與 Jira Service Management 需在同一個 Atlassian Cloud 網域下才能連結，之後也能隨時解除或更換空間',
        ],
      },
      {
        id: 'add-knowledge-base-articles',
        title: '撰寫知識庫文章',
        text: '先從最常被問到的問題開始寫。知識庫空間已內建文章範本，以及設定好即時搜尋與依標籤列出內容巨集的總覽頁。',
        bullets: [
          '用操作教學與疑難排解範本統一文章格式，範本可依公司格式自訂',
          '設定空間標誌與歡迎訊息，讓客戶體驗與品牌一致',
          '用 Jira Work Items 巨集列出相關的已知問題，即時顯示處理狀態，減少重複開單',
          '為文章加上標籤，並把服務台請求類型對應到標籤，讓最相關的內容優先出現',
          '客服人員可以一鍵從請求建立新文章，不打斷手上的工作',
        ],
      },
      {
        id: 'recommend-articles-in-portal',
        title: '在服務入口自動推薦文章',
        text: '在設定中為請求表單開啟自動搜尋，客戶輸入問題時就會看到推薦文章，並可直接在 Jira Service Management 裡閱讀，常見問題在送出前就先解決。',
        bullets: [
          '用標籤限定推薦範圍，例如 Wi-Fi 申請類型只推薦標上「wifi」的文章',
        ],
        media: { type: 'video', file: 'confluence-jsm-v1', alt: '客戶在服務入口輸入問題時出現知識庫推薦文章' },
      },
      {
        id: 'agents-reference-articles',
        title: '客服人員在請求中引用文章',
        text: '不是每個請求都能自助解決。客服人員可以在 Jira Service Management 的知識庫區塊搜尋與檢視文章，需要修改時一鍵跳到 Confluence 編輯。',
        bullets: [
          '在任一請求的知識庫區塊點「related articles」，搜尋與該請求相關的文章',
          '找到合適文章後可直接分享給客戶，不必中斷處理流程',
        ],
        media: { type: 'video', file: 'confluence-jsm-v2', alt: '客服人員在 Jira Service Management 請求中搜尋相關文章' },
      },
      {
        id: 'create-article-from-request',
        title: '從請求直接建立新文章',
        text: '找不到合適文章時，可以把請求中有用的資訊直接寫成新文章，避免日後再收到同樣的請求。',
        bullets: [
          '點 related articles 旁的箭頭，按「+」建立新文章並選擇範本',
          '按 create 後會直接進入 Confluence 知識庫撰寫並發布',
          '完成後一鍵就能回到原本的服務台請求',
        ],
        media: { type: 'video', file: 'confluence-jsm-v3', alt: '從 Jira Service Management 請求建立 Confluence 知識庫文章' },
      },
      {
        id: 'capture-customer-feedback',
        title: '蒐集客戶回饋',
        text: '知識庫上線後，要持續了解哪些內容真的有幫助。最簡單的方式是在每篇文章結尾放上讚與倒讚的快速回饋。',
        bullets: [
          '用 Forms for Confluence 應用程式建立自訂問卷，回覆存放在 Confluence 中',
          '開放授權使用者或匿名使用者在文章下留言，直接聽到使用者的意見',
        ],
      },
      {
        id: 'knowledge-base-reports',
        title: '用報表衡量知識庫成效',
        text: '服務台專案的 Reports 中有已分流（deflected）與已解決請求的報表，可以看到文章被分享、檢視與評為有幫助的情況，以及有多少請求靠文章解決、沒靠文章解決，或在入口就被分流。',
        media: { type: 'image', file: 'confluence-jsm-1', alt: '知識庫報表：依是否使用文章統計已解決的請求' },
      },
    ],
    tips: [
      { title: '建立空間需要權限', text: '要在 Confluence 建立新空間，需具備 Confluence 全域管理員與建立空間權限，可在 Confluence 全域權限設定中管理。' },
      { title: '用標籤控制推薦', text: '為文章加上與請求類型相符的標籤，服務入口就只會推薦帶有該標籤的文章。' },
    ],
    products: ['confluence', 'jsm', 'jira'],
    templates: ['how-to-article', 'itsm-runbook'],
    faq: [
      {
        q: '內部專用的文章會被客戶看到嗎？',
        a: '不會。用 Confluence 頁面權限把內部文章限制為團隊成員可見，這些頁面就不會出現在說明中心，但團隊處理請求時仍可引用。',
      },
    ],
    added: [
      '「deflected」譯為「分流」，指客戶在入口看完文章後沒有送出請求。',
    ],
    source: 'https://www.atlassian.com/software/confluence/resources/guides/extend-functionality/confluence-jsm',
  },

  // ───────────── Confluence × Loom ─────────────
  {
    slug: 'confluence-loom',
    group: 'extend',
    name: '在 Confluence 用 Loom 錄影片與自動產生會議記錄',
    short: '搭配 Loom',
    en: 'Tutorial: Using Confluence Cloud and Loom together',
    summary: '在 Confluence 頁面、白板與留言中錄製 Loom 影片，並讓 Loom 的 AI 會議記錄自動寫進 Confluence。',
    lead: 'Confluence 搭配 Loom，可以用影片補充文字內容，也給讀者另一種吸收資訊的方式。提問、給回饋或快速回答，用一段影片往往比打字更清楚；開會時則交給 Loom 的 AI 自動整理會議記錄。',
    sections: [
      {
        id: 'why-loom',
        title: '用影片讓溝通更清楚',
        text: '在 Confluence 頁面錄製並嵌入 Loom 影片，能更完整地表達想法，回應也更有溫度。無論是分享螢幕逐步說明，或開鏡頭講重點，都能為既有內容補上更多脈絡。',
      },
      {
        id: 'record-loom-in-confluence',
        title: '在 Confluence 裡錄製 Loom',
        text: 'Confluence 有幾個地方可以直接錄 Loom，錄完按「Insert video」就會放進內容裡。',
        bullets: [
          '空間：從主導覽列點 Create，選 Loom video 後開始錄影',
          '頁面或部落格：從頁首、編輯工具列，或輸入「/loom」叫出錄影',
          '白板：點右上角工具列的 Loom 圖示開始錄影',
        ],
        media: { type: 'image', file: 'confluence-loom-1', alt: '在 Confluence 白板上錄製 Loom 影片' },
      },
      {
        id: 'loom-comments',
        title: '用 Loom 影片留言',
        text: '留言不一定要打字。反白要討論的文字，或到頁面底部的留言區，點 Loom 圖示就能錄一段影片作為行內留言或頁面留言。',
        media: { type: 'image', file: 'confluence-loom-2', alt: '在 Confluence 留言中錄製 Loom 影片' },
      },
      {
        id: 'setup-ai-meeting-notes',
        title: '設定 AI 會議記錄',
        text: '用 Loom 錄下會議，Loom 的 AI 會自動整理會議摘要、後續步驟與待辦事項，並用 @ 提及指派給負責人，寫進專屬的 Confluence 頁面。大家可以專心討論，不必忙著做筆記。',
        bullets: [
          '進入 Loom 的會議設定',
          '連結行事曆',
          '設定自動錄影規則，或選擇要錄的會議',
          '開啟「Generate meeting notes in Confluence」',
        ],
      },
      {
        id: 'access-ai-meeting-notes',
        title: '在 Confluence 查看會議記錄',
        text: '會議結束後，Loom 會自動把會議記錄、待辦事項與錄影連結放到一個分享給與會者的 Confluence 頁面，與會者也會收到附上錄影與頁面連結的回顧信。',
        bullets: [
          '頁面包含分章節、附時間戳記的會議回顧，以及會議聊天中分享的連結',
          '反白筆記後點「Create Jira work item」，就能把待辦事項轉成可追蹤的 Jira 工作',
        ],
        media: { type: 'image', file: 'confluence-loom-3', alt: 'Confluence 會議記錄頁，含會議概要、待辦事項與會議紀錄表格' },
      },
      {
        id: 'meeting-insights-reporter',
        title: '用 Meeting Insights Reporter 快速補進度',
        text: 'Meeting Insights Reporter 是一個 Rovo 代理，會彙整 Confluence 裡的 AI 會議記錄與 Jira 工作項目。錯過幾場會議時，問它就能拿到跨會議的決策與待辦摘要。',
        bullets: [
          '在 Confluence 點 Rovo Chat，從導覽列選 Agents',
          '搜尋「Meeting Insights Reporter」並開始對話',
          '選建議提問或自己輸入，例如「幫我整理這週的會議重點」',
          '在提問中 @ 提及同事，可快速找出與特定成員相關的決策與任務',
        ],
        media: { type: 'image', file: 'confluence-loom-4', alt: 'Meeting Insights Reporter 代理在 Rovo 對話中整理會議重點' },
      },
    ],
    products: ['confluence', 'loom', 'jira'],
    templates: ['meeting-notes'],
    source: 'https://www.atlassian.com/software/confluence/resources/guides/extend-functionality/confluence-loom',
  },

  // ───────────── Slack／Microsoft Teams ─────────────
  {
    slug: 'slack-microsoft-teams',
    group: 'extend',
    name: 'Confluence 怎麼整合 Slack 與 Microsoft Teams？',
    short: '聊天工具整合',
    en: 'Using Confluence with chat: Slack and Microsoft Teams',
    summary: '在 Microsoft Teams 裡建立與編輯 Confluence 頁面，在 Slack 接收通知、預覽連結並回覆留言，少切換工具。',
    lead: '在不同應用程式之間切換，很容易打斷工作節奏。Confluence 可以整合團隊常用的聊天工具 Slack 與 Microsoft Teams，讓討論和文件協作不中斷。',
    sections: [
      {
        id: 'confluence-in-microsoft-teams',
        title: '在 Microsoft Teams 裡使用 Confluence',
        text: '整合後，不必離開 Microsoft Teams 就能建立、編輯與分享 Confluence 頁面，一邊在 Teams 討論，一邊使用 Confluence 的編輯工具與協作功能。',
        bullets: [
          '在 Teams 裡快速搜尋、開啟並連結 Confluence 頁面',
          '在 Teams 中檢視、建立、留言與協作所有 Confluence 頁面',
        ],
      },
      {
        id: 'teams-notifications-and-meetings',
        title: 'Teams 通知、連結預覽與會議共筆',
        text: '在 Teams 掌握自己負責或關注的頁面動態，開會時也能直接共同撰寫會議記錄。',
        bullets: [
          '為自己擁有或關注的頁面與空間設定 Teams 通知',
          '沒空細讀時，用連結預覽先快速瀏覽內容',
          '用會議中的編輯器一起撰寫會議記錄，讓會議更有效率',
        ],
      },
      {
        id: 'confluence-notifications-in-slack',
        title: '在 Slack 接收 Confluence 通知',
        text: '整合後可在 Slack 頻道設定通知，Confluence 空間與頁面有變更時就會收到提醒，並直接在 Slack 回應。',
        bullets: [
          '為 Slack 頻道設定特定空間與頁面的變更通知',
          '在 Slack 應用程式設定中自訂要接收的通知類型，避免訊息太多',
        ],
      },
      {
        id: 'work-on-confluence-from-slack',
        title: '不離開 Slack 就能處理 Confluence',
        text: '在 Slack 訊息中貼上 Confluence 連結會顯示預覽，按讚、回覆留言等動作也能在 Slack 完成，減少來回切換。',
        bullets: [
          '在 Slack 訊息中直接看到 Confluence 連結預覽',
          '不離開 Slack 就能對頁面按讚、回覆留言',
        ],
      },
    ],
    tips: [
      { title: '安裝官方應用程式', text: 'Microsoft Teams 使用者可下載 Confluence 的 Teams 整合；Slack 使用者可安裝官方的 Confluence Cloud for Slack 應用程式。' },
    ],
    products: ['confluence'],
    templates: ['meeting-notes'],
    source: 'https://www.atlassian.com/software/confluence/resources/guides/extend-functionality/slack-microsoft-teams',
  },

  // ───────────── 資料洞察 ─────────────
  {
    slug: 'data-insights',
    group: 'extend',
    name: '在 Confluence 整理資料、做出報表與儀表板',
    short: '資料與報表',
    en: 'Turn data into insights',
    summary: '用試算表、資料庫與儀表板相關的應用程式，在 Confluence 頁面上整理、運算並呈現資料。',
    lead: '讓資料容易取得、能修改又好呈現，團隊才能從中看出洞察。透過整理、運算與視覺化資料的應用程式，你可以把這些資料都放進 Confluence，幫助團隊提升績效與推動創新。',
    sections: [
      {
        id: 'smarter-spreadsheets',
        title: '讓試算表更好用',
        text: '直接在 Confluence 頁面上使用試算表，讓表格不只是靜態資料。',
        bullets: [
          'Microsoft Excel：輸入「/excel」叫出巨集，把 Excel 試算表加進頁面',
          'Google Sheets：貼上 Google 試算表連結，即可選擇智慧連結的顯示方式',
          'Advanced Tables：提供欄位加總與平均、編號、排序、篩選、CSS 樣式等功能',
          'Table Filter and Charts for Confluence：加入篩選器與甘特圖、執行進階 SQL 查詢、建立樞紐分析表',
        ],
      },
      {
        id: 'dynamic-database',
        title: '升級成動態資料庫',
        text: '資料庫能做到試算表做不到的事，讓流程更順暢、協作更有條理。',
        bullets: [
          'Orderly：用多種欄位類型建立資料庫，排序、篩選後以自動更新的連結表格顯示在頁面上',
          'Properties：在頁面加入自訂表單，使用同一份表單的頁面會自動彙整成清單，並可篩選、排序與產生報表',
        ],
      },
      {
        id: 'add-a-dashboard',
        title: '加入儀表板',
        text: '在 Confluence 頁面加入儀表板應用程式，讓同事即時看到關鍵數據。',
        bullets: [
          'Dashboard Hub for Confluence：用預設儀表板範本與自訂圖表產生報表，方便分享給利害關係人，包括外部對象',
          'Zephyr Scale Reporting for Confluence：在 Confluence 頁面上自動產生測試與 QA 報表',
        ],
      },
    ],
    tips: [
      { title: '呈現方式也很重要', text: '分享資料時，外觀會影響讀者理解，可以搭配視覺化相關的整合應用程式讓呈現更清楚。' },
    ],
    products: ['confluence'],
    source: 'https://www.atlassian.com/software/confluence/resources/guides/extend-functionality/data-insights',
  },
];
