---
title: "[技術傳教士]-Atlassian Confluence Slides 教學：從頁面到簡報的 AI 原生工作流"
seoTitle: "Confluence Slides 教學：用 AI 把頁面變成簡報"
description: "會議紀錄寫在 Confluence，數據放在 Jira，簡報卻要在 NotebookLLM 生內容、Canva 或 PowerPoint 排版 — 這個「工具接力」的流程，多數 PM 和顧問應該不陌生。Atlassian…"
category: blog
date: 2026-08-03
cover: ./image-01.webp
tags: ["Confluence", "AI", "技術傳教士"]
author: "鈦坦科技｜你的 Jira 神隊友"
sourceUrl: "https://medium.com/titansoft-atlassian-consultant/%E6%8A%80%E8%A1%93%E5%82%B3%E6%95%99%E5%A3%AB-atlassian-confluence-slides-%E6%95%99%E5%AD%B8-%E5%BE%9E%E9%A0%81%E9%9D%A2%E5%88%B0%E7%B0%A1%E5%A0%B1%E7%9A%84-ai-%E5%8E%9F%E7%94%9F%E5%B7%A5%E4%BD%9C%E6%B5%81-8f241a85f9e7"
---

會議紀錄寫在 Confluence，數據放在 Jira，簡報卻要在 NotebookLLM 生內容、Canva 或 PowerPoint 排版 — 這個「工具接力」的流程，多數 PM 和顧問應該不陌生。Atlassian 最新推出的 Confluence Slides，打算把整條路徑收進同一個介面，讓資料不用再跨平台搬運。這篇文章實測把一份既有的 Confluence Page 轉成 12 頁簡報，並整理出實際操作教學與使用建議。

![Confluence Slides：AI 生成簡報，直接在 Confluence 完成](./image-01.webp)

<div class="toc"><p class="toc__title">目錄</p><ol><li>Confluence Slides 是什麼？</li><li>實測教學：七步驟把頁面變可播放的簡報</li><li>與簡報軟體一樣可持續編輯和全頁播放</li><li>對 IT 主管與 PM 來說,價值在哪裡?</li><li>讓 Rovo 產出更好簡報的四個要素</li><li>常見問題</li><li>結語</li></ol></div>

教學影片：[https://youtu.be/UrXCUGwQqkQ](https://youtu.be/UrXCUGwQqkQ)

### Confluence Slides 是什麼？

Confluence Slides 是 Confluence 裡一種由 Rovo AI 驅動的原生內容類型,並非只是把現有頁面切換成全螢幕檢視。它具備六項核心能力：

- 由 Rovo AI 自動產生完整簡報結構
- 直接讀取 Confluence Page、Jira 資料作為內容來源
- 自動建立投影片文字、圖片與圖表
- 支援對話式 AI 修改（不需重做整份簡報）
- 保留手動編輯彈性
- 具備多人協作、留言、版本歷史與權限管理

每份 Slides 會成為 Confluence 內容樹中的獨立項目，沿用父層頁面的檢視與編輯權限,這也是它跟外部 AI 簡報工具最大的差異：<strong>簡報不會離開原本的知識庫</strong>。

### 實測教學：七步驟把頁面變可播放的簡報

<strong>步驟一：準備來源頁面</strong>  
 會議紀錄、客戶訪談、專案提案、Jira 專案資料都能當來源。內容越完整,Rovo 越容易抓出合適的簡報結構。

![步驟一：準備作為簡報來源的 Confluence 頁面（全球產品銷售業績報告範例）](./image-02.webp)

<strong>步驟二：開啟 Slides</strong>  
 可從 Confluence 的 Create 選單、側邊欄 +、Page 裡的 Remix,或直接透過 Rovo Chat 開啟建立介面。

![步驟二：從 Confluence 的 Create 選單選擇 Slides](./image-03.webp)

<strong>步驟三：貼上 Smart Link</strong>  
 把來源頁面網址貼進對話框,Rovo 會辨識並讀取頁面文字內容。也可以同時加入其他頁面、Whiteboard、Database 或外部連結作為補充資料。

![步驟三：在「Let's create slides」對話框貼上來源頁面的 Smart Link](./image-04.webp)

<strong>步驟四：下 prompt</strong>  
 簡單一句「幫我做成簡報的內容」就能啟動生成,但若想要更接近正式提案的成果,建議明確指定觀眾、頁數、語氣與視覺風格,例如指定「10 頁客戶簡報,對象是企業主管,語氣專業且數據導向」。

<strong>步驟五：預覽並檢查</strong>  
 Rovo 完成後會先進入 Preview,此時內容只有建立者看得到、尚未儲存。務必檢查投影片數量、敘事順序、數據正確性,再決定是否加入 Confluence,否則未儲存的內容關閉後可能消失。

![Rovo 讀取頁面內容後產生簡報大綱與投影片的預覽畫面](./image-05.webp)

<strong>步驟六：加入 Confluence Space</strong>  
 確認無誤後選擇 Add to Confluence,指定要儲存的 Space 與父層項目,簡報就正式成為團隊可搜尋、可協作的內容資產。

![在預覽畫面按 Add to Confluence，把簡報存入 Confluence 空間](./image-06.webp)

### 與簡報軟體一樣可持續編輯和全頁播放

AI 產生的第一版不是最終版。使用者可以直接點選投影片中的標題、內文、圖片或版面區塊進行手動修改；若某一頁設計不理想,也能用 Edit with Rovo 針對單頁下指令,例如「把這頁重新設計成時間軸」。若想整份調整,也可以一次要求「將語氣改得更正式」「合併重複內容」等,不必逐頁機械式修改。

![在 Confluence Slides 中直接編輯投影片標題文字](./image-07.webp)

![在 Confluence Slides 中編輯含長條圖的「五大區域營收分布」投影片](./image-08.webp)

可比照投影片，直接在 Confluence 中全頁播放

![Confluence Slides 全頁播放簡報的畫面](./image-09.webp)

### 對 IT 主管與 PM 來說,價值在哪裡?

<strong>減少資料搬運</strong>：簡報直接根據 Confluence 與 Jira 內容產生,降低版本不一致、來源遺失的風險。

<strong>簡報變成組織知識資產</strong>：完成的簡報留在 Confluence Space 中,可被搜尋、留言、設定版本還原,不再是某人電腦裡的孤立檔案。

<strong>避免團隊重複造輪子</strong>：業務完成的客戶提案、PM 的專案回顧,其他成員都能直接在 Confluence 找到參考,不必從零開始製作相似內容。

### 讓 Rovo 產出更好簡報的四個要素

1. <strong>指定資料來源</strong>：說明哪些頁面是主要資料、哪些只是補充背景
1. <strong>指定敘事結構</strong>：依序建立背景、問題、分析、方案、時程、預算
1. <strong>指定觀眾與語氣</strong>：例如「提供給 C-level 主管,保持簡潔、專業、數據導向」
1. <strong>指定品牌設計</strong>：可提供 HEX 品牌色、公司網站或既有模板

建議先完成第一版,再透過多輪 follow-up prompt 逐步微調,通常比一次塞進落落長的需求更容易控制品質。

### 常見問題

<strong>Q：Confluence Slides 現在所有站台都能用嗎?</strong>  
 功能仍在分批 rollout,若站台還沒看到 Slides,可能需要等待 Atlassian 推送,或確認管理員是否已啟用 Rovo 相關功能。

<strong>Q：Rovo 會把圖片內容也讀進 AI 模型嗎?</strong>  
 不會。Rovo 主要讀取來源資料中的文字,並根據圖片位置與周邊文字判斷是否適合放入簡報,不會掃描圖片本身內容。

<strong>Q：AI 產生的內容可以直接對外使用嗎?</strong>  
 不建議。第一版適合當作內部報告、摘要或客戶討論初稿的起點,正式對外前仍須人工確認數字、文字與圖表正確性。

### 結語

Confluence Slides 真正的重點不是「AI 能做簡報」,而是把簡報製作接回企業原本的知識與工作脈絡 — — 資料、簡報、討論都留在同一個地方。如果你的站台已經 rollout 這項功能,不妨拿一份既有的會議紀錄或專案報告實際測試看看。

---

[[技術傳教士]-Atlassian Confluence Slides 教學：從頁面到簡報的 AI 原生工作流](https://medium.com/titansoft-atlassian-consultant/%E6%8A%80%E8%A1%93%E5%82%B3%E6%95%99%E5%A3%AB-atlassian-confluence-slides-%E6%95%99%E5%AD%B8-%E5%BE%9E%E9%A0%81%E9%9D%A2%E5%88%B0%E7%B0%A1%E5%A0%B1%E7%9A%84-ai-%E5%8E%9F%E7%94%9F%E5%B7%A5%E4%BD%9C%E6%B5%81-8f241a85f9e7) was originally published in [鈦坦科技｜你的 Jira 神隊友](https://medium.com/titansoft-atlassian-consultant) on Medium, where people are continuing the conversation by highlighting and responding to this story.
