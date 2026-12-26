---
title: "[原廠政策說明] Atlassian Data contribution：你的資料會被拿去改善 AI 嗎？影響與後台設定一次看懂"
seoTitle: "Atlassian Data contribution 是什麼？預設值、影響與後台關閉方式"
description: "Atlassian 自 2026 年 8 月 17 日起，會用客戶的 metadata 與 in-app data 改善所有客戶的 App 與 AI 體驗。本文以圖表整理 Data contribution 原廠政策：兩種資料的差別、各方案預設值、哪些 App 與組織不在範圍內、資料怎麼被保護，以及管理員到 Atlassian Administration 開關的步驟。"
category: blog
date: 2026-11-04
cover: ./cover.webp
tags: ["Rovo", "AI 治理", "資料隱私", "原廠消息"]
author: "鈦坦科技｜你的 Jira 神隊友"
sourceUrl: "https://www.atlassian.com/trust/ai/data-contribution/faqs"
---


<div class="xp-src"><strong>原廠政策說明</strong>本文依據 Atlassian 官方的 <a href="https://www.atlassian.com/trust/ai/data-contribution/faqs" target="_blank" rel="noopener" data-track="原廠原文：Data contribution FAQs（文首）">Data contribution FAQs</a> 與支援文件 <a href="https://support.atlassian.com/security-and-access-policies/docs/data-contribution-settings/" target="_blank" rel="noopener">Data contribution settings</a> 整理。Data contribution 是原廠的政策名稱，本文保留原文不翻譯。本頁為鈦坦科技的中文導讀，內容以原廠英文原文為準。</div>

<p class="xp-sub">從 2026 年 8 月 17 日起，Atlassian 會用客戶的資料來改善「所有客戶」的 App 與 AI 體驗。這件事對你有什麼影響？不想參與的話，要去哪裡關？</p>

Atlassian 更新了客戶條款（Atlassian Customer Agreement、AI Terms、Data Processing Addendum 與 Privacy Policy），同時在 Atlassian Administration 推出新的 **Data contribution** 設定，讓組織管理員決定要不要貢獻資料。這篇用圖表把原廠說明整理成四件事：**改了什麼、預設是什麼、哪些不受影響、要怎麼設定**。

<nav class="xp-chev" aria-label="本文章節">
<a class="xp-c1" href="#change"><small>01</small>改了什麼</a>
<a class="xp-c2" href="#defaults"><small>02</small>各方案預設值</a>
<a class="xp-c3" href="#settings"><small>03</small>後台怎麼設定</a>
<a class="xp-c4" href="#protect"><small>04</small>資料保護與注意事項</a>
</nav>

<div class="xp-head" id="change"><span class="xp-num">01</span><h2>改了什麼：從「只改善你的組織」到「改善所有客戶」</h2></div>

<div class="dc-ba">
<div class="dc-box dc-before"><span class="dc-k">以前</span><h4>只用來改善你自己的組織</h4><p>例如分析你站台內相似的內容，讓你的使用者搜尋時找到更相關的結果。</p></div>
<div class="dc-arrow" aria-hidden="true">→</div>
<div class="dc-box dc-after"><span class="dc-k">2026/8/17 起</span><h4>也用來改善所有客戶的 App 與 AI</h4><p>資料經過去識別化與彙總後，用來改善搜尋相關度、Rovo 的建議、工作流程範本等跨客戶的體驗。</p></div>
</div>

被拿來使用的資料分成兩種，**管理員能控制的程度不一樣**：

<div class="dc-two">
<div class="dc-box dc-meta"><span class="dc-k">Metadata</span><h4>內容的「特徵」與跨客戶共通模式</h4><p>不是內容本身，而是兩類衍生資料：</p>
<ul><li><b>Content attributes</b>：統計特徵、數值欄位等，例如 Jira 工作項目的 story points、Confluence 頁面的複雜度。</li>
<li><b>Common patterns</b>：從搜尋、Rovo Chat、自訂設定中擷取、在許多客戶間都常見的詞句與主題，例如「vacation policy」「recap team activity」；只屬於你組織的罕見內容會被略過。</li></ul></div>
<div class="dc-box dc-inapp"><span class="dc-k">In-app data</span><h4>使用者在 App 裡建立的內容</h4><p>這是真正的內容本身，例如：</p>
<ul><li>Confluence 頁面的標題與內文</li><li>Jira 工作項目的標題、描述與留言</li><li>自訂 emoji 名稱、自訂狀態名稱、自訂 workflow 名稱</li></ul></div>
</div>

兩種資料在用來改善所有客戶的體驗之前，**都會先去識別化並彙總**：移除姓名、email 等可直接識別個人的資訊，並加上防止重新識別的控管。

<div class="xp-head" id="defaults"><span class="xp-num">02</span><h2>你的方案預設值是什麼？能不能關？</h2></div>

預設值看的是**組織內「最高的有效方案」**，包含試用中的方案。例如 Jira Standard 加 Confluence Premium，整個組織就照 Premium 的規則走。

<div class="dc-matrix">
<div class="dc-plan dc-p1"><b>Free</b>
<div class="dc-row"><small>Metadata</small><span class="dc-on">On</span><em>不能關</em></div>
<div class="dc-row"><small>In-app data</small><span class="dc-on">On</span><em>可以改成 Off</em></div></div>
<div class="dc-plan dc-p2"><b>Standard</b>
<div class="dc-row"><small>Metadata</small><span class="dc-on">On</span><em>不能關</em></div>
<div class="dc-row"><small>In-app data</small><span class="dc-on">On</span><em>可以改成 Off</em></div></div>
<div class="dc-plan dc-p3"><b>Premium</b>
<div class="dc-row"><small>Metadata</small><span class="dc-on">On</span><em>不能關</em></div>
<div class="dc-row"><small>In-app data</small><span class="dc-off">Off</span><em>可以改成 On</em></div></div>
<div class="dc-plan dc-p4"><b>Enterprise</b>
<div class="dc-row"><small>Metadata</small><span class="dc-on">On</span><em>可以改成 Off</em></div>
<div class="dc-row"><small>In-app data</small><span class="dc-off">Off</span><em>可以改成 On</em></div></div>
</div>

<section class="xp-gap">
<div class="xp-cap">一句話看懂</div>
<h3>Free／Standard 預設會貢獻內容；只有 Enterprise 能關掉 metadata</h3>
<div class="xp-stats dc-plans3">
<div class="xp-stat xp-s3"><b>Free／Standard</b><span>In-app data 預設 <strong style="color:#fff">On</strong>。不想貢獻內容的話，管理員要自己去關。</span></div>
<div class="xp-stat xp-s2"><b>Premium</b><span>In-app data 預設 <strong style="color:#fff">Off</strong>，metadata 一律貢獻、無法關閉。</span></div>
<div class="xp-stat xp-s1"><b>Enterprise</b><span>唯一可以把 <strong style="color:#fff">metadata 也關掉</strong> 的方案。</span></div>
</div>
</section>

### 哪些 App 在範圍內？

<div class="dc-two">
<div class="dc-box dc-in"><span class="dc-k">目前適用</span><h4>由 Data contribution 設定控管</h4>
<div class="dc-chips"><span>Jira</span><span>Confluence</span><span>Jira Service Management</span><span>Rovo（含瀏覽器擴充功能）</span><span>Home</span><span>Teams</span><span>Projects</span><span>Assets</span><span>Goals</span><span>Analytics</span><span>Administration</span><span>部分 Teamwork Graph connectors</span></div>
<p style="margin-top:10px">Rovo 等平台 App 沒有個別開關，跟著組織層級的設定走。</p></div>
<div class="dc-box dc-out"><span class="dc-k">目前不使用</span><h4>沒有設定可用的，原廠就不會使用</h4>
<div class="dc-chips"><span>Loom</span><span>Trello</span><span>Bitbucket</span><span>Marketplace App</span><span>Data Center 產品</span><span>Data Center connectors</span></div>
<p style="margin-top:10px">之後這些 App 若推出設定，原廠會先通知，並給時間檢視。</p></div>
</div>

### 哪些組織完全不受影響？

以下組織**完全排除**在 Data contribution 之外。後台會顯示為 Off，而且無法開啟，不需要做任何事：

<div class="dc-chips" style="margin-bottom:1.6rem">
<span style="--k:#ae2e24">使用 CMK／BYOK（客戶自管金鑰）</span><span style="--k:#ae2e24">Atlassian Government Cloud</span><span style="--k:#ae2e24">Atlassian Isolated Cloud</span><span style="--k:#ae2e24">已設定 HIPAA 合規</span><span style="--k:#ae2e24">政府機關的組織</span>
</div>

教育機構（包含公立學校）**不在排除名單內**，一樣依最高有效方案決定預設值。

<div class="xp-head" id="settings"><span class="xp-num">03</span><h2>後台怎麼設定：Atlassian Administration</h2></div>

只有**組織管理員**（Organization admin）能檢視和調整。設定位置：

<div class="dc-path"><span>admin.atlassian.com</span><i>›</i><span>Security</span><i>›</i><span>Data contribution</span></div>

![Atlassian Administration 的 Data contribution 設定頁，標出左側選單、in-app data 的 On/Off 選項與 Include in-app data 區塊](./admin-data-contribution.webp)

<p class="dc-cap">Atlassian Administration 的 Data contribution 設定頁（此組織的 in-app data 設定為 Off）。組織名稱與大頭照已遮蔽。</p>

### 照著畫面上的 1、2、3 設定

<ol class="dc-steps">
<li>到 <a href="https://admin.atlassian.com/" target="_blank" rel="noopener">Atlassian Administration</a>，有多個組織的話先在左上角選擇要設定的組織。在左側選單的 <b>Security</b> 底下點 <b>Data contribution</b>（目前標示為 New）。</li>
<li>在 <b>Contribute in-app data to improve Atlassian apps for everyone</b> 選擇 <b>On</b> 或 <b>Off</b>，決定整個組織要不要貢獻 in-app data。非 Enterprise 方案的頁面會寫著「Metadata is always contributed」，代表 metadata 無法關閉；Enterprise 方案在同一頁還能調整 metadata。</li>
<li>需要更細的控制時，在下方的表格點 <b>Select data to include</b>（設定為 Off 時）或對應的排除按鈕（設定為 On 時），挑選個別的 Space、App 或 connector。</li>
</ol>

### 只排除（或只納入）特定 Space、App 或 connector

如果不想全部關掉，可以更細地控制：

<div class="dc-two">
<div class="dc-box dc-out"><span class="dc-k">設定為 On 時</span><h4>Exclude in-app data</h4><p>在 <b>Exclude in-app data</b> 區塊把資料加進表格，從 <b>Spaces</b>、<b>Atlassian apps</b>、<b>Teamwork Graph connectors</b> 分頁勾選不想貢獻的項目，再按 <b>Exclude data</b>。例如把人資、法務的 Confluence space 排除。</p></div>
<div class="dc-box dc-in"><span class="dc-k">設定為 Off 時</span><h4>Include in-app data</h4><p>在 <b>Include in-app data</b> 區塊把資料加進表格，從同樣三個分頁勾選願意貢獻的項目，再按 <b>Include data</b>。之後可以從表格的 <b>More actions（…）</b> 隨時修改。</p></div>
</div>

設定可以隨時再改。改了之後，原廠會從那時起依新設定使用資料。

想知道自己的最高有效方案，可以到 **Atlassian Administration › Apps › Atlassian apps** 查看。

<div class="xp-head" id="protect"><span class="xp-num">04</span><h2>資料怎麼被保護，以及幾個常被問到的情境</h2></div>

<ul class="xp-pts xp-k2">
<li><b>不會拿去訓練第三方的生成式 AI 模型</b>原廠不會把 metadata 或 in-app data 交給第三方 LLM 供應商訓練模型。OpenAI、Anthropic、Google 等合作夥伴都簽有零資料保留（ZDR）協議。原廠可能用 metadata 微調在 Atlassian 自家基礎設施內運作的開源模型，同樣受 Data contribution 設定控管。</li>
<li><b>去識別化、彙總、限制存取</b>所有貢獻的資料都先去識別化與彙總；只屬於單一組織的低頻內容會被略過；原廠團隊只能在去識別化與彙總後存取你選擇貢獻的 in-app data，並有監控機制。</li>
<li><b>加密、資料落地與 GDPR 都照舊</b>傳輸中與靜態資料都加密；資料落地（data residency）設定對貢獻的 in-app data 仍然有效；GDPR 的支援方式不變。原廠也不會販售這些資料。</li>
</ul>

改成不貢獻（或刪除 App、站台）之後，原廠會從改善用的資料集中移除資料，並**重新訓練**先前用過這些資料的模型：

<div class="dc-num">
<div style="--k:#e06c00;--bg:#fff5e6"><b>30 天</b><span>內移除對應的 in-app data</span></div>
<div style="--k:#964ac0;--bg:#f8eefe"><b>90 天</b><span>內移除對應的 metadata</span></div>
<div style="--k:#1868db;--bg:#e9f2fe"><b>30 天</b><span>方案變動或新增 App 後，原廠開始依新設定使用資料前給你的檢視期</span></div>
</div>

<ul class="xp-pts xp-k4">
<li><b>試用中、Cloud Migration Trial 也算</b>試用中的方案也會被當成最高有效方案。試用結束、方案改變時，有 30 天可以檢視設定。Data Center 產品本身不受影響。</li>
<li><b>升級或降級方案</b>原廠會盡量保留你原本的選擇；降級時不會自動改回新方案的預設值。唯一例外：從 Enterprise 降到沒有 metadata 開關的方案時，metadata 會變成 On，原廠會通知並給 30 天檢視。</li>
<li><b>有多個組織要分別設定</b>每個 Atlassian 組織各自依自己的最高有效方案決定，要逐一到後台檢查。</li>
<li><b>關掉 AI ≠ 關掉 Data contribution</b>「啟用或停用 AI」決定哪些 App 出現 AI 功能；「Data contribution」決定要不要把資料貢獻給原廠改善產品。兩者互相獨立，要分別設定。</li>
<li><b>Rovo Chat 與 Rovo Search 也包含在內</b>設定開啟時，Rovo Chat 對話、搜尋查詢與結果都可能被用來改善所有客戶的體驗。</li>
<li><b>看不到設定頁？</b>目前只有組織內至少有一個 Jira、Confluence 或 JSM 方案的客戶，才會看到 Data contribution 設定。</li>
</ul>

<section class="xp-end">
<div><h2>管理員行動清單</h2>
<ul class="dc-check">
<li>到 <b>Apps › Atlassian apps</b> 確認每個組織的最高有效方案，對照上面的預設值。</li>
<li>到 <b>Security › Data contribution</b> 確認目前設定，特別是 <b>Free／Standard</b> 方案：in-app data 預設會貢獻。</li>
<li>和法務、資安確認公司政策：要整個關閉，還是只排除人資、法務、客戶資料等敏感的 space。</li>
<li>有多個組織、或正在試用 Premium／Enterprise 的，記得逐一檢查。</li>
<li>把決定記錄下來，並放進內部的 AI 治理規範。</li>
</ul></div>
<svg viewBox="0 0 220 200" aria-hidden="true"><circle cx="110" cy="100" r="84" fill="#e9f2fe"/><rect x="66" y="52" width="88" height="104" rx="10" fill="#fff" stroke="#101214" stroke-width="6"/><path d="M84 84 l8 8 l16 -16 M84 114 l8 8 l16 -16" stroke="#82b536" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M118 88 h22 M118 118 h22" stroke="#101214" stroke-width="6" stroke-linecap="round"/><circle cx="166" cy="56" r="20" fill="#bf63f3"/></svg>
</section>

**延伸閱讀**：導入 Rovo 前的完整治理工作，可以參考〈[導入 AI 之前：Atlassian 管理員的安全檢查清單](/blog/atlassian-admin-ai-security-checklist/)〉；使用者被 Rovo 拒答時，可以參考〈[看懂 Atlassian 可接受使用政策與改問方法](/blog/rovo-acceptable-use-policy/)〉。

<div class="xp-src"><strong>原文出處</strong>Atlassian Trust Center〈Data contribution FAQs〉與 Atlassian Support〈Data contribution settings〉〈Include or exclude in-app data〉。條款於 2026 年 8 月 17 日生效。本頁為鈦坦科技的中文導讀，僅供理解參考，不構成法律意見；如有出入以原廠英文原文為準。實際設定以各組織在 Atlassian Administration 看到的畫面為準。<br><a href="https://www.atlassian.com/trust/ai/data-contribution/faqs" target="_blank" rel="noopener" data-track="原廠原文：Data contribution FAQs（文末）">閱讀 Atlassian 原文 ↗</a></div>
