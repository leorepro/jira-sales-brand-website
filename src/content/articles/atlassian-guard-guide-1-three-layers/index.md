---
title: "[Atlassian Guard 管理員指南] 三層防護：平台內建、Guard Standard、Guard Premium 各管什麼"
seoTitle: "Atlassian Guard Standard 與 Premium 差異：三層防護一次看懂"
description: "Atlassian Cloud 的安全功能分成平台內建、Guard Standard、Guard Premium 三層。本文依原廠支援文件整理每一層的功能、稽核紀錄的可見範圍、內容掃描與遮蔽的限制，協助管理員向主管說明 Guard 的定位。"
category: blog
date: 2026-12-18
cover: ./cover.webp
tags: ["Atlassian Guard", "Guard", "資安", "Jira 管理員", "權限治理"]
author: "Leo Chiang"
---

主管問「我們已經買了 Jira，為什麼還要買 Guard」時，管理員需要一個簡單的答案：Jira 的方案決定產品有哪些功能，Guard 決定整個組織的帳號怎麼登入、資料能從哪裡出去。

Atlassian Cloud 的安全功能可以分成三層：所有客戶都有的平台內建功能、Guard Standard、Guard Premium。這篇依原廠支援文件整理每一層各管什麼，以及導入前要知道的限制。

閱讀前的前提：

- 內容依 2026 年 12 月的原廠支援文件、產品頁與官方社群公告整理。
- Guard Premium 的功能更新很快，文中標示為即將推出的項目，時程可能變動。
- 原廠不同頁面的寫法有出入時，本文採用較細的支援文件，並在文中標示。

<div class="toc"><p class="toc__title">Atlassian Guard 管理員指南</p><ol>
<li>三層防護篇：平台內建、Standard、Premium 怎麼分（本篇）</li>
<li><a href="../atlassian-guard-guide-3-sso-scim/" data-track="Guard 管理員指南：帳號篇">帳號篇：網域驗證、單一登入與 SCIM</a></li>
<li><a href="../atlassian-guard-guide-4-authentication-policies/" data-track="Guard 管理員指南：驗證政策篇">驗證政策篇：不同身分套用不同的登入規則</a></li>
<li><a href="../atlassian-guard-guide-5-tokens-service-accounts-mobile/" data-track="Guard 管理員指南：憑證與裝置篇">憑證與裝置篇：API token、service account 與行動裝置</a></li>
<li><a href="../atlassian-guard-guide-6-data-security-policy/" data-track="Guard 管理員指南：資料出口篇">資料出口篇：data security policy 的六個控制項</a></li>
<li><a href="../atlassian-guard-guide-7-shadow-it-audit-log/" data-track="Guard 管理員指南：可視性篇">可視性篇：shadow IT 與稽核紀錄</a></li>
<li><a href="../atlassian-guard-guide-8-classification-dlp/" data-track="Guard 管理員指南：資料分類與 DLP 篇">資料分類與 DLP 篇：找出、標示、遮蔽敏感資料</a></li>
<li><a href="../atlassian-guard-guide-9-guard-detect/" data-track="Guard 管理員指南：偵測篇">偵測篇：Guard Detect 的異常行為偵測</a></li>
<li><a href="../atlassian-guard-guide-2-plans-billing/" data-track="Guard 管理員指南：選版與計費篇">選版與計費篇：怎麼算人數、估費用、決定買哪一版</a></li>
<li><a href="../../products/guard/#plans" data-track="Guard 管理員指南：產品頁方案比較">功能對照表：Atlassian Guard 產品頁的方案比較</a></li>
</ol></div>

<div class="toc"><p class="toc__title">目錄</p><ol>
<li>三層怎麼分</li>
<li>管理員要先建立的三個觀念</li>
<li>Guard Standard：身分與存取</li>
<li>Guard Standard：資料出口</li>
<li>Guard Standard：可視性與稽核紀錄</li>
<li>Guard Premium：資料分類</li>
<li>Guard Premium：敏感資料的偵測與遮蔽</li>
<li>Guard Premium：使用者活動偵測</li>
<li>Guard Premium：AI 與 Rovo 的管控</li>
<li>導入前要知道的限制</li>
<li>三個主要價值</li>
<li>結語</li>
<li>參考資料</li>
</ol></div>

## 三層怎麼分

Guard Standard 管的是誰能進來、怎麼進來。Guard Premium 管的是進來之後，資料有沒有外洩、有沒有異常行為。

| 層級 | 定位 | 代表功能 | service account 上限 |
| --- | --- | --- | --- |
| 平台內建 | 所有雲端客戶都有的基本保護 | 兩步驟驗證、密碼政策、閒置工作階段、封鎖建立 API token、保存 180 天的稽核紀錄 | 5 個 |
| Guard Standard | 身分、存取與資料出口的集中管控 | 單一登入、SCIM、多組驗證政策、外部使用者政策、data security policy、shadow IT 探索 | 250 個 |
| Guard Premium | 敏感資料的分類、偵測與應變 | 資料分類、內容掃描、Findings 與遮蔽、使用者活動偵測、SIEM 整合 | 1,000 個 |

service account 是給整合與自動化使用的非人類身分，不佔產品的授權人數。1,000 個的上限依原廠 Guard Premium 產品頁；支援文件則把 1,000 個寫在 Enterprise 方案之下。service account 的用法見 <a href="../atlassian-api-credentials-3-service-account/" data-track="Guard 三層防護：服務帳號篇">API 憑證系列的服務帳號篇</a>。

Guard 的前身是 Atlassian Access，Access 原有的功能都歸入 Guard Standard。

## 管理員要先建立的三個觀念

- <strong>Guard 管的是受管理帳號。</strong> 組織要先驗證公司網域並認領帳號，政策才套得上去。非公司網域的協作者由另一套外部使用者安全政策管理。
- <strong>Guard 與產品方案是兩條線。</strong> Jira、Confluence 的 Standard、Premium、Enterprise 是產品方案；Guard Standard、Guard Premium 是安全訂閱。部分稽核紀錄要兩者搭配才看得到。
- <strong>Premium 是 Standard 的加購層。</strong> 原廠的定義是 Guard Standard 的 add-on。Cloud Enterprise 方案已內含 Guard Standard，但不含 Guard Premium。

## Guard Standard：身分與存取

<strong>單一登入</strong>

受管理帳號一律經公司的 IdP 登入。依原廠的方案對照表，SAML 單一登入適用 Jira、Jira Service Management、Jira Product Discovery、Jira Align、Confluence、Bitbucket、Trello 與 Statuspage。

<strong>SCIM 使用者佈建</strong>

帳號與群組由 IdP 同步。員工離職時，在 IdP 停用帳號，Atlassian 的存取權就一併解除。

<strong>驗證政策</strong>

驗證政策的設定項目，有些是平台內建，有些需要 Guard Standard：

| 設定 | 平台內建 | 需要 Guard Standard |
| --- | --- | --- |
| 兩步驟驗證 | 有 | |
| 密碼強度與密碼到期 | 有 | |
| 閒置工作階段時間 | 有 | |
| 允許或封鎖建立 API token | 有 | |
| 強制單一登入 | | 有 |
| 固定的工作階段到期時間 | | 有 |
| API token 有效期上限 | | 有 |
| 多組政策，對不同帳號套用不同規則 | | 有 |

API token 的有效期上限可以設為 1 到 365 天。沒有設定時，新建立的 token 預設一年到期。token 的建立與管控方式，見 <a href="../atlassian-api-credentials-4-admin-api-key/" data-track="Guard 三層防護：管理員篇">API 憑證系列的管理員篇</a>。

<strong>外部使用者安全政策</strong>

對非公司網域的協作者，可以設定：

- 登入時要求單一登入，或要求一次性驗證碼。
- 工作階段的到期時間。閒置時限可以設在 15 分鐘到 30 天之間。
- 封鎖 API token。

<strong>行動裝置 app 政策</strong>

適用 Jira、Confluence、Opsgenie 與 Rovo 的 iOS、Android app，受管理帳號與外部使用者都可以套用。可設定的項目包含：

- 封鎖螢幕截圖與螢幕錄影。
- 禁止剪下、複製，以及分享、儲存與備份。
- 要求資料加密，要求生物辨識或裝置密碼。
- 封鎖已越獄或 root 的裝置，設定作業系統的最低版本。

政策也可以和 Microsoft Intune 整合，這個做法只適用受管理帳號。

## Guard Standard：資料出口

data security policy 是組織層的政策，用來控制資料能從哪些出口離開。目前有六個控制項：

| 控制項 | 作用 |
| --- | --- |
| 匿名存取 | 封鎖 Jira 與 Confluence 的匿名存取 |
| 資料匯出 | 封鎖頁面、空間與工作項目的匯出 |
| 附件下載 | 封鎖附件下載 |
| 公開連結 | 封鎖 Confluence 公開連結 |
| Marketplace 與自訂 app 存取 | 指定哪些 app 不能讀取特定範圍的內容 |
| Atlassian MCP server | 決定 AI 工具能否透過 MCP 讀取內容 |

三層的差別在於可用的控制項與例外範圍：

- <strong>沒有 Guard：</strong> 只能使用 Marketplace 與自訂 app 存取這一項。
- <strong>Guard Standard：</strong> 六項都可以使用，例外範圍可以選空間或 app。
- <strong>Guard Premium：</strong> 另外可以依分類等級設定範圍，例如只封鎖最高機密內容的匯出。

Atlassian MCP server 的控制方式，在 <a href="../atlassian-mcp-server-admin-controls/" data-track="Guard 三層防護：MCP 管理設定">Atlassian MCP server 管理設定：六個控制點與十二個情境</a> 有完整說明。導入 AI 之前要檢查的項目，見<a href="../atlassian-admin-ai-security-checklist/" data-track="Guard 三層防護：AI 安全檢查清單">管理員的安全檢查清單</a>。

## Guard Standard：可視性與稽核紀錄

<strong>shadow IT 探索</strong>

自動找出受管理帳號自行建立的 Atlassian 雲端站台，讓管理員知道組織以外還有哪些站台在使用。

<strong>稽核紀錄的保存期限</strong>

- 未訂閱 Guard：保存 180 天。
- 訂閱 Guard：保存 365 天。原廠文件的說明是自 2026 年 10 月 1 日起適用，並以 2026 年 10 月 1 日到 2027 年 10 月 1 日的紀錄為例。

<strong>各方案看得到哪些紀錄</strong>

組織層的管理操作紀錄，訂閱 Guard Standard 就看得到。Jira、Jira Service Management 與 Confluence 產品內的紀錄，則要看組合：

| 訂閱組合 | 產品的管理操作紀錄 | 產品的使用者活動紀錄 |
| --- | --- | --- |
| 只有 Guard Standard | 無 | 無 |
| Guard Standard 加產品的 Premium 方案 | 有 | 無 |
| Cloud Enterprise | 有 | 有 |
| Guard Premium | 有 | 有 |

使用者活動紀錄記錄的是誰看了、建立了、修改了什麼。原廠的方案對照表把這一項列在 Guard Standard 之下，稽核紀錄的支援文件則寫需要 Guard Premium 或 Cloud Enterprise。本文採用後者，評估時建議再向原廠確認。

<strong>稽核紀錄 webhook</strong>

可以把稽核事件即時送到外部工具，每個組織最多註冊 3 個。需要 Guard Premium，或 Jira、Confluence、Jira Service Management 的 Enterprise 方案。

## Guard Premium：資料分類

- <strong>分類等級由組織自訂。</strong> 管理員建立並發布等級，例如公開、內部、機密、限閱。
- <strong>可分類的內容：</strong> Confluence 的頁面、部落格文章、資料庫與白板，Jira 的工作項目，以及 Jira Service Management 的請求。
- <strong>自動分類規則：</strong> 把內容掃描的偵測結果對應到分類等級，對既有與新增的內容都會套用。規則預設為停用，草稿頁不會套用。
- <strong>重新分類控管：</strong> 可以設定誰能手動分類，並限制使用者只能把規則設定的等級改得更高。

自動分類規則與重新分類控管，依原廠社群公告已在 2026 年 6 月 15 日開放給所有 Guard Premium 客戶。部分支援文件的頁首仍標示為搶先體驗，應該是文件尚未更新。

## Guard Premium：敏感資料的偵測與遮蔽

<strong>即時內容掃描</strong>

使用者儲存內容時掃描敏感資料，類別包含憑證、金融資料、身分資料與健康資料。原廠在 2026 年新增 60 個內建偵測，涵蓋更多地區的格式，以及常見的 token 與 API key 樣式。

<strong>自訂偵測</strong>

可以用字詞或正規表示式建立偵測。每個偵測最多 50 個字詞，每個組織最多 100 個自訂偵測。

<strong>全站掃描</strong>

掃描既有的 Jira 與 Confluence 內容：

- 範圍可以選全部，或指定的站台。
- 結果是 CSV 檔，列出位置與偵測類型，不含敏感資料本身。
- 每 90 天最多掃描三次，一次只處理一個。

<strong>附件掃描</strong>

新上傳的附件會被掃描，支援 PDF、Office 文件、圖片與純文字等格式。

<strong>Findings</strong>

Atlassian Administration 裡的單一檢視，位置在 Security 下的 Data protection。它彙整即時掃描與全站掃描的結果，管理員可以標記誤判，並逐筆或批次遮蔽。目前只有組織管理員可以使用。

<strong>遮蔽</strong>

把敏感文字換成黑色色塊。涵蓋範圍如下：

- Confluence：頁面與部落格文章的標題、內文與程式碼區塊。
- Jira：工作項目的欄位、歷程、留言、工作紀錄與程式碼區塊。

遮蔽後 30 天內可以還原，但只能透過 Guard Detect API，介面上沒有還原按鈕。

<strong>information protection policy</strong>

用規則偵測 Jira 與 Confluence 的敏感資料，動作可以選擇建立違規紀錄供管理員審查，或直接自動遮蔽。政策的範圍可以是整個組織、特定站台或特定 app。

## Guard Premium：使用者活動偵測

Guard Detect 監看五類使用者活動，符合條件時產生警示：

| 類別 | 例子 |
| --- | --- |
| 授權與存取 | 組織管理員異動、驗證政策變更 |
| 資料外洩 | 頁面與空間匯出、稽核紀錄匯出 |
| 異常使用行為 | 短時間內大量讀取頁面或工作項目 |
| app 設定 | 匿名或公開存取的設定變更 |
| 整合變更 | Marketplace app 的安裝與移除 |

調查與應變的配套：

- 警示在清單中保留 180 天。
- 警示可以送到 Slack、Microsoft Teams 或 SIEM。
- 內容掃描的警示可以作為 Automation 的觸發條件。這項功能除了 Guard Premium，還需要 Jira 與 Confluence 的 Premium 或 Enterprise 方案。
- 可以把特定使用者排除在使用者活動偵測之外，或把特定頁面排除在內容掃描之外。

實際的操作畫面，見 <a href="../atlassian-guard-premium-detect-respond/" data-track="Guard 三層防護：Detect 與 Respond 實戰">Atlassian Guard (Premium) 的 Detect & Respond 實戰示範</a>。

## Guard Premium：AI 與 Rovo 的管控

- <strong>已可使用：</strong> 依分類等級控制 Atlassian MCP server 能否讀取內容。
- <strong>已可使用：</strong> Rovo Chat 安全與 connector data security。依原廠 2026 年 12 月 11 日的社群公告，這兩項已開放給 Guard Premium 客戶，設定位置在 Atlassian Administration 的 AI and Rovo 底下。connector data security 只掃描啟用之後才建立索引的內容。
- <strong>即將推出：</strong> exact data match、語意偵測，以及使用者輸入當下就攔截的功能。原廠在 2026 年 10 月列為即將推出，時程可能變動。

## 導入前要知道的限制

以下限制都出自原廠支援文件。Guard Premium 的資料保護有明確的範圍，評估時不要把它當成涵蓋所有內容的 DLP 產品。

<strong>內容掃描不涵蓋的範圍</strong>

- Confluence 的白板與資料庫。
- 附件檔名、標籤、空間與專案的描述、範本、sprint 名稱、欄位設定。
- Jira 預先填好的欄位選項，以及第三方 app 寫入的文字。

<strong>附件掃描的限制</strong>

- 只掃描新上傳的附件，既有附件不在範圍內。
- 超過 5 MB 的附件、壓縮檔不會掃描。
- PDF 內的文字會掃描，PDF 內的圖片不會。
- 「可能含有人物的圖片」這項偵測要另外啟用，啟用後才會擷取這類圖片裡的文字。

<strong>Jira 的掃描限制</strong>

- 既有的工作項目，沒有變動的欄位不會掃描。欄位被更新時才會產生警示，補救方式是執行全站掃描。
- rich text 欄位超過 64 KB，或工作項目超過 1 MB 時無法掃描。

<strong>遮蔽與刪除的限制</strong>

- Confluence 只遮蔽目前的版本。要清除歷史版本，只能刪除含敏感資料的版本，刪除後無法還原，貢獻者紀錄也會一併消失。
- 附件不能局部遮蔽，只能整個刪除，30 天後永久刪除。
- 內容被遮蔽後，發布頁面或更新工作項目的人會收到通知。

<strong>政策執行的限制</strong>

- Atlassian MCP server 的控制項只對 OAuth 連線生效，以 API token 連線的工具不受這項政策約束。
- 全站掃描與部分整合功能，在 Atlassian Government Cloud 不提供。

## 三個主要價值

- <strong>帳號的生命週期由 IdP 帶動。</strong> 到職、調動、離職不必逐一到各站台開關帳號。
- <strong>資料出口在組織層一次設定。</strong> 匯出、公開連結、匿名存取與 MCP 讀取，不必到每個站台分別調整。
- <strong>敏感資料看得見，也清得掉。</strong> 全站掃描找出歷年累積的憑證與個資，再用 Findings 批次遮蔽。前兩項 Guard Standard 就能做到，這一項需要 Guard Premium。

## 結語

向主管說明 Guard 時，可以用三層來回答：平台內建的功能保護單一帳號，Guard Standard 把帳號與資料出口收回組織層管理，Guard Premium 再處理資料本身的敏感程度與異常行為。至於要買哪一版、要付多少，下一篇有完整的算法。

- 下一篇：<a href="../atlassian-guard-guide-3-sso-scim/" data-track="Guard 管理員指南：下一篇 帳號篇">帳號篇：網域驗證、單一登入與 SCIM</a>
- 功能對照表：<a href="../../products/guard/#plans" data-track="Guard 管理員指南：產品頁方案比較（文末）">Atlassian Guard 產品頁的方案比較</a>
- 延伸閱讀：<a href="../atlassian-guard-overview/" data-track="Guard 管理員指南：延伸 Guard 是什麼">Atlassian Guard 是什麼？用 Protect / Detect / Respond 一次看懂企業級資安策略</a>

## 參考資料

- [Understand Atlassian Guard](https://support.atlassian.com/security-and-access-policies/docs/understand-atlassian-guard/)
- [Atlassian Guard app and plan availability](https://support.atlassian.com/security-and-access-policies/docs/atlassian-guard-product-and-plan-availability/)
- [Understand service accounts](https://support.atlassian.com/user-management/docs/understand-service-accounts/)
- [Authentication policy settings for your organizations](https://support.atlassian.com/security-and-access-policies/docs/authentication-policy-settings-for-your-organizations/)
- [Available external user security settings](https://support.atlassian.com/security-and-access-policies/docs/available-external-user-security-settings/)
- [Mobile policy (MAM) security controls and supported apps](https://support.atlassian.com/security-and-access-policies/docs/mobile-policy-mam-security-controls-and-supported-apps/)
- [What is a data security policy?](https://support.atlassian.com/security-and-access-policies/docs/what-is-a-data-security-policy/)
- [Accessing audit log activities](https://support.atlassian.com/security-and-access-policies/docs/accessing-audit-log-activities/)
- [Learn more about audit log webhooks](https://support.atlassian.com/security-and-access-policies/docs/learn-more-about-audit-log-webhooks/)
- [What sensitive data is detected?](https://support.atlassian.com/security-and-access-policies/docs/what-sensitive-data-is-detected/)
- [What happens when data is redacted or deleted from findings?](https://support.atlassian.com/security-and-access-policies/docs/what-happens-when-data-is-redacted-or-deleted-from-findings/)
- [What is an information protection policy?](https://support.atlassian.com/security-and-access-policies/docs/what-is-an-information-protection-policy/)
- [What events are detected?](https://support.atlassian.com/security-and-access-policies/docs/what-events-are-detected/)
- [Guard Premium 產品頁](https://www.atlassian.com/software/guard/guard-premium)
- [Secure your organization with data visibility and classification at scale（社群公告）](https://community.atlassian.com/forums/Articles/Secure-your-organization-with-data-visibility-and-classification/ba-p/3224652)
- [Unlock more from Rovo with guardrails for sensitive data（社群公告）](https://community.atlassian.com/forums/discussion/3321379/unlock-more-from-rovo-with-guardrails-for-sensitive-data)
- [Atlassian Guard at Team '26 Europe（社群公告）](https://community.atlassian.com/forums/discussion/3313678/atlassian-guard-at-team-26-europe-protecting-the-data-that-powers-ai)
