// Confluence 功能指南：Confluence 基礎（essentials）。
// 內容依 Atlassian 原廠 Confluence essentials 指南頁以繁體中文重新撰寫，媒體順序對應原廠頁面。
import type { CfGuide } from './types';

export const guidesEssentials: CfGuide[] = [
  // ───────────── 介面導覽與搜尋 ─────────────
  {
    slug: 'navigate',
    group: 'essentials',
    name: 'Confluence 怎麼找到內容？介面導覽與搜尋',
    short: '介面導覽與搜尋',
    en: 'Navigate Confluence',
    summary: '認識 Confluence 的主要介面、首頁與搜尋，不再翻信箱和共用資料夾找資料。',
    lead: '當團隊的資料都放在 Confluence，就不必再在信箱和共用資料夾之間來回翻找。先熟悉首頁、側邊欄、通知設定與搜尋，找資料、建立內容和協作都會順手許多。',
    sections: [
      {
        id: 'main-page-areas',
        title: '認識主要介面區域',
        text: '熟悉幾個主要區域，就能很快上手。畫面上方是全站導覽，頁面本身則有編輯、分享與頁面資訊等功能。',
        bullets: [
          '左側欄：開關頁面樹，查看空間裡的所有頁面',
          '上方導覽：首頁、全站連結、建立、搜尋、通知、說明',
          '右上角頭像：個人檔案與更多設定',
          '頁面右上：編輯、協作與關注，權限設定與分享，以及更多動作',
          '麵包屑顯示頁面所在的階層路徑，頁面快照則包含瀏覽洞察',
        ],
      },
      {
        id: 'home-dashboard',
        title: '從首頁開始一天的工作',
        text: '首頁會列出你最近造訪的空間與頁面，也能看到全站公告、行事曆與動態。短時間內獲得越多按讚與留言的頁面，在「熱門」動態中的排名就越前面。',
        bullets: [
          '從首頁找到最近使用的空間與頁面',
          '用上方選單切換空間，或查看人員名錄',
          '上方也能看到你的應用程式清單，或直接建立新頁面',
          '瀏覽動態，發現最近更新與熱門的內容',
        ],
      },
      {
        id: 'tasks',
        title: '在「任務」一次看完指派給你的待辦',
        text: '首頁的「任務」把所有指派給你的待辦事項集中在同一個畫面，讓你接續先前的工作。',
        bullets: [
          '點上方導覽列的「首頁」',
          '在左欄選擇「任務」，查看所有指派給你的待辦',
          '用右上角的篩選器快速找到需要的項目',
          '直接在這裡勾選完成，原本頁面上的待辦也會同步更新',
        ],
      },
      {
        id: 'space-sidebar',
        title: '用側邊欄在空間裡移動',
        text: '進到空間後，左側欄可以前往空間總覽、部落格與設定等區域，下方的頁面樹把空間裡每一頁依階層列出，減少搜尋的時間。',
        bullets: [
          '空間捷徑可放常用連結，從業務報表到 YouTube 影片都可以',
          '頁面樹依階層列出空間裡的每個頁面',
          '在頁面樹上拖放頁面，就能調整頁面在空間裡的位置',
        ],
      },
      {
        id: 'email-settings',
        title: '自訂 Email 通知',
        text: 'Confluence 讓你自己決定要收到哪些 Email 通知，避免信箱被更新訊息淹沒。',
        bullets: [
          '點右上角的個人頭像',
          '選擇「設定」',
          '在左欄選「Email」',
          '依需求勾選或取消各項通知',
        ],
      },
      {
        id: 'page-insights',
        title: '從頁面資訊看出內容成效',
        text: '頁面標題下方的作者資訊列，會顯示最後更新時間、參與編輯的人，以及預估閱讀時間，讓你即時掌握哪些內容最受同事與利害關係人關注。',
        bullets: [
          '點「瀏覽者」連結，查看誰在什麼時候看過這一頁，以及其他互動',
          '管理員與目前的頁面擁有者可從擁有者名稱旁的「⋯」變更擁有者，讓最適合的人負責維護內容',
        ],
      },
      {
        id: 'quick-search',
        title: '快速搜尋',
        text: '在任何已發佈的頁面按下 /，就會開啟快速搜尋列。剛打開時會先列出最近看過的內容與空間。',
        bullets: [
          '開始輸入後，會依頁面標題、人員、空間名稱或檔案中的關鍵字列出建議結果',
          '結果依最近更新時間排序',
          '沒看到想要的內容，按 Enter 或選最下方的「進階搜尋」',
        ],
        media: { type: 'image', file: 'navigate-1', alt: 'Confluence 快速搜尋列顯示最近看過的內容與建議結果' },
      },
      {
        id: 'advanced-search',
        title: '進階搜尋',
        text: '進階搜尋適合在大量結果中快速篩選，邊打字就會開始出現相關結果。',
        bullets: [
          '結果很多時，可依空間、參與者、內容類型等條件篩選',
        ],
        media: { type: 'image', file: 'navigate-2', alt: 'Confluence 進階搜尋頁面與篩選條件' },
      },
    ],
    tips: [
      { title: '一鍵開關側邊欄', text: '在鍵盤按 [ 就能顯示或隱藏側邊欄。' },
      { title: '用每日摘要取代零散通知', text: '在 Email 設定勾選每日摘要，每天只收一封信，彙整你關注的頁面、部落格文章與空間的所有更新；想即時收到每一則通知就取消勾選。' },
      { title: '忘記頁面名稱也找得到', text: '點頁面樹中的「內容」，就能瀏覽空間裡所有頁面、部落格與內容卡片。' },
      { title: '快速回到剛才的內容', text: '點上方導覽列的「最近」，或到「首頁」查看你最近看過的頁面、公司內的熱門內容與你關注的動態。' },
    ],
    products: ['confluence'],
    source: 'https://www.atlassian.com/software/confluence/resources/guides/confluence-essentials/navigate',
  },

  // ───────────── 建立新頁面 ─────────────
  {
    slug: 'create-new-page',
    group: 'essentials',
    name: 'Confluence 頁面怎麼建立？',
    short: '建立新頁面',
    en: 'How do you create a new page in Confluence?',
    summary: '從空白頁、範本或用 Rovo 起草，加上標籤後發佈，讓團隊找得到你的內容。',
    lead: '在 Confluence 建立頁面，先到要放這一頁的空間，再選擇從空白頁、範本或 Rovo 提示開始。加上標題、排版與標籤，準備好之後再發佈給團隊。',
    sections: [
      {
        id: 'what-is-a-page',
        title: '什麼是 Confluence 頁面？',
        text: '頁面是 Confluence 最基本的內容類型，適合放需要長期維護的結構化資訊，例如文件、專案計畫或會議紀錄。頁面依階層排在空間的頁面樹裡，相關內容放在一起，之後也容易找回來。',
      },
      {
        id: 'create-page',
        title: '建立頁面並加上標籤',
        text: '從空間建立頁面只要幾個步驟，之後也能把頁面移到其他空間。',
        bullets: [
          '到要放新頁面的空間，點上方導覽的藍色「建立」，選「頁面」',
          '想省時間就從右側挑一個範本，或從空白頁開始',
          '至少填上標題，準備好了再加入內文、表格與圖片',
          '加上標籤，之後任何人都能用標籤篩選搜尋結果',
          '點右上角的「發佈」，或點「⋯」查看更多選項',
        ],
      },
      {
        id: 'start-from-template',
        title: '從 Confluence 範本開始',
        text: '不想從零開始時，可以直接套用 100 多個現成範本，從會議紀錄、產品需求到行銷計畫都有。',
        bullets: [
          '點上方導覽列的「範本」，依分類或任務瀏覽並選擇',
          '加上頁面標題，再用上方的編輯工具列加入文字、表格、圖片等內容',
          '加上標籤，讓頁面更容易被搜尋到',
          '點右上角的「發佈」，或點「⋯」查看更多選項',
        ],
        media: { type: 'video', file: 'create-new-page-v1', alt: '在 Confluence 從範本建立頁面的操作示範' },
      },
      {
        id: 'customize-templates',
        title: '調整並重複使用範本',
        text: '可以把現有範本裡好用的段落拿來修改、組合，做成符合團隊需求的格式；找到值得重複使用的格式後，也能建立成自己的範本。',
      },
      {
        id: 'create-with-rovo',
        title: '用 Rovo 起草頁面',
        text: '比起面對空白頁，你也可以直接下提示，讓 Rovo 幫你起草。描述需求並附上相關資料，Rovo 會產出一份有結構的頁面，發佈前還能繼續修改。',
        bullets: [
          '點上方導覽的「建立」，選第一個選項「Create with Rovo」',
          '寫下這一頁要涵蓋的內容，並連結其他 Confluence 頁面、Loom 影片、Jira 工作項目或外部連結作為參考',
          '點箭頭送出提示，Rovo 就會開始產生頁面',
          '在預覽畫面繼續和 Rovo 對話，新增或修改段落',
          '確認內容後，發佈到你的空間',
        ],
      },
      {
        id: 'publish',
        title: '發佈並通知團隊',
        text: '新頁面一開始是草稿，在發佈前不會出現在動態或搜尋結果中，你可以放心慢慢寫。',
        bullets: [
          '點右上角的鎖頭圖示，設定誰能檢視與編輯，再點「套用」',
          '準備好之後點「發佈」',
        ],
      },
    ],
    tips: [
      { title: '頁面隨時可以搬家', text: '編輯時可從麵包屑列移動頁面；發佈後則可用「⋯」選單，或在頁面樹上直接拖放。' },
      { title: '發佈前先取標題', text: '沒有標題的頁面之後很難找到，記得先填好標題再發佈。' },
      { title: '給 Rovo 越多脈絡越好', text: '提示裡連結的頁面、Loom 影片、Jira 工作項目與外部資料越多，Rovo 的初稿就越接近你要的內容。' },
      { title: '排程發佈', text: '在「更多動作」選擇排程發佈，挑讀者最多的時間上線。' },
    ],
    products: ['confluence', 'jira', 'loom'],
    templates: ['meeting-notes', 'product-requirements', 'marketing-plan'],
    faq: [
      {
        q: 'Confluence 的頁面和部落格文章有什麼不同？',
        a: '頁面放在空間的頁面樹裡，是需要持續更新的參考資料；部落格文章有日期、依時間排列，適合不打算回頭修改的一次性更新。',
      },
      {
        q: '建立頁面一定要用範本嗎？',
        a: '不用。你可以從空白頁開始自己加入文字、表格與圖片，也可以從 100 多個範本中挑一個加快速度。',
      },
      {
        q: '可以排程在之後發佈頁面嗎？',
        a: '可以。在「更多動作」選擇排程選項，就能指定頁面在特定時間發佈。',
      },
    ],
    source: 'https://www.atlassian.com/software/confluence/resources/guides/confluence-essentials/create-new-page',
  },

  // ───────────── 排版與編輯 ─────────────
  {
    slug: 'formatting-editing',
    group: 'essentials',
    name: 'Confluence 頁面怎麼排版與編輯？',
    short: '排版與編輯',
    en: 'Formatting and editing a Confluence page',
    summary: '用工具列、Rovo、/ 指令與智慧連結，讓頁面好讀、可執行，而且內容保持最新。',
    lead: '頁面或即時文件建立好之後，透過排版讓團隊讀得快、看完知道要做什麼，也相信內容是最新的。這篇介紹 Confluence 編輯器有哪些功能、在哪裡找到，以及適合什麼時候用。',
    sections: [
      {
        id: 'what-is-formatting',
        title: '什麼是 Confluence 的排版？',
        text: '排版就是用標題、文字樣式、清單、表格、巨集與媒體，控制頁面的結構與可讀性。和一般文書編輯器不同，Confluence 的排版工具是為團隊設計的，支援即時嵌入、@提及、待辦事項，以及把內容和 Jira、Loom 等工作串起來的巨集。',
        bullets: [
          '工具列：編輯文字，加入清單、待辦事項、媒體、版面配置、分頁、同步區塊、表格與連結',
          'Rovo：產生、改寫、縮短、翻譯內容，調整語氣或修正文法',
          '元素與巨集：用 / 指令插入表格、狀態標籤、日期、Jira 工作項目、程式碼、面板等',
          '智慧連結與 @提及：以內嵌、卡片或嵌入方式顯示 Atlassian 與第三方內容，並通知同事',
        ],
      },
      {
        id: 'formatting-toolbar',
        title: '進入編輯模式，認識排版工具列',
        text: '在頁面上點鉛筆圖示或按 E 就能開始編輯；即時文件則本來就是可以直接編輯的狀態。完整的排版工具列會出現在頁面上方，搭配鍵盤快捷鍵更省時間。',
        bullets: [
          'AI 與文字：用 Rovo 起草或改寫，再套用標題層級與粗體、斜體等樣式',
          '清單、對齊與顏色：用清單、對齊、顏色標示與縮排讓頁面更好掃讀',
          '待辦事項（[ ]）與媒體：把任何一行變成可追蹤的待辦，加入圖片、影片、檔案、@提及與表情符號',
          '結構與版面：加入區塊版面、分頁、同步區塊與表格',
          '更多元素（/）、連結、復原與變更紀錄：插入目錄、面板、Jira 工作項目等，並檢視修改歷程',
        ],
        media: { type: 'image', file: 'formatting-editing-1', alt: 'Confluence 編輯器上方的排版工具列' },
      },
      {
        id: 'rovo',
        title: '用 Rovo 寫得更快',
        text: 'Rovo 是 Confluence 內建的 AI，可以幫你產生新內容、擬大綱或潤飾既有文字。點工具列上的 Rovo 按鈕、輸入 /Rovo，或選取一段文字請 Rovo 修改，可自己下提示，也可用內建動作。',
        bullets: [
          '改善文筆、修正拼字與文法',
          '調整語氣：輕鬆、教學、同理、中立或專業',
          '縮短或延伸內容',
          '翻譯成其他語言，方便跨國團隊閱讀',
          'Remix 產生視覺內容，或用團隊的知識定義專有名詞',
        ],
        media: { type: 'image', file: 'formatting-editing-2', alt: '在 Confluence 頁面中選取文字並使用 Rovo 動作' },
      },
      {
        id: 'elements-macros',
        title: '用元素與巨集增加結構',
        text: '元素與巨集是 Confluence 內建的內容區塊，可以為頁面加上導覽、結構與即時資料。在編輯器任何地方輸入 / 就能打開元素清單，點「View more」可依分類瀏覽完整內容。',
        bullets: [
          '/table 插入表格，/status 加上可自訂文字與顏色的狀態標籤，// 插入日期',
          '/jira 嵌入、檢視並編輯 Jira 工作項目，/code 插入程式碼並自動辨識語言',
          '/panel 加入可自訂顏色與表情符號的面板，/tableofcontents 依標題自動產生目錄',
          '/synced block 讓同一段內容在 Confluence 或 Jira 各處重複使用',
          '/expand 收合長段落，/quote 標示引言，/decision 記錄決策',
        ],
      },
      {
        id: 'smart-links',
        title: '用智慧連結嵌入即時內容',
        text: '頁面和周邊工作串在一起才最有用。智慧連結把 Atlassian 與第三方工具的即時內容帶進頁面，減少切換工具。只要貼上連結，再選擇顯示方式即可。',
        bullets: [
          '內嵌：精簡顯示資訊與狀態',
          '卡片：較完整的預覽與重點資訊',
          '嵌入：完整顯示可互動的內容',
          'URL：只顯示原始連結',
        ],
        media: { type: 'image', file: 'formatting-editing-3', alt: '以嵌入方式在 Confluence 頁面顯示外部內容的智慧連結' },
      },
      {
        id: 'images-video',
        title: '直接在頁面加入圖片或影片',
        text: '圖片與影片可以直接附加在頁面或即時文件上，不需要另外找地方存放。適時用圖像切開長篇文字，複雜資訊也更容易理解。',
        bullets: [
          '把檔案拖到頁面上、直接貼上，或點工具列的「檔案與圖片」上傳',
          '上傳後點「新增說明文字」，並用行內工具列調整對齊',
        ],
        media: { type: 'image', file: 'formatting-editing-4', alt: '在 Confluence 頁面插入圖片並加上說明文字' },
      },
      {
        id: 'mentions',
        title: '用 @提及通知同事、指派工作',
        text: '輸入 @ 標記同事，就能直接從頁面通知對方，用法有兩種。',
        bullets: [
          '寫在內文中：對方會收到通知',
          '寫在待辦事項（[ ]）裡：對方會收到通知，這個待辦也會出現在他的任務清單',
        ],
      },
    ],
    tips: [
      { title: '插入連結的三種方式', text: '點工具列的連結按鈕、輸入 /link，或按 Cmd／Ctrl + K。' },
    ],
    products: ['confluence', 'jira', 'loom'],
    source: 'https://www.atlassian.com/software/confluence/resources/guides/confluence-essentials/formatting-editing',
  },

  // ───────────── 頁面協作 ─────────────
  {
    slug: 'collaborate',
    group: 'essentials',
    name: '多人怎麼在 Confluence 頁面上協作？',
    short: '頁面協作',
    en: 'Collaborate on a Confluence page',
    summary: '多人同時編輯、留言、分享與關注頁面，開會時再用簡報模式聚焦重點。',
    lead: '在 Confluence 協作，每個人都有機會貢獻想法，也更投入團隊的成果。從同時編輯、留言、分享到簡報模式，這篇帶你看團隊怎麼一起完成一份內容。',
    sections: [
      {
        id: 'co-editing',
        title: '多人同時編輯同一頁',
        text: '同一個頁面可以多人同時編輯，遠端團隊也能即時協作、加快進度。所有變更都會自動儲存並即時同步。',
        bullets: [
          '發佈按鈕旁的頭像，顯示目前有誰正在編輯這一頁',
          '點 + 按鈕邀請其他人一起編輯',
        ],
      },
      {
        id: 'comments-likes',
        title: '留言、提及與按讚',
        text: '可以針對整頁留言，也可以用行內留言回應某一段內容。按讚頁面、文章或留言，作者就會收到通知。',
        bullets: [
          '在留言中用 @提及，通知對方你的意見或問題',
          '留言也能用項目符號、編號清單、連結與錨點，把脈絡講清楚',
          '在留言中放入圖片，說明更直觀',
        ],
      },
      {
        id: 'share',
        title: '在組織內外分享頁面',
        text: '完成的頁面可以分享給內部同事，也能分享給外部利害關係人。',
        bullets: [
          '用 Email 分享：點「分享」，加入收件人後點「傳送」',
          '用連結分享：點「分享」再點「複製連結」，貼到聊天或 Email 中',
          '要分享給代理商等外部夥伴，可以把對方加入你的 Confluence 網站',
        ],
        media: { type: 'video', file: 'collaborate-v1', alt: '在 Confluence 用分享按鈕寄送頁面或複製連結的示範' },
      },
      {
        id: 'watch-star',
        title: '關注與星號標記，隨時掌握更新',
        text: '首頁的動態會顯示全公司的熱門內容，以及你關注的內容有哪些更新。',
        bullets: [
          '在已發佈頁面右上角點眼睛圖示或按 w，就能關注頁面、部落格文章，甚至整個空間',
          '透過通知管理，決定要關注哪些內容',
          '點星號或按 f 把頁面加入星號清單，之後從「最近」分頁就能找到',
        ],
        media: { type: 'video', file: 'collaborate-v2', alt: '在 Confluence 關注頁面與加上星號的示範' },
      },
      {
        id: 'presenter-mode',
        title: '用簡報模式與選擇性聚焦開會',
        text: '簡報模式會把頁面切成全螢幕，隱藏導覽面板、選單與行內留言。用箭頭在段落之間移動時，選擇性聚焦會把其他段落變灰，讓與會者專注在你正在講的部分。',
        bullets: [
          '在已發佈頁面右上角的「更多動作」選擇「簡報模式」，或按 r',
          '用右上角方塊中的箭頭或線條切換段落',
          '點右下角的 QR code，讓其他人在 Confluence App 中檢視頁面',
          '按 Esc 或右上角的「結束」回到一般畫面',
        ],
        media: { type: 'video', file: 'collaborate-v3', alt: 'Confluence 簡報模式與選擇性聚焦的示範' },
      },
      {
        id: 'whiteboards',
        title: '用白板把想法變成行動',
        text: '白板適合各種協作活動：腦力激盪、排定優先順序、用圖表與流程圖範本呈現流程，也能描繪工作與團隊之間的關係，讓分散的努力朝同一個方向前進。',
        bullets: [
          '用便利貼投票、給回饋、提出點子',
          '用線條連結便利貼、文字或圖形',
          '用文字工具寫標題與內文，或快速記下想法',
          '用各種圖形畫圖表、心智圖與流程圖',
          '用印章與貼紙表達回饋，並用智慧連結補充脈絡',
        ],
      },
    ],
    tips: [
      { title: '讓好內容被更多人看到', text: '按讚與留言夠多的頁面，會出現在首頁動態的「熱門」分頁。' },
      { title: '看不到頁面？', text: '先檢查空間與頁面的權限限制，或請對方直接申請存取。' },
      { title: '用範本讓會議更有效率', text: '套用生產力類的頁面範本，讓與會者保持專注、積極參與。' },
      { title: '外出也能協作', text: '用 Confluence 行動 App，在外也能隨時參與並掌握最新狀況。' },
    ],
    products: ['confluence'],
    templates: ['meeting-notes'],
    source: 'https://www.atlassian.com/software/confluence/resources/guides/confluence-essentials/collaborate',
  },

  // ───────────── 白板 ─────────────
  {
    slug: 'visual-collaboration-whiteboard',
    group: 'essentials',
    name: 'Confluence 白板怎麼用？從腦力激盪到 Jira 工作項目',
    short: '白板視覺協作',
    en: 'Visual collaboration with Whiteboards',
    summary: '在無限延伸的白板上即時腦力激盪，再把便利貼直接轉成 Jira 工作項目或 Confluence 頁面。',
    lead: '腦力激盪的成果要變成交付項目，不該是一件費力的手工活。Confluence 白板讓團隊在同一塊無限延伸的畫布上即時協作，用便利貼、文字、圖形與連接線整理想法，嵌入外部內容補充脈絡，最後把便利貼轉成 Jira 工作項目或 Confluence 頁面，直接開始執行。',
    sections: [
      {
        id: 'create-whiteboard',
        title: '建立白板',
        text: '從首頁或想要的空間就能建立白板。',
        bullets: [
          '點頁面上方的「建立」',
          '在下拉選單選「白板」',
          '從範本庫挑一個範本，或從空白畫布開始',
          '加上標題就可以開始了',
          '點右上角的「分享」，把白板分享給團隊',
        ],
      },
      {
        id: 'whiteboard-tools',
        title: '白板工具一覽',
        text: 'Confluence 白板是一塊彈性、無限延伸的畫布，用直覺的工具把想法畫出來。',
        bullets: [
          '便利貼與文字',
          '連接線',
          '印章與貼紙',
          '圖片與連結',
          '範本',
        ],
        media: { type: 'image', file: 'visual-collaboration-whiteboard-1', alt: 'Confluence 白板底部的工具列' },
      },
      {
        id: 'ai-brainstorm',
        title: '用 AI 輔助腦力激盪',
        text: '不知道從哪裡開始？可以讓 AI 幫忙起頭，產生點子、整理白板內容（可用的 AI 功能依方案而異）。',
        media: { type: 'image', file: 'visual-collaboration-whiteboard-3', alt: 'AI 在 Confluence 白板上產生的便利貼點子' },
      },
      {
        id: 'generate-stickies',
        title: '產生相似點子',
        text: '「產生便利貼」能在腦力激盪時分擔發想的工作，從一個點子延伸出更多相似的想法。',
        bullets: [
          '建立一張便利貼並寫下點子',
          '選取這張便利貼',
          '點白板上的 AI 圖示',
          '點「產生相似點子」',
        ],
        media: { type: 'image', file: 'visual-collaboration-whiteboard-2', alt: '在 Confluence 白板選取便利貼並產生相似點子' },
      },
      {
        id: 'summarize-whiteboard',
        title: '一鍵摘要白板',
        text: '白板貼滿點子之後，點右上角的「摘要」，就能快速掌握整塊白板的重點。',
        media: { type: 'image', file: 'visual-collaboration-whiteboard-4', alt: 'Confluence 白板的 AI 摘要結果' },
      },
      {
        id: 'advanced-editing',
        title: '進階編輯：嵌入、提及與留言',
        text: '在編輯模式中，還有幾個進階功能讓團隊更快交出成果。',
        bullets: [
          '嵌入圖片或其他檔案，打造多媒體內容',
          '用 @提及標記同事，表揚、交辦或知會，對方都會自動收到通知',
          '在待辦事項（[ ]）旁 @提及某人，對方會收到通知，待辦也會出現在他的任務清單',
          '加入行內與頁面留言，加快回饋',
        ],
        media: { type: 'video', file: 'visual-collaboration-whiteboard-v1', alt: 'Confluence 進階編輯功能的操作示範' },
      },
      {
        id: 'create-jira-work-items',
        title: '從白板直接建立 Jira 工作項目',
        text: '白板和其他 Atlassian 工具緊密整合，縮短「想」與「做」之間的距離。便利貼和圖形可以轉成一個或多個 Jira 工作項目。',
        bullets: [
          '選取一張有文字的便利貼或圖形',
          '在浮動工具列點「+ 建立 Jira 工作項目」',
          '選擇網站、專案與工作類型，必填欄位會依你選的專案與類型改變',
          '填完必填欄位後點「建立」',
          '也能用智慧區塊對 Jira 進行批次操作，並嵌入相關計畫與附件',
        ],
      },
      {
        id: 'import-jira-work-items',
        title: '把 Jira 工作項目匯入白板',
        text: '可以搜尋並匯入一個或多個 Jira 工作項目到白板上，一起討論與排序。',
        bullets: [
          '打開白板',
          '在底部的浮動工具列選「從 Jira 匯入」',
          '從清單勾選要匯入的工作項目，或開啟 JQL 切換鈕輸入 JQL 查詢',
          '點「匯入工作項目」',
        ],
      },
      {
        id: 'embed-whiteboard',
        title: '把白板嵌入 Jira、Confluence 或 Trello',
        text: '把白板連結貼到其他工具，就能把整塊白板嵌入專案海報、路線圖或看板。反過來，在白板貼上任何連結也能嵌入外部內容，Atlassian 與部分第三方工具的連結會自動變成可切換顯示方式的智慧連結。',
      },
    ],
    tips: [
      { title: '用印章增添趣味', text: '善用印章組合，為白板加點趣味與色彩。' },
    ],
    products: ['confluence', 'jira', 'trello'],
    source: 'https://www.atlassian.com/software/confluence/resources/guides/confluence-essentials/visual-collaboration-whiteboard',
  },

  // ───────────── 資料庫 ─────────────
  {
    slug: 'organize-structured-data-databases',
    group: 'essentials',
    name: 'Confluence 資料庫怎麼用？把散落的資訊整理成結構化資料',
    short: '資料庫整理資料',
    en: 'Organize structured data with databases',
    summary: '用 Confluence 資料庫集中管理專案、頁面、Jira 連結與外部資料，並以表格、卡片或看板呈現。',
    lead: '工作工具一多，在不同 App 之間來回切換，很容易分心、混亂，效率也跟著下降。Confluence 資料庫提供一個集中的地方，讓你建立、管理重要資訊並補上脈絡。這篇從概念到五個步驟，帶你開始使用 Confluence 資料庫。',
    sections: [
      {
        id: 'what-are-databases',
        title: '什麼是 Confluence 資料庫？',
        text: '資料庫是結構化的資訊集合。在 Confluence 中，資料庫可以有系統地儲存、查找與管理各種資料，並彙整來自內外部的工具、連結與資料，成為團隊的集中資訊中心。例如記錄各專案的計畫、會議紀錄、負責人與 Jira 連結，或存放公司的政策、流程與規範。',
        media: { type: 'image', file: 'organize-structured-data-databases-1', alt: 'Confluence 資料庫以表格呈現專案資料的畫面' },
      },
      {
        id: 'benefits',
        title: 'Confluence 資料庫的好處',
        text: '資料庫讓團隊用一致的格式整理資訊，並依需要呈現。',
        bullets: [
          '串連並結構化資訊：多個團隊可同時存取，預先定義的欄位類型讓輸入格式一致',
          '整理出相關工作的總覽：把 Jira 任務、Confluence 頁面與外部資料整合在同一個檢視',
          '保持最新：項目之間即時同步，不必再手動更新過時的試算表',
          '自訂呈現方式：用排序與篩選打造個人化檢視，並以表格、卡片或看板呈現',
        ],
      },
      {
        id: 'create-from-create-button',
        title: '步驟 1：建立資料庫（從「建立」按鈕）',
        text: '建立資料庫有三種方式。第一種是點導覽列的「建立」並選「資料庫」，資料庫會建在目前的空間，或預設建在你的個人空間（需具備編輯權限）。',
        media: { type: 'image', file: 'organize-structured-data-databases-2', alt: '從 Confluence 導覽列的建立選單新增資料庫' },
      },
      {
        id: 'create-from-sidebar',
        title: '從空間側邊欄建立',
        text: '第二種是在空間側邊欄的「內容」區點 + 並選「資料庫」。也可以把滑鼠移到內容樹中某個項目的標題上點 +，把資料庫建在該項目底下。',
        media: { type: 'image', file: 'organize-structured-data-databases-3', alt: '從 Confluence 空間側邊欄的內容區新增資料庫' },
      },
      {
        id: 'create-in-page',
        title: '在編輯頁面時建立',
        text: '第三種是在編輯頁面時點工具列的 +，選「建立資料庫」或直接輸入 /database。新的資料庫會成為目前頁面的子項目，並自動以智慧連結加到頁面上。',
        media: { type: 'image', file: 'organize-structured-data-databases-4', alt: '在 Confluence 頁面編輯器中用 /database 建立資料庫' },
      },
      {
        id: 'field-types',
        title: '步驟 2：加入欄位類型',
        text: '欄位類型定義每個欄位能存放的資料，例如文字、數字、日期或圖片，之後就能依欄位排序、篩選與搜尋。',
        bullets: [
          '在表格版面中，點資料庫右上角的 + 按鈕',
          '搜尋或從選項中挑選欄位類型',
          '為欄位命名',
        ],
      },
      {
        id: 'link-pages',
        title: '步驟 3：把 Confluence 頁面加進資料庫',
        text: '從資料庫建立頁面，頁面就會自動連結到一筆項目，資訊集中在同一處，所有能存取資料庫的人都看得到、也能一起貢獻。資料庫還能帶入頁面的狀態、標籤與詳細資訊等中繼資料，讓每筆資料的脈絡更完整。',
      },
      {
        id: 'entries-values',
        title: '步驟 4：新增項目與值',
        text: '每個欄位代表一個項目或類別，值則是它的內容。你可以新增多筆項目與值，讓資料庫成為完整、有條理的資料管理工具。',
        bullets: [
          '點資料庫底部的「+ 新增項目」',
          '輸入新項目的各欄位值',
          '表格版面可直接在表格裡輸入或修改',
          '卡片或看板版面會跳出項目面板讓你填寫',
        ],
      },
      {
        id: 'layouts',
        title: '步驟 5：選擇版面配置',
        text: '資訊的呈現方式會直接影響團隊效率。從選單挑選資料庫的版面配置。',
        bullets: [
          '表格：以表格整理項目，清楚有條理',
          '卡片：每筆項目獨立成卡片，更視覺化',
          '看板：依資料庫中某一個欄位分欄，建立簡單的 Kanban 流程追蹤進度',
        ],
      },
      {
        id: 'saved-views',
        title: '建立已儲存的檢視',
        text: '已儲存的檢視可以固定版面、篩選、排序與顯示的欄位。修改檢視後，所有使用這個檢視的連結與嵌入都會同步更新，讓各頁面與空間的呈現保持一致。',
        bullets: [
          '打開要設定的資料庫',
          '設定想要的版面、篩選、排序與顯示欄位',
          '打開工具列中的檢視選單，點「新增檢視」',
          '為新的檢視命名',
        ],
      },
    ],
    products: ['confluence', 'jira'],
    templates: ['project-plan', 'meeting-notes', 'product-requirements'],
    source: 'https://www.atlassian.com/software/confluence/resources/guides/confluence-essentials/organize-structured-data-databases',
  },
];
