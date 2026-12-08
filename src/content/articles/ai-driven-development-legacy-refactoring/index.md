---
title: "[活動報導]-AI 驅動軟體開發與系統重構：fable x Titansoft 分享企業加速轉型的實戰方法"
description: "新加坡商鈦坦科技策略經理 Leo (同時擔任 Atlassian Solution Expert )，受邀於聯聖集團、群策行銷和寓意科技 fable 共同舉辦的「未來企業-數位智行未來論壇」中，與 fable 執行長 Paul 以對談…"
category: blog
date: 2025-12-16
cover: ./image-01.webp
tags: ["活動報導", "Vibe Coding", "老舊系統重構", "Rovo"]
author: "鈦坦科技｜你的 Jira 神隊友"
sourceUrl: "https://medium.com/titansoft-atlassian-consultant/%E6%B4%BB%E5%8B%95%E5%A0%B1%E5%B0%8E-ai-%E9%A9%85%E5%8B%95%E8%BB%9F%E9%AB%94%E9%96%8B%E7%99%BC%E8%88%87%E7%B3%BB%E7%B5%B1%E9%87%8D%E6%A7%8B-fable-x-titansoft-%E5%88%86%E4%BA%AB%E4%BC%81%E6%A5%AD%E5%8A%A0%E9%80%9F%E8%BD%89%E5%9E%8B%E7%9A%84%E5%AF%A6%E6%88%B0%E6%96%B9%E6%B3%95-1f6d7da63870"
---

![fable 執行長 Paul (左) 與 鈦坦科技策略經理 Leo (右) 連袂演繹 AI 驅動軟體開發與系統重構](./image-01.webp)
<em>fable 執行長 Paul (左) 與 鈦坦科技策略經理 Leo (右) 連袂演繹 AI 驅動軟體開發與系統重構</em>

新加坡商鈦坦科技策略經理 Leo (同時擔任 Atlassian Solution Expert )，受邀於聯聖集團、群策行銷和寓意科技 fable 共同舉辦的「未來企業-數位智行未來論壇」中，與 fable 執行長 Paul 以對談的方式，向百人以上的各行業主管，演繹「 AI 驅動軟體開發與系統重構」為題的工作坊，現場展示了如何運用人工智慧技術協助企業快速開發軟體系統並解決老舊系統重構問題。

<div class="toc"><p class="toc__title">目錄</p><ol><li>老舊系統重構成企業關鍵挑戰</li><li>實戰案例展現 AI 開發效率</li><li>Prompt 工程確保開發品質</li><li>設計師變身開發者的實證分享</li><li>敏捷開發與 AI 融合</li><li>企業導入建議與未來展望</li></ol></div>

#### 老舊系統重構成企業關鍵挑戰

在工作坊開場，Paul 回顧了去年鈦坦科技的總經理 Tomas 分享的錄音會議記錄技術，而今年要深入探討系統重構議題。他指出，許多公司面臨資訊系統老舊的困擾，這些往往是前人留下的「祖產系統」，雖然持續運作但缺乏維護人力。  
Leo 針對這個普遍問題提出解決方案，他將 AI 應用分為三個步驟：

1. 需求引進：將模糊的口頭需求或想像轉化為具體文字內容。以 AI 進行會議記錄可降低溝通資訊落差。
1. AI 輔助寫程式：並非僅以自然語言生成程式碼，而需遵循嚴謹的軟體工程流程。AI 能加速開發，但需求分析與架構設計等基礎工作仍為關鍵。
1. <strong>後續維護</strong>：AI 可掃描老舊系統程式碼，產出流程圖與補充文件，協助開發者理解並維護難以修改的系統。

他強調，AI 工具可以掃描舊有程式碼庫 (Codebase)，協助繪製流程圖，讓企業清楚了解系統架構，找到優化切入點。

#### 實戰案例展現 AI 開發效率

會中最引人注目的是一個物流系統開發案例。

Paul 分享了一個緊急專案經驗：「客戶十月底找我們，說要在十月底的記者會上與兩家大外商合作發表新系統。」面對僅有兩週的開發時間，團隊運用 AI 工具成功完成了包含多種表單處理、QR Code 生成及物流追蹤的完整系統。

![實戰案例展現 AI 開發效率 示意圖](./image-02.webp)

Leo 進一步說明 AI 輔助開發的具體流程，現場以實錄影片說明從需求分析到程式碼生成的完整過程。他強調，透過 AI 工具可以自動產生測試用例、技術文件，甚至能發現人類遺漏的需求項目，實現「人機協作」的開發模式。

Leo 也透過實錄影片展示人機協作開發流程，實現快速原型成果 (將原數週的開發時間縮短，快速產出可視化成果)。

![Leo 透過實錄影片展示人機協作開發流程，實現快速原型成果](./image-03.webp)
<em>Leo 透過實錄影片展示人機協作開發流程，實現快速原型成果</em>

1. <strong>需求管理</strong>：將需求記錄於 Jira、Confluence 等專案管理工具。
1. AI 介入：AI 讀取需求，甚至能解析包含期望介面 (Layout) 的圖片以理解需求。
1. <strong>自動化任務</strong>：AI 自動撰寫驗收條件、測試案例與說明文件，緩解工程師撰寫文件的負擔。
1. <strong>協同校正</strong>：AI 比對原始需求與開發成果，發現人類可能遺漏之處，達成人機互補。

#### Prompt 工程確保開發品質

針對 AI 開發中常見的不穩定性問題，Leo 詳細介紹了「Prompt 工程」的重要性。他解釋，如果直接用自然語言與 AI 溝通，結果變化會很大，因此需要收斂差異並提升一致性，可建立包含特定規則的「Markdown 文件」來建立「憲法」(Constitution)，包含顏色規範、版面配置要求、驗收條件及技術標準等詳細規則，以確保 AI 產出的一致性和品質。

![Leo 詳細介紹了 Prompt 工程需把自然語言轉換成 Markdown 文件來建立「憲法」(Constitution)](./image-04.webp)
<em>Leo 詳細介紹了 Prompt 工程需把自然語言轉換成 Markdown 文件來建立「憲法」(Constitution)</em>

另一方面，與 AI 協作亦有適合和不適合的情境。

<strong>適合的系統</strong>：

1. <strong>概念驗證</strong>（PoC）<strong>專案</strong>：PoC (全名為 Proof of Concept)，新想法尚未確定市場反應或可行性時，可用 AI 快速生成原型供利害關係人溝通或市場測試。
1. <strong>無人維護的老舊系統</strong>：AI 可進行靜態掃描、分析邏輯、補充測試案例，協助重構或優化。

<strong>不適合的系統</strong>：

1. <strong>尚未找到市場定位的產品</strong>：即使開發順利，定位不明仍是核心問題。
1. <strong>結構龐大且複雜的系統</strong>：需人工細緻拆解，直接以 AI 處理反而困難。

#### 設計師變身開發者的實證分享

工作坊特別邀請了 Inkslap 平台的創辦人 Jason 分享實戰經驗。這位設計出身的創業者透過 AI 工具，獨力開發出複雜的 3D 包裝設計系統。他生動地比喻「Pair Programming 就像你會開車，但有導航在旁邊說左轉、右轉。」  
Jason 展示的系統能將平面設計自動轉換為 3D 立體圖，產生精確刀模檔案，這個原報價 600 多萬時程需半年的專案，透過 AI 輔助在極短時間內完成。他的成功案例證明了非技術背景人員也能透過 AI 工具實現複雜的軟體開發。

![Inkslap 平台的創辦人 Jason 分享實戰經驗](./image-05.webp)
<em>Inkslap 平台的創辦人 Jason 分享實戰經驗</em>

#### 敏捷開發與 AI 融合

Leo 特別強調 AI 工具與敏捷開發文化的結合。他引用敏捷宣言的精神，指出 AI 加速了迭代速度，但傳統軟體工程的核心原則 —如測試驅動開發 (Test-driven development，簡稱 TDD) 和驗收條件 ([Acceptance Criteria](https://www.google.com/search?q=Acceptance+Criteria&oq=%E9%A9%97%E6%94%B6%E6%A2%9D%E4%BB%B6+%E8%8B%B1%E6%96%87&gs_lcrp=EgZjaHJvbWUyBggAEEUYOTIHCAEQABjvBTIHCAIQABjvBTIKCAMQABiiBBiJBTIKCAQQABiABBiiBNIBCDMwNjRqMGoxqAIIsAIB&sourceid=chrome&ie=UTF-8&mstk=AUtExfBAdW4rhXlxvZHAgLE-1OwxtXVE9SWnFyhOLdesWNa7SLAEG2DHhYLyeHrQ9RdulJDT7lhDvcyKdJQl31SHWqMx9mfZ_nhCY1Obd9V7eDd2xdyNi5ibMLD-hPvU5UxtqHMc9gC3LMUwCjfb4GVZpv47hDHhyl6qQrvyBk8znqqIx5E&csui=3&ved=2ahUKEwjF7P2zt7-RAxVO8DQHHS_ML5oQgK4QegQIARAC) 簡稱 AC) 制定 —反而變得更加重要。

他分享了一個有趣的經驗：「在會議進行中，我請 AI 即時製作會議記錄所要的產品原型，當場就能讓與會者看到初步成果並給予回饋。」這種即時迭代的模式大幅提升了開發效率和溝通品質。

![Leo 播放使用 Atlassian Rovo AI 即時製作會議記錄所要的產品原型過程實錄影片](./image-06.webp)
<em>Leo 播放使用 Atlassian Rovo AI 即時製作會議記錄所要的產品原型過程實錄影片</em>

#### 企業導入建議與未來展望

針對企業如何踏入 AI 輔助開發領域，Leo 提出四點建議：

1. 立即盤點企業現有系統：企業應主動盤整現有資訊系統，找出潛在需重構或優化的部分 (如需優化的老舊「祖產」)，這是邁向 AI 輔助開發的第一步。
1. 培養內部 IT 種子人員：即使 IT 人力有限，也應辨識並培養能推動 AI 與系統重構的關鍵人員，為長遠自主維運做準備。
1. 勇於嘗試 AI Pair Programming：不論是 PoC、老舊系統重構或新產品開發，都可利用 AI 工具快速產出原型，縮短開發週期，提升溝通效率。
1. 主動尋求專業協助：透過專業輔導逐步建立自主維運能力，如有需求，歡迎聯繫講者團隊或參與 Pair Programming，讓專業顧問協助企業快速落地AI開發實踐。

Paul 總結時表示，儘管許多企業在導入新技術時面臨人力和資源限制，但透過 AI 工具的協助，即使是傳統產業也能快速實現數位轉型。他特別提到保險業 20 年老系統的成功重構案例，證明了 AI 技術的實用性。  
本次工作坊展現了 AI 技術在軟體開發領域的巨大潛力，為與會企業提供了具體可行的數位轉型路徑，預期將加速台灣企業的科技升級步伐。

---

[\[活動報導\]-AI 驅動軟體開發與系統重構：fable x Titansoft 分享企業加速轉型的實戰方法](https://medium.com/titansoft-atlassian-consultant/%E6%B4%BB%E5%8B%95%E5%A0%B1%E5%B0%8E-ai-%E9%A9%85%E5%8B%95%E8%BB%9F%E9%AB%94%E9%96%8B%E7%99%BC%E8%88%87%E7%B3%BB%E7%B5%B1%E9%87%8D%E6%A7%8B-fable-x-titansoft-%E5%88%86%E4%BA%AB%E4%BC%81%E6%A5%AD%E5%8A%A0%E9%80%9F%E8%BD%89%E5%9E%8B%E7%9A%84%E5%AF%A6%E6%88%B0%E6%96%B9%E6%B3%95-1f6d7da63870) 原文發表於 Medium。
