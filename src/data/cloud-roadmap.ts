// Atlassian Cloud Roadmap 2026–2027 重點功能。
// 資料來源：https://www.atlassian.com/roadmap/cloud（原廠頁面標示 Last Updated：2026-10-16；本檔於 2026-12-11 整理）。
// 功能名稱、時程、狀態、分類、適用產品都照原廠頁面；zh 與 sum 是鈦坦科技自己寫的中文重點，不是原廠文字的逐句翻譯。
// 已去掉重複與已被正式版取代的 Beta 項目。slug 對應原廠每個項目的分享網址：https://www.atlassian.com/roadmap/cloud/<slug>
// 更新方式：原廠 roadmap 每季更新，更新時對照原廠頁面逐項調整 q（季度）與 st（狀態），並修改 updated。

export const roadmapSource = 'https://www.atlassian.com/roadmap/cloud';
export const roadmapUpdated = '2026/10/16';

export const roadmapCategories: Record<string, string> = {
  ai: 'AI',
  itsm: 'IT 服務管理',
  work: '工作管理',
  devops: 'Agile 與 DevOps',
  security: '資安',
  admin: '管理',
  analytics: '分析',
  perf: '效能與可靠性',
};

// icon 對應 src/assets/products/<icon>.svg；沒有 icon 的（管理後台、分析）用通用圖示
export const roadmapApps: Record<string, { name: string; short?: string; icon?: string }> = {
  jira: { name: 'Jira', icon: 'jira' },
  jsm: { name: 'Jira Service Management', short: 'JSM', icon: 'jsm' },
  conf: { name: 'Confluence', icon: 'confluence' },
  rovo: { name: 'Rovo', icon: 'rovo' },
  bb: { name: 'Bitbucket', icon: 'bitbucket' },
  guard: { name: 'Atlassian Guard', short: 'Guard', icon: 'guard' },
  loom: { name: 'Loom', icon: 'loom' },
  focus: { name: 'Focus', icon: 'focus' },
  talent: { name: 'Talent', icon: 'talent' },
  jpd: { name: 'Jira Product Discovery', short: 'JPD', icon: 'jpd' },
  align: { name: 'Jira Align', icon: 'align' },
  trello: { name: 'Trello', icon: 'trello' },
  compass: { name: 'Compass', icon: 'compass' },
  admin: { name: 'Atlassian Administration', short: '管理後台' },
  analytics: { name: 'Atlassian Analytics', short: 'Analytics' },
};

export interface RoadmapItem { slug: string; title: string; q: string; st: 'soon' | 'rel'; cat: string; apps: string[]; zh: string; sum: string }

// [slug, 原廠功能名稱, 季度, 狀態, 分類, 適用產品, 中文名稱, 中文重點]
const rows: [string, string, string, 'soon' | 'rel', string, string, string, string][] = [
  // ── 2027 Q2 ──
  ['network-access-policies-beta', 'Network access policies (Beta)', '2027Q2', 'soon', 'security', 'bb', 'Pipelines 網路存取政策', '限制 Bitbucket Pipelines 的步驟（包含在裡面執行的 AI agent）只能連到核准的網路位址，降低資料外洩與軟體供應鏈風險。'],
  // ── 2027 Q1 ──
  ['self-hosted-runner-groups', 'Self-hosted runner groups', '2027Q1', 'soon', 'devops', 'bb', '自架 Runner 群組', '把自架的 runner 分組管理，指定哪些 repository 或專案可以使用，共用與敏感的建置環境有清楚、可稽核的存取界線。'],
  ['bitbucket-tests-ga', 'Bitbucket Tests (GA)', '2027Q1', 'soon', 'devops', 'bb', 'Bitbucket 測試管理正式版', '直接在 Pipelines 追蹤測試健康度、執行歷史與失敗趨勢，找出不穩定與太慢的測試，並可讓 AI agent 調查問題、提出修正。'],
  ['pre-deployment-checks', 'Pre-deployment checks', '2027Q1', 'soon', 'devops', 'bb', '部署前檢查', '部署到環境之前，強制通過品質、資安與合規檢查；內建檢查之外也能加入自訂檢查，把 pull request 的把關延伸到部署。'],
  ['performance-insights', 'Performance Insights', '2027Q1', 'soon', 'perf', 'conf,jira', '效能洞察', '管理者可以看到使用者實際感受到的 Jira、Confluence 載入速度，找出變慢的地方並著手調整。'],
  ['confluence-approvals', 'Confluence approvals', '2027Q1', 'soon', 'work', 'conf', 'Confluence 頁面簽核', '直接在 Confluence 頁面上發起並追蹤正式簽核，核准紀錄跟著內容走。'],
  ['confluence-access-links', 'Confluence access links', '2027Q1', 'soon', 'work', 'conf', 'Confluence 存取連結', '用受管理的存取連結，把指定內容分享給組織內的人，不必開放整個空間。'],
  ['editor-improvements', 'Editor improvements', '2027Q1', 'soon', 'work', 'conf', '編輯器強化', 'Confluence 與 Jira 的編輯器更新：更多顏色與文字樣式、更好用的表格與程式碼區塊、可收合標題、浮動目錄，以及重新設計的斜線指令。'],
  ['holiday-aware-on-call', 'Holiday-aware On-call Scheduling', '2027Q1', 'soon', 'itsm', 'jsm', '考量假期的 On-call 排班', '串接行事曆，提早發現值班與假日、請假衝突的時段，避免沒人值班或臨時手動調班。'],
  ['customizable-operations-reports', 'Customizable operations reports', '2027Q1', 'soon', 'itsm', 'jsm', '可自訂的維運報表', '提供現成的維運報表範本，再依團隊關心的指標調整，不必從零設定就能看到服務表現。'],
  ['certificate-management-in-assets', 'Certificate management in Assets', '2027Q1', 'soon', 'itsm', 'jsm', 'Assets 憑證管理', '把 SSL/TLS 憑證當成資產管理，記錄負責人、到期日與相關服務，在憑證過期造成中斷前先續約。'],
  ['generate-survey-insights-with-rovo', 'Generate survey insights with Rovo', '2027Q1', 'soon', 'itsm', 'jsm', '用 Rovo 分析問卷', '讓 Rovo 從問卷回覆中整理出趨勢、主題與建議，用來改善員工的服務體驗。'],
  // ── 2026 Q4 即將推出 ──
  ['agent-sessions-dashboard', 'Agent sessions dashboard', '2026Q4', 'soon', 'ai', 'bb', 'Agent 工作階段儀表板', '在一個 repository 內監看所有 AI agent 的工作進度，並直接打開它們產生的 pull request 審查與回饋。'],
  ['ask-rovo-chat-about-your-code', 'Ask Rovo Chat about your code', '2026Q4', 'soon', 'ai', 'bb,rovo', '用 Rovo Chat 問程式碼', '直接問 Rovo Chat 關於 Bitbucket 程式碼的問題，回答會帶入相關的 Jira 與 Confluence 內容，快速看懂變更或不熟的程式庫。'],
  ['smart-suggested-fields-in-jira', 'Smart suggested fields in Jira', '2026Q4', 'soon', 'ai', 'jira', 'Jira 欄位智慧建議', '建立工作項目時，AI 依現有欄位資料建議最適合的值，減少手動輸入，也讓大型站台的欄位內容更一致。'],
  ['multi-site-rovo-search', 'Multi-site Rovo search', '2026Q4', 'soon', 'ai', 'rovo', 'Rovo 跨站台搜尋', 'Rovo 搜尋可以一次查多個 Atlassian 站台，有多個站台的企業不必先知道資料放在哪一站。'],
  ['compliance-assistant', 'Compliance assistant', '2026Q4', 'soon', 'security', 'guard', '合規助理', '持續檢視 Atlassian Cloud 的設定，找出與最佳實務的落差並提供逐步修正指引，協助管理者符合組織的合規要求。'],
  ['information-protection-policies', 'Information protection policies', '2026Q4', 'soon', 'security', 'guard', '資訊保護政策', '管理者定義要保護的資訊（個資、財務資料、憑證等），Guard 在 Jira 或 Confluence 出現這類內容時自動偵測並處理。需 Guard Premium。'],
  ['rovo-chat-security', 'Rovo Chat security', '2026Q4', 'soon', 'security', 'rovo,guard', 'Rovo Chat 資安防護', '即時偵測並阻擋輸入 Rovo Chat 的敏感資料，讓使用者安心下提示，不會違反政策或外洩資料。'],
  ['connector-data-security', 'Connector data security', '2026Q4', 'soon', 'security', 'rovo,guard', '連接器資料防護', '第三方系統的敏感資料在進入 AI 之前就先被偵測並擋下，導入 AI 不會帶來隱藏的資料風險。'],
  ['provisioning-and-profile-control-for-external-users', 'Provisioning and profile control for external users', '2026Q4', 'soon', 'security', 'guard', '外部使用者的佈建與資料控管', '用 SCIM 大量建立與管理外部協作者，包含邀請還沒有 Atlassian 帳號的人，並控管他們的個人資料欄位。'],
  ['Enforce-Signed-Commits-at-Project-Workspace-Level', 'Enforce signed commits at a project/workspace level', '2026Q4', 'soon', 'devops', 'bb', '專案／工作區層級強制簽章 commit', '要求專案或工作區內所有 repository 的 commit 都必須簽章，可追溯到已驗證的貢獻者。'],
  ['confluence-agentic-automations', 'Confluence Agentic Automations', '2026Q4', 'soon', 'work', 'conf', 'Confluence Agent 自動化', '有 Studio 權限的人都能建立自動化，不再限空間管理員；可以在 Rovo Chat 用自然語言建立，系統也會適時建議可用的自動化。'],
  ['context-hub', 'Context Hub', '2026Q4', 'soon', 'work', 'conf', 'Context Hub', '透過 Teamwork Graph，把每個 Confluence 頁面相關的工作、專案與人員（含第三方工具）一起呈現出來。'],
  ['remix-with-rovo', 'Remix with Rovo', '2026Q4', 'soon', 'work', 'conf', '用 Rovo 重製內容', '把現有的 Confluence 內容轉成圖表、流程圖、資訊圖、時間軸、地圖等視覺化呈現。'],
  ['redesigned-work-item-view', 'Redesigned work item view', '2026Q4', 'soon', 'work', 'jira', '重新設計的工作項目畫面', 'Jira 工作項目的版面重新設計，重點資訊、欄位與活動紀錄排得更清楚，更快看懂並採取行動。'],
  ['loom-for-mac', 'Loom for Mac', '2026Q4', 'soon', 'work', 'loom', 'Loom for Mac 全新版本', '為 macOS 重新打造的原生 App，常駐選單列，錄影、截圖、會議錄製都在同一個 App 完成。'],
  ['create-organizational-structure-to-enforce-data-boundaries', 'Units: Create organizational structure to enforce data boundaries - Open Beta', '2026Q4', 'soon', 'admin', 'admin', 'Units：用組織架構劃分資料邊界', '管理者可以在組織內設定資料可見範圍的邊界，控管哪些單位看得到哪些資料。'],
  ['global-statuses-in-team-managed-spaces', 'Global statuses in team-managed spaces', '2026Q4', 'soon', 'admin', 'jira', 'Team-managed 空間的全域狀態', '狀態定義一次，各團隊都能重複使用，名稱與分類保持一致，報表與 JQL 更好用，團隊仍保有彈性。'],
  ['rovo-agent-template-service-desk', 'Rovo agent templates for service desks', '2026Q4', 'soon', 'itsm', 'jsm', '服務台的 Rovo agent 範本', '服務台管理者可以從範本一鍵建立 Rovo agent，再到 Studio 調整。首批三個範本：升級交接紀錄、請求類型補齊、重開工單檢查。'],
  ['assign-service-date-tickets-to-rovo-agents-from-agents', 'Assign Service Desk tickets to Rovo agents from Agents dropdown', '2026Q4', 'soon', 'itsm', 'jsm', '把工單指派給 Rovo agent', '客服人員可以在工作項目畫面的 Agents 選單，直接把工單交給可用的 Rovo agent 處理。'],
  ['service-based-routing', 'Service based routing', '2026Q4', 'soon', 'itsm', 'jsm', '依服務自動分派', '以 AI 分類搭配服務與團隊的對應設定，把每張工單送到正確的團隊，減少人工分派與轉單。'],
  ['case-management', 'Case management', '2026Q4', 'soon', 'itsm', 'jsm', '案件管理', 'HR、法務等處理敏感案件的團隊可以集中管理案件、隨調查進度記錄案件筆記，並與一般請求分開控管。'],
  ['custom-metrics', 'Custom metrics - Beta', '2026Q4', 'soon', 'itsm', 'jsm', '自訂指標（Beta）', '跨事件、請求與 Assets 的資料建立自己的指標與 KPI，並在不同儀表板重複使用。'],
  ['link-confluence-page-trees-knowledge-base', 'Link Confluence pages & page trees to knowledge base', '2026Q4', 'soon', 'itsm', 'jsm', '知識庫可連結 Confluence 頁面與頁面樹', '除了第三方來源的資料夾，管理者也能把 Confluence 的頁面樹、單一頁面與資料夾連到知識庫。'],
  ['ai-incident-prevention-center', 'AI Incident Prevention Center', '2026Q4', 'soon', 'itsm', 'jsm', 'AI 事件預防中心', '把維運洞察帶進開發流程，強化變更管理的風險評估與緩解建議，預防同類事件重複發生。'],
  ['ai-first-workforce-optimization', 'AI-first Workforce Optimization (WFO)', '2026Q4', 'soon', 'itsm', 'jsm', 'AI 人力最佳化（WFO）', '整合班表、客服人員狀態、處理量上限與分派規則，讓每個請求在對的時間交給對的人，不讓團隊超載。'],
  ['solution-composer', 'Solution Composer', '2026Q4', 'soon', 'itsm', 'jsm', 'Solution Composer', '用自然語言描述需求，AI 依 Teamwork Graph 在幾分鐘內產生可以直接運作的服務台設定。'],
  ['focus-risks', 'Focus: Risks', '2026Q4', 'soon', 'devops', 'focus', 'Focus：風險管理', '在同一個系統記錄、評分並追蹤各 focus area 的風險，主管能更早調整策略計畫。'],
  ['focus-asks', 'Focus: Asks', '2026Q4', 'soon', 'devops', 'focus', 'Focus：跨團隊請求', '用 asks 管理跨團隊相依：協商範圍、承諾日期，並從提出到交付全程追蹤。'],
  ['focus-strategic-events', 'Focus: Strategic Events', '2026Q4', 'soon', 'devops', 'focus', 'Focus：策略決策流程', '為策略取捨提供結構化的提案與決策流程，保留理由、背景與稽核軌跡。'],
  ['talent-workforce-skills', 'Talent: Workforce Skills', '2026Q4', 'soon', 'devops', 'talent', 'Talent：人力技能盤點', '追蹤團隊與組織的技能分布，快速判斷是否有足夠人力執行重點計畫，並找出技能缺口。'],
  // ── 2026 Q4 已發布 ──
  ['agentic-pipelines-ga', 'Agentic Pipelines GA', '2026Q4', 'rel', 'ai', 'bb', 'Agentic Pipelines 正式版', '所有付費的 Bitbucket Cloud 方案都能使用，可在雲端 runner 或自架的 Linux Docker runner 上執行 Claude、Codex 或 Rovo agent。'],
  ['ai-code-reviewer', 'AI Code Reviewer', '2026Q4', 'rel', 'ai', 'jira,bb', 'AI 程式碼審查', 'AI 審查 Bitbucket 與 GitHub 的 pull request，並對照關聯 Jira 工作項目的需求與驗收條件。付費 Jira 訂閱可用。'],
  ['remote-access-to-pipelines-beta', 'Remote access to Pipelines - Beta', '2026Q4', 'rel', 'devops', 'bb', '遠端連入 Pipelines（Beta）', '直接連進執行中的 Pipelines 步驟檢查環境、調查失敗原因並測試修正，不必反覆重跑整個建置。'],
  ['enhanced-code-search', 'Enhanced Code search', '2026Q4', 'rel', 'devops', 'bb', '強化的程式碼搜尋', '全新的原生搜尋，可跨工作區內的 repository 找程式碼，並依 repository、專案、語言或檔案路徑篩選。'],
  ['jira-product-discovery-enterprise-edition', 'Jira Product Discovery Enterprise edition', '2026Q4', 'rel', 'devops', 'jpd', 'Jira Product Discovery Enterprise 版', 'Jira Product Discovery 推出 Enterprise 方案，提供企業級的管理、資安與規模控管。'],
  ['scan-new-attachments', 'Scan new attachments for sensitive data', '2026Q4', 'rel', 'security', 'guard,conf,jira', '掃描新上傳附件的敏感資料', '自動掃描上傳到 Jira 與 Confluence 的新附件，發現敏感內容就通知管理者處理，刪除後仍可還原。需 Guard Premium。'],
  ['Grant-permissions-using-Atlassian-Teams', 'Grant permissions using Atlassian Teams', '2026Q4', 'rel', 'admin', 'conf', '用 Atlassian Teams 授權', '可以直接用 Atlassian Teams 來控管內容的存取權限。'],
  ['slides-in-confluence', 'Slides in Confluence', '2026Q4', 'rel', 'work', 'conf', 'Confluence 簡報', 'AI 原生的簡報功能，取用 Confluence 與 Teamwork Graph 裡的知識，幾秒內產生有視覺設計的簡報。'],
  // ── 2026 Q3 ──
  ['focus-strategic-intelligence', 'Focus: Strategic Intelligence - Open Beta', '2026Q3', 'rel', 'devops', 'focus', 'Focus：策略情報中心（公開 Beta）', '把業務健康度與交付成本放在同一個畫面，Rovo 持續整理工作、目標、人才與投資的變化，讓主管知道該調整什麼。'],
  ['rovo-trends-dashboard', 'Rovo trends dashboard', '2026Q3', 'rel', 'ai', 'rovo', 'Rovo 使用趨勢儀表板', '管理者可以看到組織內每位使用者的 Rovo 使用趨勢，追蹤導入狀況並評估授權投資。'],
  ['teamwork-graph-cli-plugins', 'Teamwork Graph CLI plugins', '2026Q3', 'rel', 'ai', 'rovo', 'Teamwork Graph CLI 外掛', '把 Teamwork Graph CLI 整合進 Cursor、Claude Code、GitHub Copilot、VS Code 等工具，agent 不必切換就能取得 Atlassian 工作脈絡。'],
  ['field-schemas', 'Field schemes - GA', '2026Q3', 'rel', 'admin', 'jira,jsm', '欄位方案正式版', '欄位改用 field scheme 與空間關聯，取代原本的欄位設定與欄位設定方案，大量欄位更容易管理。'],
  ['Enhanced-out-of-the-box-detections', 'Enhanced out-of-the-box detections', '2026Q3', 'rel', 'security', 'guard', '更多內建的敏感資料偵測', '新增更多業界標準，以及美國、英國、澳洲的地區性資料類型偵測，擴大 Jira 與 Confluence 的內容掃描範圍。需 Guard Premium。'],
  ['extending-audit-log-retention-to-12-months', 'Extending Audit Log retention to 12 months', '2026Q3', 'rel', 'security', 'guard', '稽核紀錄保留延長到 12 個月', '稽核紀錄可保留一整年，方便調查事件與因應法規稽核。'],
  ['dashboards-moving-to-insights-app', 'Dashboards in Atlassian Home are moving to the Insights app', '2026Q3', 'rel', 'analytics', 'analytics', 'Home 儀表板移到 Insights', 'Atlassian Home 的儀表板移到 Insights app，用彈性的 AI 畫布呈現工作、目標與服務資料。'],
  ['atlassian-mcp', 'Loom tools in the Atlassian MCP', '2026Q3', 'rel', 'work', 'loom,rovo', 'Atlassian MCP 加入 Loom 工具', 'AI agent 與支援 MCP 的工具可以直接取得 Loom 影片的逐字稿、AI 摘要與待辦事項，也能留言、分享、整理與上傳。'],
  ['atlassian-projectsiin-jira', 'Atlassian projects in Jira', '2026Q3', 'rel', 'work', 'jira', 'Atlassian projects 整合進 Jira', 'Atlassian projects 原生整合到 Jira，交付工作可以連到追蹤它的專案，不必在兩邊重複更新狀態。'],
  ['individual-capacity-planning-in-jira', 'Individual capacity planning in Jira', '2026Q3', 'rel', 'work', 'jira', 'Jira 個人產能規劃', '跨空間規劃每個人投入高階工作的時間，並把產能重新分配到優先的專案。Jira Cloud Premium 與 Enterprise 可用。'],
  ['role-base-access-control', 'Confluence role-based access control', '2026Q3', 'rel', 'work', 'conf', 'Confluence 角色型存取控制（RBAC）', '用清楚的角色取代複雜的細部權限，管理者能很快看出誰可以做什麼，大規模治理更容易。'],
  ['loom-playlists', 'Loom playlists', '2026Q3', 'rel', 'work', 'loom', 'Loom 播放清單', '把影片排成播放清單，用一個連結依序觀看，適合新人到職與產品訓練。Starter 以外的方案可用。'],
  ['hardware-asset-management', 'Hardware Asset Management', '2026Q3', 'rel', 'itsm', 'jsm', '硬體資產管理（HAM）', '管理實體 IT 設備從採購、配發、維護到報廢的完整生命週期，包含請求類型、自動化規則、儀表板與 AI 洞察。'],
  ['surveys', 'Surveys', '2026Q3', 'rel', 'itsm', 'jsm', '問卷', 'Jira Service Management 推出問卷功能，所有付費版本都能使用。'],
  ['private-status-pages', 'Private status pages natively in Jira Service Management', '2026Q3', 'rel', 'itsm', 'jsm', 'JSM 內建私有狀態頁', '事件發生時，內部人員登入後即可查看服務狀態，敏感的可用性資訊不對外，也減少內部詢問。'],
  ['multi-space-work-item-view', 'Multi Space work item View', '2026Q3', 'rel', 'itsm', 'jsm', '跨空間工作項目佇列', '客服人員可以在同一個佇列畫面處理多個專案的工作項目。'],
  ['strategy-collection-universal-hris-connector', 'Strategy Collection: Universal HRIS Connector', '2026Q3', 'rel', 'devops', 'talent', '通用 HRIS 連接器', '從 S3 上的 CSV 檔安全讀取 HRIS 人事資料，寫入 Teamwork Graph 供 Talent 使用。'],
  // ── 2026 Q2 ──
  ['teamwork-graph-cli', 'Teamwork Graph CLI', '2026Q2', 'rel', 'ai', 'rovo', 'Teamwork Graph CLI', '開發者與 AI agent 可以從命令列取得 Atlassian 的工作脈絡，用在腳本、終端機與自動化流程。'],
  ['configure-permissions-for-atlassian-mcp-server', 'Configure permissions for the Atlassian MCP Server', '2026Q2', 'rel', 'ai', 'rovo', 'Atlassian MCP Server 權限設定', '管理者可以更細地控制組織內 MCP 使用者能用哪些工具組與產品，分階段開放 MCP。'],
  ['Network-based-access-restrictions', 'Network-based access restrictions', '2026Q2', 'rel', 'security', 'admin', '依網路限制存取', '管理者可以限制只有在核准網路上的使用者才能登入 Atlassian Cloud。'],
  ['Automatic-classifications', 'Automatic classifications', '2026Q2', 'rel', 'security', 'guard,conf,jira', '自動資料分類', '用內建與自訂 regex 的偵測規則，自動為新舊內容套用資料分類標籤。需 Guard Premium。'],
  ['Scan-existing-data-across-full-sites', 'Scan existing data across full sites', '2026Q2', 'rel', 'security', 'guard,conf', '全站既有資料掃描', '掃描整個 Jira 與 Confluence 站台既有的資料，找出敏感內容並匯出位置清單供檢視與處理。需 Guard Premium。'],
  ['guest-access-GA', 'Guest Access - GA', '2026Q2', 'rel', 'devops', 'jira', 'Jira 訪客存取正式版', '付費方案可以免費加入外部網域的訪客；訪客一次只能進入一個空間、權限受限，每位付費使用者可加 5 位訪客。'],
  ['Formula-custom-field', 'Formula custom field', '2026Q2', 'rel', 'admin', 'jira', '公式自訂欄位', '依自訂運算式即時計算並顯示結果的欄位，支援數字、日期時間與文字，team-managed 與 company-managed 專案都能用。'],
  ['Create-context-rich-Jira-work-items-from-Loom', 'Create context rich Jira work items from Loom', '2026Q2', 'rel', 'work', 'jira,loom', '從 Loom 建立 Jira 工作項目', '用 Loom 錄影時一併擷取 console 與 network 紀錄，直接建立資訊完整的 Jira bug 回報。'],
  ['live-chat', 'Live Chat', '2026Q2', 'rel', 'itsm', 'jsm', '即時對話', '員工在 JSM 入口網站求助時可以即時對話：先由 Rovo 回應，需要時無縫轉給真人客服。'],
  ['AI-Root-Cause-Analysis', 'AI Root Cause Analysis', '2026Q2', 'rel', 'itsm', 'jsm,rovo', 'AI 根因分析', '事件發生時，綜合自家與第三方來源的資料快速找出根本原因，縮短修復時間。'],
  ['ai-assisted-playbook', 'AI-assisted Playbook Creation in JSM', '2026Q2', 'rel', 'itsm', 'jsm', 'AI 協助建立 Playbook', '用 AI 把現有的 runbook、操作指南與 SOP 轉成結構化的 JSM playbook，讓處理方式一致。'],
  ['Change-Risk-assessment--and-Automation-improvements', 'Change Risk assessment, and Automation improvements', '2026Q2', 'rel', 'itsm', 'jsm', '變更風險評估與自動化強化', '依過往模式、相依關係與自訂規則評估變更的風險與影響；自動化規則也能納入行事曆事件、凍結期與維護期。'],
  ['enhancing-service-registry', 'Enhancing Service Registry in JSM', '2026Q2', 'rel', 'itsm', 'jsm', '服務登錄強化', '服務登錄與 Assets 整合，在同一個地方建立、查找與管理服務，成為服務及其關聯物件的單一來源。'],
  ['AI-Signal-and-Noise-Classification-of-Alerts-and-Alert-Groups---Open-EAP', 'AI signal and noise classification of alerts - Open EAP', '2026Q2', 'rel', 'itsm', 'jsm', 'AI 警示訊號／雜訊分類（EAP）', '用 AI 把警示與警示群組分成訊號與雜訊，值班人員可以把時間放在真正重要的警示上。'],
  ['Assets-Common-Data-Model--CDM----Open-EAP', 'Assets Common Data Model (CDM) - Open EAP', '2026Q2', 'rel', 'itsm', 'jsm', 'Assets 共通資料模型（EAP）', '一組標準的 Assets 資料結構，物件定義公開，客戶與 App 開發者都能依循同一套可預期的模型。'],
  ['unified-packages', 'Unified Packages Registry for NPM and Maven', '2026Q2', 'rel', 'devops', 'bb', 'NPM 與 Maven 套件庫', '在工作區層級發布、儲存與管理 NPM 與 Maven 套件，並與 CI/CD 流程及 repository 整合。'],
  ['merge-queues', 'Merge Queues - Open Beta', '2026Q2', 'rel', 'devops', 'bb', 'Merge Queues（公開 Beta）', '自動排序並驗證合併，主分支保持可上線狀態，不必手動 rebase。'],
  ['track-focus-area-budgets-forecasts-actuals-and-benefits', 'Track Focus Area budgets, forecasts, actuals, and benefits', '2026Q2', 'rel', 'devops', 'focus', 'Focus：預算、預測與實際效益', '在 Focus 比較實際成本效益與預算、預測；數值可手動輸入，或用 CSV 與公開 API 從財務系統匯入。'],
  ['track-and-manage-all-focus-area-costs-labor-and-nonlabor', 'Track and manage all Focus Area costs, labor and non-labor', '2026Q2', 'rel', 'devops', 'focus', 'Focus：人力與非人力成本', '除了人力成本，也能追蹤非人力成本，並把支出分類為資本、營運或自訂類別。'],
  ['atlassian-focus-public-apis', 'Atlassian Focus public APIs', '2026Q2', 'rel', 'devops', 'focus', 'Focus 公開 API', '提供公開 API，可以為 Focus 開發整合與自動化。'],
  ['align-rovo-skill-for-jira-align-beta', 'Align: Rovo Skill for Jira Align - Beta', '2026Q2', 'rel', 'devops', 'align', 'Jira Align 的 Rovo 技能（Beta）', '在 Jira Align 裡用 Rovo 直接詢問策略、目標與待辦項目的問題。'],
  // ── 2026 Q1 ──
  ['ai-access-controls', 'AI Access Controls', '2026Q1', 'rel', 'ai', 'rovo', 'AI 存取控制', '管理者可以逐步對特定 App 或團隊開放 Rovo；Cloud Enterprise 方案還能指定對哪些群組開放。'],
  ['Automation---Conditional-Branching-Orchestration', 'Automation - Conditional Branching Orchestration', '2026Q1', 'rel', 'ai', 'jira,jsm,conf', '自動化：條件分支', '自動化流程可以依條件是否成立決定下一步，搭配平行執行與條件式等待，處理多步驟的流程。'],
  ['Automation---Retry-orchestration-workflow', 'Automation - Retry orchestration workflow', '2026Q1', 'rel', 'itsm', 'conf,jira,jsm', '自動化：重試迴圈', '管理者可以讓流程的某一段重複執行到條件成立為止，並設定最多重試幾次。'],
  ['Org-level-data-security-policies', 'Org-level data security policies', '2026Q1', 'rel', 'security', 'guard,conf,jira', '組織層級資料安全政策', '在組織層級套用資料安全政策（包含預設關閉），各團隊的保護標準一致。'],
  ['Block-Mobile-browser', 'Block mobile browser', '2026Q1', 'rel', 'security', 'guard', '封鎖行動瀏覽器', '組織管理者可以禁止從手機瀏覽器存取，但仍允許使用行動 App。'],
  ['Configure-IP-allowlisting-by-Geolocation-Country', 'Configure IP allowlisting by Geolocation/Country', '2026Q1', 'rel', 'security', 'conf,guard,jira', '依國家設定 IP 允許清單', '限制只有來自核准國家的 IP 才能存取站台，與既有的 IP 允許清單互補。'],
  ['Multiple-external-user-security-policies', 'Multiple external user security policies', '2026Q1', 'rel', 'security', 'guard', '多組外部使用者安全政策', '針對不同類型的外部使用者，套用不同的驗證政策。'],
  ['Improved-audit-log-investigations-with-query-language---GA', 'Improved audit log investigations with query language - GA', '2026Q1', 'rel', 'admin', 'admin', '稽核紀錄查詢語言正式版', '用類似 JQL 的 Audit Log Query Language 查詢稽核紀錄，調查更有效率。'],
  ['Improved-fields-management', 'Improved fields management', '2026Q1', 'rel', 'admin', 'jira,jsm,jpd', '欄位管理改版', '重新設計的欄位管理介面，管理者更容易掌控大量欄位。'],
  ['Centrally-view-Atlassian-Teams-in-Atlassian-Administration', 'Centrally view Atlassian Teams in Atlassian Administration', '2026Q1', 'rel', 'admin', 'conf,jira', '在管理後台集中檢視 Teams', '在 Atlassian Administration 用單一畫面查看所有 Atlassian Teams。'],
  ['Global-Admin-View-for-Loom', 'Global admin view for Loom', '2026Q1', 'rel', 'admin', 'loom', 'Loom 全域管理檢視', '管理者可以查看工作區內所有公開與可存取的影片，變更存取權與擁有者，並搜尋篩選特定影片。'],
  ['transform-sync-save', 'Blocks: transform, sync, and save content', '2026Q1', 'rel', 'work', 'conf', 'Blocks：轉換、同步與儲存內容', '編輯器以 block 為基本單位，內容可以在 Confluence 與 Jira 之間轉換、同步與儲存。'],
  ['Create-with-Rovo', 'Create with Rovo', '2026Q1', 'rel', 'work', 'conf', '用 Rovo 建立內容', '依 Jira、Confluence、Loom 與 Teamwork Graph 的資訊，產生符合你角色與任務的頁面、Live Docs 與白板。'],
  ['Trello-Planner-in-mobile-apps', 'Trello Planner in mobile apps', '2026Q1', 'rel', 'work', 'trello', 'Trello Planner 行動版', 'iOS 與 Android App 也能使用 Planner：安排專注時間、加入卡片並連接多個行事曆。'],
  ['Ability-to-capture-card-content-from-a-Chrome-browser', 'Ability to capture card content from a Chrome browser', '2026Q1', 'rel', 'work', 'trello', '從 Chrome 擷取內容到 Trello', '用 Chrome 擴充功能把網頁上的文字、圖片或網址一鍵加到 Trello 收件匣。'],
  ['Public-status-pages-natively-in-Jira-Service-Management', 'Public status pages natively in Jira Service Management', '2026Q1', 'rel', 'itsm', 'jsm', 'JSM 內建公開狀態頁', '直接在 JSM 建立對外的狀態頁，向外部使用者公告服務可用性、中斷與維護，不必另外使用其他產品。'],
  ['Assets-support-for-10M-objects', 'Assets support for 10M objects', '2026Q1', 'rel', 'itsm', 'jsm', 'Assets 支援 1,000 萬個物件', 'JSM Cloud 的 Assets 物件上限從 300 萬提高到 1,000 萬。'],
  ['Automation-Improvements-for-Assets', 'Automation improvements for Assets', '2026Q1', 'rel', 'itsm', 'jsm', 'Assets 自動化強化', '新增 Assets 的自動化能力與更細的控制，減少手動作業與複雜的替代做法。'],
  ['Out-of-the-box-templates-for-Playbooks', 'Out of the box templates for Playbooks', '2026Q1', 'rel', 'itsm', 'jsm', 'Playbook 現成範本', '管理者可以從現成範本開始建立含自動化與指引步驟的 playbook，再依需求修改。'],
  ['Playbooks-supported-on-Rovo', 'Playbooks supported on Rovo', '2026Q1', 'rel', 'itsm', 'jsm', '在 Rovo 詢問 Playbook', 'Rovo 使用者可以在對話中直接詢問 playbook 的內容。'],
  ['Alert-Group-Customization', 'Alert group customization', '2026Q1', 'rel', 'itsm', 'jsm', '警示群組自訂', '管理者可以依服務、整合、標籤或來源，自訂 AI 如何把警示分組。'],
  ['AIOps-Alert-Groups-Mobile', 'AIOps - Alert Groups on Mobile', '2026Q1', 'rel', 'itsm', 'jsm', '行動版 AI 警示群組', 'Jira 行動 App 也能看到 AI 建立的警示群組，並對同類警示批次處理。'],
  ['Rovo-Dev-in-Pipelines', 'Rovo Dev in Pipelines - Beta', '2026Q1', 'rel', 'devops', 'bb', 'Pipelines 裡的 Rovo Dev（Beta）', '用 Rovo Dev 與 Pipelines 建立由 AI agent 執行的建置、測試與部署流程。'],
  ['Unified-billing-for-Bitbucket-Cloud', 'Unified billing for Bitbucket Cloud', '2026Q1', 'rel', 'devops', 'bb', 'Bitbucket Cloud 統一帳務', 'Bitbucket Cloud 的帳務體驗與其他 Atlassian App 一致。'],
  ['Enhanced-navigation-experience-for-Bitbucket', 'Enhanced navigation experience for Bitbucket', '2026Q1', 'rel', 'devops', 'bb', 'Bitbucket 新版導覽', 'Bitbucket 改用與其他 Atlassian Cloud App 一致的新導覽介面。'],
  ['align-redesigned-roadmap-experience', 'Align: Redesigned Roadmap experience', '2026Q1', 'rel', 'devops', 'align', 'Jira Align 新版 Roadmap', '重新設計的 Roadmap 畫面，介面更精簡、效能更好，可顯示的欄位也更多。'],
  ['Auto-Populated-Component-Data', 'Auto-Populated Component Data', '2026Q1', 'rel', 'devops', 'compass', 'Compass 自動帶入元件資料', '已把 Bitbucket 連到 Jira 的新 Compass 客戶，repository 會自動匯入，負責人與相關文件等資料也會自動帶入。'],
];

export const roadmapItems: RoadmapItem[] = rows.map(([slug, title, q, st, cat, apps, zh, sum]) => ({ slug, title, q, st, cat, apps: apps.split(','), zh, sum }));

// 這些較新的項目在原廠網站還沒有專屬網址（2026-12-11 檢查為 404），「看原廠說明」改連到 roadmap 總頁。
const noPage = new Set(['pre-deployment-checks', 'bitbucket-tests-ga', 'network-access-policies-beta', 'self-hosted-runner-groups', 'agent-sessions-dashboard', 'ask-rovo-chat-about-your-code', 'compliance-assistant', 'confluence-agentic-automations', 'context-hub', 'loom-for-mac', 'agentic-pipelines-ga', 'ai-code-reviewer', 'atlassian-mcp', 'teamwork-graph-cli-plugins', 'remote-access-to-pipelines-beta', 'teamwork-graph-cli']);
export const roadmapLink = (slug: string) => (noPage.has(slug) ? roadmapSource : `${roadmapSource}/${slug}`);
