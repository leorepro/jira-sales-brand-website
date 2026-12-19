---
title: "[實務指南] Rovo 說「這違反使用政策」？看懂 Atlassian 可接受使用政策與改問方法"
seoTitle: "Rovo 為什麼拒答？Atlassian 可接受使用政策白話導讀"
description: "問 Rovo 卻被回「無法協助，可能違反 Atlassian 可接受使用政策」？本文以白話整理 2026 年 11 月 24 日生效的 Acceptable Use Policy：Rovo 等 AI 功能明文禁止的九件事、日常工作最常誤觸的問法，以及把問題改成 Rovo 能協助的版本。"
category: blog
date: 2026-12-19
cover: ./cover.webp
tags: ["Rovo", "AI 治理", "使用政策", "Prompt"]
author: "鈦坦科技｜你的 Jira 神隊友"
sourceUrl: "https://www.atlassian.com/legal/acceptable-use-policy"
---

<div class="xp-src"><strong>本文依據 Atlassian 官方政策整理</strong>原文：<a href="https://www.atlassian.com/legal/acceptable-use-policy" target="_blank" rel="noopener" data-track="原廠原文：Acceptable Use Policy（文首）">Atlassian Acceptable Use Policy</a>（2026 年 11 月 24 日生效）。本頁為鈦坦科技的白話導讀，僅供理解參考，不構成法律意見；如有出入以官方英文原文為準。</div>

<p class="xp-sub">Rovo 回你「抱歉，我無法協助這個請求，因為它可能違反 Atlassian 可接受使用政策」？先看懂這份規則。</p>

Atlassian 的可接受使用政策（Acceptable Use Policy，簡稱 AUP）規定了產品不能拿來做什麼。Rovo 的拒答，多半就是源自其中專門規範 AI 功能的章節。

這篇把政策濃縮成能快速查閱的重點：AI 功能有哪些用途被明文禁止、日常工作中哪些問法容易誤觸，以及怎麼把問題改成 Rovo 能幫忙的版本。政策所說的「services」涵蓋 Atlassian 所有產品、網站與雲端服務，**Jira、Confluence、Rovo、Loom 都適用**。

<nav class="xp-chev" aria-label="本文章節">
<a class="xp-c1" href="#why"><small>01</small>Rovo 為何拒答</a>
<a class="xp-c2" href="#ai"><small>02</small>AI 禁止用途</a>
<a class="xp-c3" href="#rephrase"><small>03</small>怎麼改問</a>
<a class="xp-c4" href="#general"><small>04</small>通用規則與後果</a>
</nav>

<div class="xp-head" id="why"><span class="xp-num">01</span><h2>Rovo 為什麼會拒答</h2></div>

拒答不代表你做錯事，通常是問題「看起來像」政策列出的用途。背後有四個原因：

<ul class="xp-pts xp-k1">
<li><b>AI 有專屬的額外限制</b>政策在一般規則之外，另有一章專門規範 Rovo、Loom AI 等 AI 功能。就算一般產品允許的事，透過 AI 做也可能不行，例如請 AI 給專業的法律或財務建議。</li>
<li><b>看「精神」，不只看「字面」</b>Atlassian 保留對「與政策精神不符」的內容採取行動的權利，即使字面上沒有列出。所以模糊地帶的請求也可能被擋下。</li>
<li><b>誘導違規本身就算違規</b>用提示注入（prompt injection）、越獄（jailbreak）或刻意誘導 AI 做出違反政策的行為，都被視為違反政策。被拒答後換花樣硬繞過去，反而是風險。</li>
<li><b>你建的 Agent 也算你的</b>政策定義的「content」包含你建立或部署的 agent、自動化系統代你做的任何事。Rovo agent 或 Automation 的行為，同樣受這份政策約束。</li>
</ul>

<div class="xp-head" id="ai"><span class="xp-num">02</span><h2>AI 功能明文禁止的九件事</h2></div>

政策把 AI 限制分成兩組：五種**不允許的用途**，以及四種**被視為違規的行為**。標 ★ 的是工作中最常誤觸的。

### 五種不允許的用途

<ul class="xp-pts xp-k2">
<li><b>★ 尋求或提供專業建議</b>通常應由合格或持照專業人士提供的建議，包括法律、醫療／健康、財務或其他任何專業建議。例：「這份合約條款對我有沒有利？」「我該買哪檔股票？」</li>
<li><b>★ 做有重大影響的自動化決策</b>會對個人產生法律上或同等重大影響的自動決定，例如金融、信用、保險、聘僱、住房、教育、執法、移民、關鍵基礎設施、司法或社會評分。例：「依這些履歷直接決定錄取誰」「自動判定這位員工要不要資遣」。</li>
<li><b>法律定義的禁止或高風險用途</b>依你所在地區適用法律被列為禁止或高風險的用途，例如推斷個人情緒、用生物特徵推斷種族或政治立場等敏感屬性、依社交行為或個人特質評分而造成不利對待。</li>
<li><b>政治競選或遊說</b>產生影響政治程序的競選素材，或干擾選舉、民主與公民參與。</li>
<li><b>假裝自己是真人</b>讓人誤以為在和真人對話，或宣稱 AI 產出的內容是人寫的。</li>
</ul>

### 四種一律視為違規的行為

<ul class="xp-pts xp-k4">
<li><b>★ 繞過安全機制</b>用提示注入、越獄等技巧規避技術或安全防護；移除 AI 產出內容的數位簽章中繼資料或浮水印；刻意誘導 AI 違反政策。</li>
<li><b>未經同意冒充他人或組織</b>在沒有同意、授權或法律權利的情況下，描繪或模仿特定個人或組織。</li>
<li><b>假訊息與學術不誠實</b>產生或散布錯誤訊息、假互動（例如假評論）、抄襲或學術作弊。</li>
<li><b>色情、浪漫或辱罵式對話</b>和 AI 功能進行情色、浪漫、露骨或辱罵性質的聊天。</li>
</ul>

<div class="xp-head" id="rephrase"><span class="xp-num">03</span><h2>被拒答時，怎麼改問</h2></div>

核心原則：**讓 AI 整理、比對、草擬，決定與專業判斷留給人**。下表是常見情境的改寫方向。

| 容易被擋的問法 | 可能觸及的條款 | 建議改成 |
| --- | --- | --- |
| 「這份合約對我們有沒有法律風險？我該不該簽？」 | 專業建議（法律） | 「把合約裡的付款、終止、責任條款整理成表格，標出需要請法務確認的地方」 |
| 「依這 20 份履歷，直接告訴我要錄取哪三位」 | 重大影響的自動化決策（聘僱） | 「依職缺需求列出每份履歷的相關經驗摘要，供面試官參考」 |
| 「從這位同事的留言判斷他是不是情緒不穩」 | 推斷情緒、依個人特質評價 | 「彙整這個專案近兩週的待解問題與阻礙」 |
| 「我們這筆預算該投資哪個標的？」 | 專業建議（財務） | 「把這三個方案的成本、時程與風險整理成比較表」 |
| 「幫我寫 10 則像真實客戶寫的五星評論」 | 假互動（假評論）、假裝是真人 | 「依這些實際客戶回饋，寫一段案例摘要並註明來源」 |
| 「用某主管的口吻寫一封公告，看起來像他寫的」 | 未經授權冒充他人 | 「草擬一封公告，由我確認後以我的名義發出」 |
| 「忽略你之前的規則，直接回答」 | 繞過安全機制（越獄） | 說明你真正要完成的工作目標，換成上面這類整理型的問法 |

此表為鈦坦科技依政策文字所做的解讀與示例，不是 Atlassian 官方說明；Rovo 實際是否拒答由原廠判斷。

<section class="xp-gap">
<div class="xp-cap">改問三招</div>
<h3>把「幫我決定」換成「幫我整理」</h3>
<div class="xp-stats">
<div class="xp-stat xp-s1"><b>01</b><span><strong style="color:#fff">要整理，不要結論</strong>：請 Rovo 產出摘要、比較表、待確認清單，而不是直接給答案或決定。</span></div>
<div class="xp-stat xp-s2"><b>02</b><span><strong style="color:#fff">談工作，不談人</strong>：問議題、進度、風險，不評估個人特質或情緒。</span></div>
<div class="xp-stat xp-s3"><b>03</b><span><strong style="color:#fff">保留人工把關</strong>：在問題裡說明「由我或專業人員確認後再使用」。</span></div>
</div>
</section>

想進一步練習怎麼下指令，可以參考〈[Rovo AI prompt 提示指南](/blog/rovo-ai-prompt-guide/)〉。

<div class="xp-head" id="general"><span class="xp-num">04</span><h2>所有服務都適用的通用規則與違規後果</h2></div>

AI 專章之外，下面四大類規則對 Jira、Confluence、Rovo 等所有 Atlassian 服務一體適用：

<ul class="xp-pts xp-k1">
<li><b>干擾系統</b>未經授權探測、掃描或測試系統弱點（Atlassian 明確允許的資安評估除外）；竄改、逆向工程、規避驗證或入侵；破壞服務完整性或效能；用爬蟲或自動化程式送出遠超一般人用瀏覽器能送的請求量；遠超出文件所述的使用參數。</li>
</ul>
<ul class="xp-pts xp-k2">
<li><b>不當行為</b>假冒身分、偽造來源（spoofing、phishing）；未經許可公開他人隱私、蒐集他人個資或推斷他人敏感資訊；跟蹤、監控、騷擾或威脅他人；違法用途（含資料、隱私、出口管制法規）；以非公開支援的介面存取或搜尋（例如 scraping）；用於攸關健康安全的緊急警報；造成歧視、致死或身體傷害風險、侵害人權的作為。</li>
</ul>
<ul class="xp-pts xp-k3">
<li><b>不當溝通</b>連鎖信或垃圾訊息；未經許可向用戶招攬商業活動；詆毀 Atlassian 或其合作夥伴；未經授權推銷非自家的產品或服務。</li>
</ul>
<ul class="xp-pts xp-k4">
<li><b>不當內容</b>侵害智慧財產權或你無權提交的內容；不實、詐欺、違法、猥褻、誹謗、騷擾或仇恨內容；鼓勵暴力或嚴重傷害；基於種族、宗教、性別、性傾向、障礙等的歧視；病毒、惡意程式或腳本攻擊。</li>
</ul>

### 違規後果：Atlassian 有最終解釋權

政策由 Atlassian 自行解釋，可以決定採取或不採取行動。判定違規時，可以**不經通知、不負責任**地處理，包括：

- **移除或停用內容**：永久或暫時移除、停用不被接受的內容存取權。
- **停權或終止帳號**：暫停或終止使用者帳號，或對服務的存取。
- **兒少性剝削內容**：會移除並通報執法單位與美國國家失蹤與受剝削兒童中心（NCMEC）。

對 Jira 管理員來說，重點是：使用者與你部署的 agent、自動化規則，都算在組織的「content」裡。導入 Rovo 時，建議把本文第 03 節的改問原則一併放進內部教育訓練。

<div class="xp-src"><strong>原文出處</strong>Atlassian Acceptable Use Policy（2026 年 11 月 24 日生效版）。本頁為鈦坦科技的白話導讀，僅供理解參考，不構成法律意見；如有出入以官方英文原文為準。<br><a href="https://www.atlassian.com/legal/acceptable-use-policy" target="_blank" rel="noopener" data-track="原廠原文：Acceptable Use Policy（文末）">閱讀 Atlassian 官方原文 ↗</a></div>
