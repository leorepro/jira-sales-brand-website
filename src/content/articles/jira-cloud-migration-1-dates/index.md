---
title: "[技術傳教士]-Jira Cloud 跨站搬遷實戰：我搬的不是資料，是時光機｜每張單的日期都回到 1 月"
description: "2026 年九月中，主管 L 丟了一個任務過來。"
category: blog
date: 2026-10-29
cover: ./image-01.webp
tags: ["Jira", "雲端搬遷", "技術傳教士"]
author: "鈦坦科技｜你的 Jira 神隊友"
sourceUrl: "https://medium.com/titansoft-atlassian-consultant/jira-cloud-data-transfer-date-format-c063aabc75ef"
---

#### Jira Cloud 跨站整併後，Due date、Start date 全部變成 1 月？原因是新站的 jira.date.picker.java.format 把 MM（月）誤寫成 mm（分鐘）。本文分享 Data transfer 的前置準備、1,189 個日期的修復流程，以及用 REST API 搭配 notifyUsers=false 安全寫回資料的做法。

![](./image-01.webp)

2026 年九月中，主管 L 丟了一個任務過來。

> *L：「這幾個站台資料，整併成一個吧。我們先抓一個月。」*

> *我說好。*

> *心裡想的是：一個月？*

> *Atlassian 原生的搬遷工具，選一選、按下去，等它跑完就好了。*

> *（一個下午，頂多。）*

> *……*

後來我才知道，按下去只要幾分鐘。

真正的好戲，是在按下去之後。

```
目錄
1. [為什麼要做 Jira Cloud 跨站整併](https://medium.com/p/c063aabc75ef#3501)
2. [Data transfer 是什麼：功能是複製，不是搬](https://medium.com/p/c063aabc75ef#0d6e)
3. [Data transfer 開跑前要準備的三件事](https://medium.com/p/c063aabc75ef#5fdb)
   3.1 [確認兩邊的權限](https://medium.com/p/c063aabc75ef#3b58)
   3.2 [盤點：不是每樣東西都要搬](https://medium.com/p/c063aabc75ef#b654)
   3.3 [看懂驗證結果](https://medium.com/p/c063aabc75ef#157f)
4. [Data transfer 說成功的那天](https://medium.com/p/c063aabc75ef#ebcc)
5. [Data transfer 後日期為什麼全變 1 月？](https://medium.com/p/c063aabc75ef#cb60)
6. [日期變 1 月怎麼修：先改設定，再用 REST API 寫回](https://medium.com/p/c063aabc75ef#b315)
7. [延伸閱讀](https://medium.com/p/c063aabc75ef#3b1a)
```

### 為什麼要做 Jira Cloud 跨站整併

我們的 Jira 專案、JSM 服務台和 Confluence space，分散在三個 Cloud 站台（Atlassian Cloud URL），而且分屬不同的 organization。

其中一個，是 L 早就申請好的新站。

本來就是要拿來一統江湖的。

只是大家手上永遠有更急的事，整合一直排不進去，所以在我來之前，三個站台就這樣並行了好一段時間。

（新站：我準備好了。大家：再等等。）

三站並行，痛點很具體。

- 找一張單（Jira ticket），要先想它在哪個站台。
- 權限和群組，三個站台各管一份。
- Atlassian 的 AI 助理 Rovo 只讀得到它所在站台的資料，跨站的脈絡接不起來。

整併成一個之後，設定和權限集中管理，要做實驗只動一個地方，Rovo 也才看得到完整的資料。

了解站台（Atlassian Cloud URL）是什麼，請參考 [身為 Jira 管理員-會查詢產品資料是很正常的！](https://medium.com/titansoft-atlassian-consultant/faq-%E8%BA%AB%E7%82%BA%E4%B8%80%E5%80%8B%E5%B0%88%E6%A5%AD%E7%9A%84-jira-%E7%AE%A1%E7%90%86%E5%93%A1-%E6%9C%83%E6%9F%A5%E8%A9%A2%E7%94%A2%E5%93%81%E8%B3%87%E6%96%99%E6%98%AF%E5%BE%88%E6%AD%A3%E5%B8%B8%E7%9A%84-c00ae739ee93)

### Data transfer 是什麼：功能是複製，不是搬

Atlassian 原生就有 Data transfer，可以在不同 organization 的 Cloud 站台之間複製 Jira 專案、JSM 服務台和 Confluence space（官方文件：[Transfer Jira data](https://support.atlassian.com/organization-administration/docs/copy-jira-data/)、[Transfer Confluence data](https://support.atlassian.com/organization-administration/docs/copy-confluence-data/)）。

路徑是 *Atlassian Administration → Data management → Data transfer → Create copy plan*，精靈一步一步帶你選來源和目的站、選專案、選要帶的資料，驗證過後按下複製。這份設定官方叫 copy plan，下面簡稱 plan。

![Atlassian Administration 的 Data transfer 頁面，從 Create copy plan 開始建立。](./image-02.webp)
*Atlassian Administration 的 Data transfer 頁面，從 Create copy plan 開始建立。*

觀念要先講清楚：

> *它是「複製」，不是「搬」。*

> *舊站的資料會留著，新站多一份。*

> *這一點之後還會再說到，先記著。*

### Data transfer 開跑前要準備的三件事

#### **第一件，確認兩邊的權限。**

照官方〈[Before you start](https://support.atlassian.com/organization-administration/docs/before-you-start-copying-product-data/)〉的說法，操作的人在舊站和新站都必須是 organization admin，同時也是要搬的那幾個 app 的 app admin 和使用者。少一邊，精靈的下拉選單裡根本不會出現那個站台。這件事最好在排時程之前就確認，不要等到要按的那天才發現要跑簽核。

#### **第二件，盤點：不是每樣東西都要搬。**

我把舊站的專案和 space 一個一個打開看。大部分的 space 各只有幾頁測試內容，沒有附件、沒有人在用，直接決定不搬。反倒是幾個個人 space 裡，有幾頁對照表大家天天在查。我只要那幾頁，就手動複製過去。

搬得越少，要驗的就越少。

#### **第三件，看懂驗證結果。**

精靈的 Validate 步驟會把 plan 標成 Fix（必須先修）、Check（可以搬，但有警告）或 Ready。Check 不是沒事，警告要一條一條看。

另外，plan 建立 14 天後就過期，過期之後連細節都看不到，搬遷紀錄要自己截圖留著。

這三件我都做了。

然後，我就按下去了。

### Data transfer 說成功的那天

Data transfer 跑完，畫面顯示成功。

> *我鬆了一口氣，心想：收工。*

> *隨手打開一張單（Jira Ticket)，顯示日期的月份是 1 月。*

> *再看另一張，仍停留在 1 月。*

> *再一張，還是 1 月。*

> *全是 1 月！！！*

（現在明明是九月，中間那幾個月呢？？一瞬間，我還以為整個團隊放了 7 個月的假。）

### Data transfer 後日期為什麼全變 1 月？mm 和 MM 差一個大小寫

追下去，問題不在舊站，也不在 Data transfer 本身，而是兩邊的設定對不上。

Jira 的 Advanced settings 裡有一個 jira.date.picker.java.format，用來決定 Jira 怎麼解讀日期。舊站用的是 d/MMM/yy，新站從開站以來卻被設成 dd/mm/yyyy。

這個設定名稱裡有個 java，是因為 Jira 本身是 Java 寫的，這個值要照 Java 的日期格式語法來寫。同頁另一個 jira.date.picker.javascript.format，則是給瀏覽器端的日期選擇器用的。

在 Java 的日期格式裡，小寫 mm 是分鐘，大寫 MM 才是月份。格式裡沒有月份，解析時月份就落回預設的 1 月，原本的月份被當成分鐘吃掉了。原本 9 月 24 日到期的單，就這樣變成 1 月 24 日。

奇怪的是，新站用了這麼久，一直沒人發現。

我後來的理解是：平常在畫面上點選日期，送出去的是標準的 yyyy-MM-dd，多半不會經過這個設定。它主要用在「把一串文字解析成日期」的時候，例如外來的資料。

> 所以新站自己跑，相安無事。

> 出事的是外來資料。

舊站的資料一搬進來，日期要照新站的格式解析，兩個站台的格式對不上，Due date、Start date 加起來 1,189 個日期值，月份全變成 1 月。

當時我翻遍 Data transfer 的文件都沒找到這件事，是逐張比對才追出來的。

後來才發現，Atlassian 的公開 bug 追蹤上有一張 [JRACLOUD-99013](https://jira.atlassian.com/browse/JRACLOUD-99013)。它的情境是從 Data Center 用 JCMA 搬上 Cloud，但原因一樣：目的站的 jira.date.picker.java.format 寫成小寫 mm，月份全變 1 月。Atlassian 回覆「Not a bug」：這個設定是在寫入資料庫前把字串解析成日期，格式錯，寫進去的就是錯的；而且不只 JCMA，任何寫入都一樣。

CSV 匯入時，如果日期格式把 MM 填成小寫 mm，也會出現一樣的症狀，官方 KB〈[CSV import in Jira cloud shows all dates as January](https://support.atlassian.com/jira/kb/csv-import-in-jira-cloud-shows-all-dates-as-january/)〉寫的就是這個情況。

![小寫 mm 是分鐘，大寫 MM 才是月份。](./image-03.webp)
*小寫 mm 是分鐘，大寫 MM 才是月份。*

這種錯不會跳任何警告。數量都對，單都在，只是每一張的日期都錯了。到期日篩選、duedate < 3d 這類 JQL、靠日期觸發的提醒規則，全部跟著失準。

而且搬之前很難測出來。單看新站一切正常，要等舊站的資料真的搬過來，兩邊格式一碰上，才會壞。

所以這一課是：

> *搬完不能只看數量，日期這種值要一筆一筆跟原始資料比。*

最快的檢查是這個 JQL：project = XX AND duedate is not EMPTY ORDER BY duedate，看是不是一整排都是 1 月。但真正的驗收，還是要逐張跟原始值比。

### 日期變 1 月怎麼修：先改設定，再用 REST API 寫回

**先改設定，再修資料。**

我把新站的 jira.date.picker.java.format 改成跟舊站一樣的 d/MMM/yy，同頁的 jira.date.picker.javascript.format 對應設成 %e/%b/%y。這兩個值要互相對應，官方 KB〈[Fix Jira Cloud due date field showing wrong value after transition](https://support.atlassian.com/jira/kb/fix-jira-due-date-field-wrong-value-transition/)〉有一張對照表（d↔%e、MMM↔%b、yy↔%y），兩邊對不上時，日期會存錯。

設定改好之後，再拿搬遷前的原始值，用 REST API 把日期一筆一筆寫回去。API 寫日期用 ISO 格式 yyyy-MM-dd，我們實測不受畫面上的日期格式影響。

那為什麼還要先改設定？

因為後面還有別的專案要搬進來。設定不改，API 寫回去的值雖然是對的，但下一批外來資料一進來，又會壞一次。修資料修得再乾淨，源頭沒關，水還是會一直漏。

![先改設定，再用原始值把日期寫回去。（數值為示意）](./image-04.webp)
*先改設定，再用原始值把日期寫回去。（數值為示意）*

```
# 用搬遷前的原始值把日期寫回新站
# session 已帶好 API token 驗證；上千筆請求要記得處理 429 rate limit
for key, due in original_due_dates.items():   # {"ABC-123": "2026-03-18", ...}
    r = session.put(
        f"{NEW_SITE}/rest/api/3/issue/{key}",
        params={"notifyUsers": "false"},       # 不然會寄出上千封通知信
        json={"fields": {"duedate": due}},    # 自訂日期欄位換成 customfield_xxxxx
    )
    r.raise_for_status()
```

notifyUsers=false 很重要。不加這個參數，修一千多個值就會寄出一千多封通知信，每個 watcher 一早打開信箱，會跟你一起共襄盛舉 🎉。

notifyUsers=false 也有條件：要有 Administer Jira 全域權限，或該專案的 Administer Projects 權限。官方 [REST API 文件](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issues/)寫，權限不夠時這個要求會被忽略；也有開發者在 [Atlassian 社群](https://community.developer.atlassian.com/t/is-it-possible-to-supress-notifications-when-forge-app-makes-changes/50139)回報會直接收到 403。不管是哪一種，正式跑之前先拿一張單試，確認沒有寄信。

這支腳本是請 Claude Code 寫的，寫得很快。但「先改設定、再修資料」這個順序，還有修完要怎麼驗，得自己想清楚，AI 不會替你踩這個煞車。

盤點一下：

- 日期修回來了。
- 1,189 張 Items，一個不少。
- 從按下去到日期全部修好，前後大約三天。

（當初一個下午的估計，好險沒說出口。）

能修回來，是因為正確的日期還找得到：舊站還留著，我搬之前也另外存了一份。

舊站都還在，為什麼還要多存一份？之後會再細說。

月份錯誤只是第一個坑。

下一個坑在 JSM（全名 Jira Service Management，現名為 Service Collection）。[官方文件](https://support.atlassian.com/organization-administration/docs/what-product-data-is-copied/)明明寫著會複製的東西，我打開一看……

> *是空的*

欲知詳情，我們下週見。

#### 延伸閱讀

- [[FAQ]-Jira 管理員如何從 Jira Cloud 備份資料或防止他人匯出資料](https://medium.com/titansoft-atlassian-consultant/779a070098da)
- [[Atlassian News]Atlassian Data Center 2029 正式終止！完整時程、FAQ 與雲端遷移指南](https://medium.com/titansoft-atlassian-consultant/b8f57a43b570)
- [[技術傳教士] Jira Automation 最佳實踐與實戰｜打造高效、可控、AI 驅動的自動化架構](https://medium.com/titansoft-atlassian-consultant/c6986845fbb7)

---

[[技術傳教士]-Jira Cloud 跨站搬遷實戰：我搬的不是資料，是時光機｜每張單的日期都回到 1 月](https://medium.com/titansoft-atlassian-consultant/jira-cloud-data-transfer-date-format-c063aabc75ef) was originally published in [鈦坦科技｜你的 Jira 神隊友](https://medium.com/titansoft-atlassian-consultant) on Medium, where people are continuing the conversation by highlighting and responding to this story.
