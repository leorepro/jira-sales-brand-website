---
title: "[實務指南] 最完整 Atlassian MCP server 管理設定：站台管理員必看的六個控制點與十二個情境完整解析"
seoTitle: "Atlassian MCP Server 管理設定：六個控制點完整解析"
description: "Claude、ChatGPT 等 AI 工具連接 Jira 與 Confluence 時，管理員該看哪裡？完整整理 Atlassian MCP server 的六個控制點、十二個管理情境與十五分鐘盤點清單。"
category: blog
date: 2026-12-09
cover: ./cover.webp
tags: ["MCP", "AI", "Atlassian Guard", "Jira 管理員", "Claude"]
author: "Leo Chiang"
sourceUrl: "https://www.linkedin.com/pulse/%E5%AF%A6%E5%8B%99%E6%8C%87%E5%8D%97-%E6%9C%80%E5%AE%8C%E6%95%B4-atlassian-mcp-server-leo-chiang-zasec/"
---

<p style="margin: 0.25rem 0 0.6rem"><a class="btn btn--dl3d" href="https://titansoftjira.atlassian.net/servicedesk/customer/portal/235/group/237/create/464?summary=Atlassian%20MCP%20v2%20%E7%AE%A1%E7%90%86%E5%93%A1%E6%8C%87%E5%8D%97" target="_blank" rel="noopener" data-download-form="Atlassian MCP v2 管理員指南" data-track="索取 Atlassian MCP v2 管理員指南 PDF（MCP 管理設定文章）"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/></svg>免費索取 Atlassian MCP v2 管理員指南（PDF，16 頁，5 MB）</a></p>
<p style="margin: 0 0 0.5rem; font-size: 0.95rem"><strong>這份 16 頁的白皮書整理了：</strong></p>
<ul style="margin: 0 0 1rem; font-size: 0.95rem">
<li>三個關鍵時間點：2027 年 3 月 1 日起，v1 連線會自動改用 v2 的工具</li>
<li>v1 與 v2 的總覽對照表：端點、工具範圍、Context 占用、OAuth 授權</li>
<li>各產品新增的 MCP 工具數，以及 Jira Service Management、Bitbucket、Focus、Jira Align 的變化</li>
<li>組織層級的四個管理分頁：Domains、Access、Permissions、Authentication 各自控制什麼</li>
<li>Claude、Claude Code、Codex、VS Code、Cursor、Windsurf 的升級步驟與可直接複製的指令</li>
<li>常見問題的處理方式，以及管理員與工程師各一份檢查清單</li>
</ul>
<p style="margin: 0 0 2.25rem; font-size: 0.9rem; color: var(--muted)">填寫公司信箱後，下載連結會寄到您的信箱。Gmail、Yahoo 等免費信箱不會收到。</p>

團隊開始用 Claude、ChatGPT 這類 AI 工具連接 Jira 與 Confluence，但對站台管理員與組織管理員來說，手上的工作不只是確認連得上。哪些工具可以連、連進來能做什麼、哪些內容不能被讀走，Atlassian 把這些控管分散在管理後台的三個選單、六個畫面裡，而且彼此不會互相提醒。只設定其中一處，往往會留下未被察覺的缺口。

許多管理員甚至從來沒有打開過這些設定畫面。而 AI 工具連線預設就是開放的，使用者在 Claude 或 ChatGPT 裡按下連接、完成授權就能開始讀寫 Jira 與 Confluence，整個過程不需要管理員介入。等到資安或稽核單位問起「哪些 AI 可以碰公司的資料」，才發現不知道該去哪裡看。

本文完整整理 Atlassian MCP server（讓外部 AI 工具連接 Atlassian 的介面）的六個控制點，逐一查閱原廠文件，補上每個控制點的設定位置、授權需求與限制，再用 12 個管理情境說明什麼時候該開、什麼時候該關。如果你負責管理 Jira、Confluence 或整個 Atlassian 站台，可以用這篇文章對照自己的後台，逐項確認目前的設定是否符合組織的要求。

閱讀前的前提：

- 所有設定都屬於 organization 層級，需要 organization admin 角色，site admin 無法調整。
- Data security policy 與 External sites 需要 Atlassian Guard Standard，分類層級的控管需要 Guard Premium。
- 本文依 2026 年 12 月的管理後台畫面與官方文件整理，功能仍在持續更新。

<strong>目錄</strong>

1. [先看全貌：六個控制點是並列的關卡](#先看全貌六個控制點是並列的關卡)
2. [十二個管理情境：什麼時候該開，什麼時候該關](#十二個管理情境什麼時候該開什麼時候該關)
3. [六個控制點速查](#六個控制點速查)
4. [控制點之間的缺口](#控制點之間的缺口)
5. [第一次檢查：十五分鐘盤點清單](#第一次檢查十五分鐘盤點清單)
6. [結語](#結語)
7. [參考資料](#參考資料)

## 先看全貌：六個控制點是並列的關卡

![圖：六個控制點是並列的關卡，全部通過才放行；External sites 管的是相反方向。](./image-01.webp)

<em>圖：六個控制點是並列的關卡，全部通過才放行；External sites 管的是相反方向。</em>

六個控制點是並列關係，不是階層。它們像同一條通道上的幾道獨立關卡：每一道各自判斷，全部通過才放行，任何一道擋下就失敗。調整其中一道，不會改變其他關卡的設定。

有兩個例外需要記住：

- <strong>Authentication 決定哪些關卡適用。</strong> 以 API token 連線時不經過 Domains，data security policy 也不對它執行；以 enterprise managed authentication 連線時，存取由 IdP 控制，同樣不經過 Domains。
- <strong>External sites 管的是相反方向。</strong> 前五個管外部工具連進來，External sites 管受管帳號往外連，獨立運作。

Access 與 Permissions 頁面上的 Manage 按鈕，只是通往 External sites 與 Data security policy 的捷徑，不代表從屬關係。

六個控制點分別回答六個不同的問題，位置分散在 Connectors 與 Security 兩個選單：

1. <strong>Domains：哪些 AI 工具可以連進來。</strong> 位置在 Connectors → Atlassian MCP server → Domains。只對 OAuth 2.1 連線有效。
2. <strong>Access：一條連線可以涵蓋幾個站台。</strong> 位置在同一頁的 Access 分頁，2026 年 11 月新增。
3. <strong>Permissions：連進來之後可以做什麼。</strong> 位置在同一頁的 Permissions 分頁，分成 Read、Write、Search、Delete、Manage 五類。
4. <strong>Authentication：可以用什麼方式驗證。</strong> 位置在同一頁的 Authentication 分頁，控制 API token 與 enterprise managed authentication。
5. <strong>Data security policy：哪些內容不能被 MCP 讀走。</strong> 位置在 Security → Data protection → Data security policy → Atlassian MCP server，需要 Guard Standard。
6. <strong>External sites：受管帳號能不能連到別的 organization 的站台。</strong> 位置在 Security → Device security → External sites，需要 Guard Standard。

另外有一個不在 MCP 頁面、但會一起生效的設定：Security → Device security → IP allowlists，控制可以從哪些 IP 連線。

記憶方式：前四個決定「誰、用什麼方式、能做什麼」，第五個決定「哪些內容例外」，第六個決定「能不能往外連」。

## 十二個管理情境：什麼時候該開，什麼時候該關

以下情境取自企業導入 AI 工具時最常被資安、法遵與 IT 主管問到的問題。每個情境列出設定位置、該開或該關的項目，以及容易忽略的地方。

### 情境一：公司只核准 Claude 與 ChatGPT，其他 AI 工具一律不能連

![情境一：關閉原廠支援清單，只把核准的工具加回允許清單，並關閉 API token。](./image-02.webp)

<em>情境一：關閉原廠支援清單，只把核准的工具加回允許清單，並關閉 API token。</em>

原廠支援清單預設全部放行，內容超過四十個網域，除了 AI 助理，還包含 Notion、Slack、Canva、Zoom、Intercom 等工具內建的 AI。

- 位置：Connectors → Atlassian MCP server → Domains。
- 關閉：Allow Atlassian supported domains。原廠支援清單只能整份關閉，無法單獨封鎖其中一個。
- 加回：用 Add domain 新增 `https://claude.ai/**`、`https://claude.com/**` 與 `https://chatgpt.com/**`。
- 同時關閉：Authentication 分頁的 Allow API token authentication，否則被擋掉的工具可以改用 API token 連線。
- 注意：關閉整份清單後，`localhost` 也會一併失效，Claude Code、Gemini CLI 這類在本機執行的工具需要另外評估是否加回。

### 情境二：先讓 AI 只能查資料，不能修改或刪除

![情境二：保留 Read 與 Search，關閉 Write，Delete 與 Manage 維持關閉。](./image-03.webp)

<em>情境二：保留 Read 與 Search，關閉 Write，Delete 與 Manage 維持關閉。</em>

導入初期最常見的保守做法，適合還在評估風險的組織。

- 位置：Connectors → Atlassian MCP server → Permissions。
- 保持開啟：Read 與 Search。
- 關閉：Write。
- 保持關閉：Delete 與 Manage。這兩項在本文檢視的 organization 中預設為未允許。
- 進階：每一類可以點進去，針對個別 app 的 toolset 分開設定，例如允許寫入 Jira 但不允許寫入 Confluence。
- 注意：每一類權限互相獨立，封鎖 Write 不會連帶封鎖 Delete。變更立即生效，使用者不需要重新連線。

### 情境三：人資、財務、併購等機密 space 不能被 AI 讀取

![情境三：用 data security policy 的 override 排除機密 space。](./image-04.webp)

<em>情境三：用 data security policy 的 override 排除機密 space。</em>

MCP 依使用者本身的權限運作，有權限看到機密 space 的人，就能透過 AI 工具把內容帶到外部模型。

- 位置：Security → Data protection → Data security policy → Atlassian MCP server。
- 做法：Create draft，預設維持 Allowed，再新增 override 封鎖指定的 space 或 app，檢查後 Activate。
- 有 Guard Premium 時：改用分類層級 override，例如所有標記為 Confidential 的內容一律不經 MCP 讀取，不需要逐一維護 space 清單。
- 同時關閉：API token 驗證。官方文件註明 data security policy 只對 OAuth 連線執行，不涵蓋 API token。
- 注意：既有連線最長可能需要十分鐘才會停止存取。這個控制只管 Atlassian MCP server，不涵蓋自建的 MCP server 與直接呼叫 REST API 的工具。

### 情境四：同時有正式站與 sandbox，擔心 AI 寫錯站台

![情境四：關閉多站台連線，並請使用者重新連線。](./image-05.webp)

<em>情境四：關閉多站台連線，並請使用者重新連線。</em>

多站台連線開啟時，一條連線可以同時操作多個站台，AI 工具必須在每次呼叫時指定正確的站台。

- 位置：Connectors → Atlassian MCP server → Access。
- 關閉：Enable access to multiple sites and workspaces。關閉後每條連線只能選一個站台、一個 Bitbucket workspace、一個 Trello workspace。
- 保持開啟的情況：組織只有單一站台，或使用者確實需要在同一段對話中跨站台彙整資料。
- 注意：關閉後，既有連線仍保留原本的站台範圍，必須請使用者在 AI 工具中斷開再重新連線才會套用。

### 情境五：防止員工把公司帳號接到個人站台或不明的外部站台

![情境五：建立 External sites 政策並啟用，封鎖所有外部站台。](./image-06.webp)

<em>情境五：建立 External sites 政策並啟用，封鎖所有外部站台。</em>

這是資料外流的另一個方向：不是外部工具連進來，而是受管帳號連出去。

- 位置：Security → Device security → External sites。
- 做法：Create policy，選擇封鎖所有外部站台，確認後 Activate policy。
- 效果：受管帳號透過網頁、行動 app、API token 與 MCP 都只能存取自家 organization 的站台。
- 注意：這不是 MCP 專屬的設定，啟用後使用者用瀏覽器登入外部站台也會被擋。政策建立後是草稿，按下 Activate 才會生效，同一時間只能有一份政策啟用。

### 情境六：顧問、外包或合作夥伴需要用公司帳號進客戶站台

![情境六：改用允許清單，只放行需要進入的客戶站台。](./image-07.webp)

<em>情境六：改用允許清單，只放行需要進入的客戶站台。</em>

情境五的封鎖全部做法，對這類公司會直接中斷日常工作。

- 位置：Security → Device security → External sites。
- 做法：建立政策時選擇只允許指定站台，逐一輸入客戶站台網址。
- 啟用前：先盤點所有同仁需要進入的外部站台，用一個測試帳號確認網頁與 MCP 連線都正常。
- 注意：在封鎖全部的政策中加入一個網址，政策會變成只放行該網址；把允許清單清空，政策會回到封鎖全部。維護清單時不可刪到零筆。
- 退路：政策可以隨時 Deactivate 而不必刪除，刪除則無法復原。

### 情境七：CI/CD、排程或自動化 agent 需要無人值守連線

![情境七：開啟 API token 驗證時，搭配 service account、IP allowlist 與定期檢查。](./image-08.webp)

<em>情境七：開啟 API token 驗證時，搭配 service account、IP allowlist 與定期檢查。</em>

OAuth 2.1 需要使用者在瀏覽器完成授權，不適合 pipeline 與背景服務。

- 位置：Connectors → Atlassian MCP server → Authentication。
- 開啟：Allow API token authentication。
- 必須理解的代價：API token 連線不受 Domains 清單限制，data security policy 也不對它執行。開啟之後，任何使用者的 API token 都可以成為 MCP 憑證。
- 配套：使用專用的 service account 並只授予必要的專案權限、設定 IP allowlist、定期到 Insights → API token activity 檢查使用情況。
- 保持關閉的情況：組織沒有自動化需求，或情境一與情境三的限制是硬性要求。

### 情境八：已經有 Okta，希望用群組集中決定誰可以用 AI 連 Atlassian

![情境八：開啟 enterprise managed authentication，由 IdP 決定誰能連線。](./image-09.webp)

<em>情境八：開啟 enterprise managed authentication，由 IdP 決定誰能連線。</em>

預設模式下每位使用者自行授權，管理員只能管工具，不能管人。

- 位置：Connectors → Atlassian MCP server → Authentication。
- 開啟：Allow enterprise managed authentication，並填入信任的 identity provider URL。
- 效果：授權改由 IdP 代理，使用者不再看到 Atlassian 的 OAuth 同意畫面，可以用 IdP 的 app 指派、群組與條件式存取決定誰能連線。
- 注意：開啟後，存取由 IdP 控制，不再由 Domains 清單控制，情境一整理的允許清單對這條路徑不適用。
- 限制：這個功能目前只有兩種用法。公司有 Okta 時，用 Okta 當身分來源。公司沒有 Okta 時，可以改用 Claude 管理後台發行的 Managed Auth，不需要任何 IdP，但只適用於 Claude。Microsoft Entra ID（Azure AD）與 Google Workspace 目前都不能直接當身分來源，官方文件沒有提供設定方式；已有客戶向原廠提出支援 Entra ID 的需求，原廠尚未推出。

### 情境九：只允許從公司網路使用 AI 工具連線

![情境九：IP allowlist 要同時加入公司與 AI 工具的出口 IP。](./image-10.webp)

<em>情境九：IP allowlist 要同時加入公司與 AI 工具的出口 IP。</em>

- 位置：Security → Device security → IP allowlists。
- 做法：把公司的出口 IP 加入允許清單，MCP 的工具呼叫會一併受到限制。
- 注意：部分 AI 工具是從自己的伺服器對外連線，不是從使用者的電腦。使用者在公司網路內，工具呼叫仍可能因為來源 IP 不在清單而失敗，需要把該工具的出口 IP 範圍也加入。
- 現象：被擋下時，OAuth 同意畫面可能照常出現，但之後的工具呼叫會回傳權限錯誤。

### 情境十：需要知道誰透過 AI 做了什麼，並控制 Rovo credits 成本

![情境十：用 Audit log 追蹤活動，並封鎖會消耗 credits 的 toolset。](./image-11.webp)

<em>情境十：用 Audit log 追蹤活動，並封鎖會消耗 credits 的 toolset。</em>

- 稽核：Insights → Audit log 可以查到 MCP 相關的管理變更與活動，data security policy 的每個控制項也可以直接檢視相關的稽核紀錄。
- 成本：經過 Teamwork Graph 強化的搜尋與脈絡工具會消耗 Rovo credits，例如跨產品的統一搜尋。用量在 Usage 選單查看。
- 控制方式：在 Permissions 的 Search 類別中，針對會消耗 credits 的 toolset 個別封鎖，保留 Jira 與 Confluence 原生的搜尋。
- 注意：Permissions 每一類都有「新 toolset 自動允許」的設定。維持開啟時，原廠日後新增的工具會自動放行，不會經過管理員審核。需要嚴格控管的組織應該關閉，改為定期檢視頁面上方的 New toolsets available 通知。

### 情境十一：員工離職後，他的 AI 連線還能用嗎

![情境十一：停用帳號、撤銷 API token，並把共用的 service account token 作廢後重新產生。](./image-12.webp)

<em>情境十一：停用帳號、撤銷 API token，並把共用的 service account token 作廢後重新產生。</em>

OAuth 權杖與 API token 都綁定在個人的 Atlassian 帳號上，不是獨立的鑰匙。帳號被停用後，權杖就無法再存取；帳號仍然有站台存取權時，權杖就仍然有效。風險在離職流程，不在驗證方式本身。

- 位置：Directory → Managed accounts。
- 做法：停用離職者的受管帳號。以 identity provider 佈建使用者的組織，從 IdP 停用即可同步。
- 加強：到 Insights → API token activity 撤銷該帳號的 API token。帳號停用後 token 雖然無法使用，但不會自動從清單移除。
- 必做：離職者如果知道共用的 service account token，要把那組 token 作廢，重新產生一組新的。這類共用的 token 不屬於他個人，停用他的帳號並不會讓它失效，這才是「人走了，鑰匙還能用」的真正來源。
- 注意：非受管帳號（個人信箱、外部協作者）無法由組織停用，只能移除站台存取權或暫停使用者。
- 比較：OAuth 2.1 的權杖限定範圍且綁定個人帳號；API token 是長效的靜態密鑰，容易被複製與共用。就離職風險而言，官方預設採用 OAuth 2.1 是較安全的選擇，啟用 enterprise managed authentication 後，存取還會跟著 IdP 的帳號生命週期走。

### 情境十二：只開放特定部門或人員用 AI 連線

![情境十二：MCP 沒有依人員開放的開關，要從 AI 工具端、身分來源或 API token 政策間接控管。](./image-13.webp)

<em>情境十二：MCP 沒有依人員開放的開關，要從 AI 工具端、身分來源或 API token 政策間接控管。</em>

MCP 設定頁沒有「依使用者或群組開放」的開關。Domains、Permissions 與 Authentication 都是整個 organization 一起生效，官方設定文件也沒有提供個別使用者或群組的例外。要做到只讓部分人使用，目前要靠間接做法。

- 做法一，從 AI 工具端管：在 Claude、ChatGPT 等工具的企業管理後台，只對指定的群組開放 Atlassian 連接器。Atlassian 這一側維持允許該工具的網域。前提是該工具的管理後台支援依群組開放連接器。
- 做法二，從身分來源管：開啟 enterprise managed authentication，由 Okta 的 app 指派與群組，或 Claude 管理後台，決定誰能連線。設定方式與限制見情境八。
- 做法三，管 API token 這條路：有 Atlassian Guard 時，可以在 authentication policy 中限制哪些受管帳號可以建立或使用 API token。
- 底線：使用者本身沒有 Jira 或 Confluence 的產品存取權時，透過 MCP 也取不到任何內容。
- 注意：AI and Rovo → Access 管的是 Atlassian 自家的 Rovo 功能，不會限制外部 AI 工具透過 MCP 連線，兩者不要混為一談。
- 注意：採用做法二時，未被指派的使用者是否還能改走一般的 OAuth 連線，官方文件沒有明說，上線前請用測試帳號實測。

## 六個控制點速查

這一節供設定時對照畫面使用，每個控制點列出預設值、選項與限制。

### Domains

- 預設：Allow Atlassian supported domains 為開啟，原廠合作夥伴的工具自動放行。
- 選項：關閉整份支援清單；用 Add domain 新增信任的網域；刪除自行新增的網域。
- 格式：每筆要帶通訊協定，例如 `https://claude.ai/**`；`*` 比對子網域，`/**` 比對任意路徑；`http://` 只能用於 `localhost` 與 `127.0.0.1`。
- 限制：只對 OAuth 2.1 連線有效。支援清單無法逐一封鎖，只能整份開或關。

### Access

- Enable access to multiple sites and workspaces：開啟時一條連線可涵蓋多個站台、Bitbucket 與 Trello workspace；關閉時各限一個。
- 範圍：只包含同一個 organization 的站台與 workspace，可以跨 unit。
- 預設：多數 organization 為開啟；使用多個 unit 的 Enterprise organization 由原廠預設關閉。
- Manage external sites policy：只是入口，按下後會前往 Security 底下的 External sites 頁面。
- 適用：頁面說明註明這些設定不分驗證方式都適用。

### Permissions

- 五個類別：Read（檢視）、Write（建立與修改）、Search（搜尋）、Delete（移除）、Manage（管理 space 與設定，限有管理權限的使用者）。
- 每個類別底下是多個 toolset，對應不同的 Atlassian app，可以個別允許或封鎖。類別旁的數字，例如 17/17 allowed，表示目前允許的 toolset 數量。
- 優先順序：這裡的設定優先於 Connected apps 與個別 Marketplace app 的權限設定。
- 生效：立即生效，不需要重新連線。
- 使用者看到的訊息：被封鎖的動作會在 AI 工具中顯示管理員尚未授權該權限。
- 頁面下方的 Manage data security policy 是前往 Data security policy 的入口。

### Authentication

- 預設：使用者以 OAuth 2.1 連線，存取範圍等同使用者本身在 Atlassian 的權限。
- Allow API token authentication：允許工具以 API token 連線，適合非互動式或服務型工具。開啟後不受 Domains 清單限制。
- Allow enterprise managed authentication：由 identity provider 代理 MCP 授權，存取由 IdP 控制而非 Domains 清單。
- 關閉 API token 不會改變 Domains 或 IP allowlist 的設定，只是讓工具無法再用 token 驗證，使用者會被提示聯絡管理員。

### Data security policy： Atlassian MCP server

- 預設：Allowed，適用於 Jira 與 Confluence，無任何 override。
- 選項：把預設改為 Blocked，或維持 Allowed 並以 override 排除指定的 app、space 或分類層級。每種 override 類型可設定 1 筆。
- 流程：Create draft → 設定預設值與 override → 檢查 → Activate。草稿不會生效。
- 方案：Guard Standard；分類層級 override 需要 Guard Premium。
- 範圍：只阻擋透過 Atlassian MCP server 讀取受保護的內容，不改變使用者直接在 Jira 或 Confluence 中能做的事。
- 限制：只對 OAuth 連線生效；Jira Product Discovery 不支援資料分類。

### External sites

- 預設：沒有政策，受管帳號可以連到任何外部 organization 的站台。
- 選項：封鎖所有外部站台，或只允許指定站台。同一時間只能啟用一份政策。
- 第一層執行：啟用後立即對受管帳號生效，涵蓋網頁、行動 app、API token 與 MCP，不需要調整網路。
- 第二層執行：針對外部帳號與未登入的請求，需要在 proxy、防火牆或 SASE 對送往 Atlassian 的流量加上指定 header，前提是 TLS 解密。Atlassian 行動 app 使用 certificate pinning，啟用 TLS 解密後會無法使用。
- 方案：Guard Standard；Atlassian Government Cloud 不提供。
- 限制：Atlassian Home 的 app switcher 仍會列出被封鎖的站台；新認領為受管的帳號要撤銷既有 session 與 token，否則最長可能七天後才受限。

## 控制點之間的缺口

六個控制點各自獨立，設定其中一個不會連動其他。一次工具呼叫要成功，必須同時滿足以下條件：

1. 使用的驗證方式已在 organization 啟用。
2. 以 OAuth 2.1 連線時，工具的網域在 Domains 的允許範圍內。
3. 請求的來源 IP 在 IP allowlist 允許範圍內（有設定時）。
4. 以 OAuth 2.1 連線時，目標是使用者連線時選擇的站台或 workspace。
5. 該動作對應的權限類別與 toolset 在 Permissions 中為允許。
6. 使用者本身在 Jira 或 Confluence 有權限存取該內容。
7. 內容未被 data security policy 排除。

最容易被忽略的三個缺口：

- <strong>API token 繞過兩道防線。</strong> 開啟 API token 驗證後，Domains 清單與 data security policy 對這條路徑都不生效。只要這個開關開著，前面兩項設定就不能視為完整。
- <strong>部分變更不會立即套用到既有連線。</strong> 多站台開關需等使用者重新連線；data security policy 最長需十分鐘；Permissions 則立即生效。
- <strong>這些設定只管 Atlassian MCP server。</strong> 工具若透過自己的 OAuth app、Marketplace app 或自建的 MCP server 直接呼叫 REST API，不在上述控制範圍內，需在 Apps 的存取政策中另行管理。

## 第一次檢查：十五分鐘盤點清單

從沒看過這些設定的管理員，可以依下列順序走一遍，先記錄現況，再決定要不要調整。

1. <strong>Authentication。</strong> 確認 Allow API token authentication 是否開啟。這個開關會影響其他設定是否有效，所以先看。沒有自動化需求就關閉。
2. <strong>Domains。</strong> 確認支援清單是否開啟，並檢查 Your allowed domains 裡是否有來歷不明的自訂網域。組織有核准工具清單時，改用允許清單。
3. <strong>Permissions。</strong> 確認 Write 是否需要開放、Delete 與 Manage 是否維持關閉，以及新 toolset 是否自動允許。
4. <strong>Access。</strong> 有多個站台或 sandbox 時，評估是否關閉多站台連線。
5. <strong>Data security policy。</strong> 有 Guard 時，列出不可讓 AI 讀取的 space，並建立 override。
6. <strong>External sites。</strong> 有 Guard 時，決定受管帳號是否可連到外部站台；需要的話，先建立允許清單草稿。
7. <strong>Audit log。</strong> 調整完成後，到 Insights → Audit log 確認變更紀錄，並把檢查週期寫進內部流程。

三種常見的起始組合：

- <strong>開放型</strong>（新創、小型團隊）：維持預設，只確認 Delete 與 Manage 為關閉。
- <strong>管控型</strong>（一般企業）：允許清單只留核准的工具，Write 依 app 個別開放，機密 space 以 data security policy 排除。
- <strong>嚴格型</strong>（金融、高度法規產業）：在管控型之上，只開放 Read 與 Search，關閉多站台連線，啟用 External sites 政策與 IP allowlist，以分類層級控管內容，新 toolset 不自動允許。

## 結語

Atlassian MCP server 的治理不是一個開關，而是六個各自獨立的控制點。對管理員而言，主要價值有三項：

1. 可以明確回答「哪些 AI 工具可以碰公司資料、可以做到什麼程度」。
2. 可以讓機密內容留在 Atlassian 內，同時不必全面禁止團隊使用 AI。
3. 可以依組織的風險承受度分階段開放，先唯讀、再寫入、最後才是自動化。

提醒：

- Data security policy 與 External sites 需要 Atlassian Guard，屬於額外付費的方案。
- 這些功能持續調整中，實際畫面與預設值以各 organization 當下所見為準，變更前建議先在測試帳號驗證。
- 技術控制不能取代使用規範。AI 工具以使用者的身分執行動作，高影響的寫入仍需要使用者在確認前檢查。

你的組織目前屬於開放型、管控型還是嚴格型？哪一個情境是最先被資安或稽核單位問到的？

## 參考資料

- [Understand Atlassian MCP server](https://support.atlassian.com/security-and-access-policies/docs/understand-atlassian-mcp-server/)
- [Control Atlassian MCP server settings](https://support.atlassian.com/security-and-access-policies/docs/control-atlassian-mcp-server-settings/)
- [Configure Atlassian MCP server permissions](https://support.atlassian.com/security-and-access-policies/docs/configure-atlassian-mcp-server-permissions/)
- [Prevent Atlassian MCP server access](https://support.atlassian.com/security-and-access-policies/docs/prevent-atlassian-mcp-server-access/)
- [Manage access to external sites](https://support.atlassian.com/security-and-access-policies/docs/manage-access-to-external-sites/)
