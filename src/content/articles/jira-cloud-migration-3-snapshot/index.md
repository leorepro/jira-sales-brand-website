---
title: "[技術傳教士]-Jira Cloud 跨站搬遷實戰 3：舊站還在，為什麼還要多存一份？｜搬前快照、搬後比對、修錯也能反悔"
description: "Jira Cloud 跨站搬遷的前兩篇，我一直在修 Data transfer 留下的東西。"
category: blog
date: 2026-11-20
cover: ./image-01.webp
tags: ["Jira", "雲端搬遷", "技術傳教士"]
author: "鈦坦科技｜你的 Jira 神隊友"
sourceUrl: "https://medium.com/titansoft-atlassian-consultant/jira-cloud-data-transfer-snapshot-compare-ded9295324c4"
---

#### 技術傳教士

#### Data transfer 顯示成功、數量全對，日期和 Organizations 卻是錯的？本文分享搬遷前用 REST API 快照該抓哪些資料、搬遷後分數量／欄位值／檔案內容三層比對，以及 dry-run 加修改前備份、修錯也能反悔的修復做法，附 Jira Cloud 跨站搬遷完整檢查清單。

![](./image-01.webp)

Jira Cloud 跨站搬遷的前兩篇，我一直在修 Data transfer 留下的東西。

〈[我搬的不是資料，是時光機](../../blog/jira-cloud-migration-1-dates/)〉修日期，1,189 個。

〈[官方說會複製，我的 Organizations 卻是空的](../../blog/jira-cloud-migration-2-jsm/)〉修組織，154 張。

每一次修，都有一句話被我帶過去：

> 「用搬遷前的原始值寫回去。」

聽起來很輕鬆。

但那份原始值，不是搬完才去找的。

……

是按下去之前，就先存好的。

系列最後一篇，把那份原始值是怎麼來的講清楚。

```
目錄
1. [Data transfer 搬完舊站還在，為什麼還要先快照？](https://medium.com/p/ded9295324c4#0d8d)
2. [第一步：搬遷驗收要先列出哪些「不能錯」？](https://medium.com/p/ded9295324c4#a85e)
3. [第二步：搬遷前快照要抓哪些資料？](https://medium.com/p/ded9295324c4#6754)
4. [第三步：搬遷後怎麼比對？數量、欄位值、檔案內容三層](https://medium.com/p/ded9295324c4#7fb8)
   4.1 [比對前要先正規化哪些值？](https://medium.com/p/ded9295324c4#305f)
5. [第四步：用 REST API 修復資料，怎麼做才能反悔？](https://medium.com/p/ded9295324c4#7323)
   5.1 [哪些資料搬壞了修不回來？](https://medium.com/p/ded9295324c4#2ee6)
   5.2 [Automation 沒被搬過去，怎麼重建？](https://medium.com/p/ded9295324c4#1f72)
6. [用 AI 寫比對腳本，哪些事還是要人決定？](https://medium.com/p/ded9295324c4#9045)
7. [Jira Cloud 跨站搬遷完整檢查清單：搬前、搬中、搬後、舊站](https://medium.com/p/ded9295324c4#4e93)
8. [延伸閱讀](https://medium.com/p/ded9295324c4#37ca)
```

### Data transfer 搬完舊站還在，為什麼還要先快照？

舊站「留著」，不等於你「拿得到」當初的原始值。

Data transfer 是複製，不是搬，這點第一篇就講過。舊站的資料會留著。

但「回去查」，有三個問題：

- 有些東西 API 拿不到：像第二篇的付費通道限制名單，API 抓不到，只能靠搬之前截的圖。
- 舊站一直有人在改：搬遷那天之後，舊站的單照樣有人回、有人改狀態。你回去查到的，已經不是搬遷那一刻的值。
- 舊站總有收掉的一天：觀察期一過，舊站要處理掉。到時候還沒比完、還沒修完的，就再也找不到原始值了。

還有一個比較少人想到的理由：

> 比對，要用同一把尺。

同一支程式抓舊站一次、抓新站一次，兩份格式完全一樣，才能一張一張比。一邊用畫面看、一邊用 API 抓，比出來的差異，一半是真的壞了，一半是格式不同。

快照，就是把搬遷那一刻凍結下來。

![舊站一直在變，快照停在搬遷那一刻。（示意）](./image-02.webp)
*舊站一直在變，快照停在搬遷那一刻。（示意）*

### 第一步：搬遷驗收要先列出哪些「不能錯」？

我把整個做法拆成四步：列清單、快照、比對、人工確認。

![四步裡，最重要的是第一步。](./image-03.webp)
*四步裡，最重要的是第一步。*

四步裡面，最重要的是第一步。

不是每樣東西都要一樣嚴格。工單的描述少一個空行，沒人會發現；到期日少一個月，整個團隊的提醒都會失準。

回頭看，至少該有這幾項：

- 日期：Due date、Start date，錯了，JQL 和提醒規則全部跟著錯
- JSM 的 Organizations：錯了，客人看不到同事的單
- Request type 限制：錯了，付費通道變成人人都能開
- 附件：要確認檔案本身沒壞，不是只看檔名
- 描述和留言內容：客戶的需求和我們的承諾都寫在這裡

先有這份清單，快照才知道要抓什麼，比對才知道要比什麼，人工確認也才知道最後要看哪裡。

沒有這份清單，差異報告會長到你不知道從哪裡看起。

### 第二步：搬遷前快照要抓哪些資料？

簡單說：用 REST API，把清單上的東西連同它周邊的脈絡，全部唯讀抓一份到本機。

我們實際抓的範圍：

- Jira：用 /rest/api/3/search/jql 抓工單全部欄位（含 changelog），加上留言、worklog、issue links、remote links。附件下載原檔，順便算 sha256。
- JSM 另外加：SLA、表單答案、request type、queue、客戶與組織，以及每張單掛在哪個組織。
- Confluence：用 v2 API 抓每一頁的內文（storage 和 ADF 兩種格式）、所有歷史版本、留言、標籤、頁面限制、階層與排序。
- Automation：Data transfer 不會帶 Automation，要先匯出。官方寫要全域管理員（global administrator）才能匯入匯出；我們用 project admin 試過，會被擋（403）。

規模大概是這樣：一個 Jira 專案 225 張單、1,299 則留言、1,632 筆歷程、599 個附件（185.6 MB）；一個 Confluence space 134 頁、1,450 個版本、692 個附件。

抓完還有一件事：**拿快照回頭跟線上再對一次。**

快照本身漏了，後面比得再仔細也沒用。

> （就像出門前拍照記錄冰箱裡有什麼，結果冷凍庫忘了拍。）

要先說清楚：快照不是官方功能，是我們自己寫的腳本。它不取代 Data transfer，它的角色是驗收和修復的依據。

### 第三步：搬遷後怎麼比對？數量、欄位值、檔案內容三層

搬完，用同一支快照程式把新站也抓一份，兩份逐張比。

比對分三層：

![數量都對，問題全在第二層。](./image-04.webp)
*數量都對，問題全在第二層。*

注意第一層。

> 數量幾乎都對。

如果只比到這裡，我會很開心地宣布搬完了。

然後日期是錯的，組織是空的，客人看到的付費通道是打開的。

真正的問題，全部躲在第二層。

![實際的比對報告：一個 Confluence space，134 頁內文全部一致，差異集中在版本、附件與權限的細項。](./image-05.webp)
*實際的比對報告：一個 Confluence space，134 頁內文全部一致，差異集中在版本、附件與權限的細項。*

#### 比對前要先正規化哪些值？

兩個站台有些值本來就不同。不先處理，每一張單、每一頁都會被判成有差異，真正的問題反而被淹沒。

我們踩過的：

- **站台網址、頁面 ID：**內文裡的連結、Confluence 的頁面 ID，兩站本來就不一樣。
- **時區和毫秒：**時間戳要換成同一個時區再比；毫秒會被改寫，秒以下的差異可以忽略。
- **帳號 ID：**我們實測，內部同事的帳號 ID 搬過去不變；JSM 客戶帳號（qm: 開頭）會變成新的 ID，要用名稱或 email 對。@mention 裡的 ID 也要先正規化再比。
- **欄位 ID：**自訂欄位在新站是另外建的欄位，或對到新站原本就有的欄位，ID 都跟舊站不同，要用欄位名稱比。如果新站已經有同名、但內容不同的欄位，官方會另外建一個，名稱加上 (migrated)（官方文件：[How data is linked between instances](https://support.atlassian.com/organization-administration/docs/how-data-is-linked-between-instances/)）。
- **快照之後的正常更新：**來源站本來就有人在改，狀態不同時，要回來源線上確認一次，才知道是搬壞還是有人改了。

![不先正規化，每一頁都會被判成有差異。（網址與 ID 為示意）](./image-06.webp)
*不先正規化，每一頁都會被判成有差異。（網址與 ID 為示意）*

```
# 比對前先正規化，把「本來就不同」的值換成同一個記號（示意）
def normalize(text):
    for site in (OLD_SITE, NEW_SITE):
        text = text.replace(site, "{SITE}")              # 站台網址
    text = re.sub(r"pageId=\d+", "pageId={ID}", text)    # Confluence 頁面 ID
    return text

diff = [key for key in old_snapshot
        if normalize(old_snapshot[key]) != normalize(new_snapshot.get(key, ""))]
```

做完正規化，差異報告從「每一頁都有問題」，縮到真正要處理的那幾項。

除了前兩篇的日期和 Organizations，第二層還抓到這些，每一項 Data transfer 都顯示成功：

- 描述和留言格式跑掉：粗體變成字面上的 **、有序清單被攤平、表格重組
- Jira 裡的 Confluence 連結：網址還指向舊站（官方有寫），標題也全變成「Page」
- Original estimate：空白變成 0
- Classification level：大量工單被標成 Highly restricted
- [CHART] Time in Status：整欄遺失

### 第四步：用 REST API 修復資料，怎麼做才能反悔？

比出差異之後，就要寫回去。

這一步最可怕的不是修不好。

是修錯了。

批次寫入，一個 ID 對錯，錯的就不是一張，是一整批。而且這次是你親手寫進去的，連「是 Data transfer 搞的」都沒得推。

所以每一支修復腳本，我們都照同一個規矩跑：

1. **先 dry-run。**不寫入，只輸出一份「打算改什麼」的 JSON，人看過才正式執行。
1. **寫入前，先存修改前的值。**每一筆修改前的內容存成 applied-*.json，改錯可以照原樣寫回。
1. **不吵到人。**Jira 寫入加 notifyUsers=false；Confluence 用小修改（minor edit）、不通知關注者，版本訊息寫明「搬遷後修正」。

```
# 修復分兩段：先 dry-run 列出計畫，確認過才加 --apply 正式寫入（示意）
plan = [{"key": k, "before": current[k], "after": snapshot[k]}
        for k in snapshot if current.get(k) != snapshot[k]]
save_json("plan-orgs.json", plan)

if not args.apply:
    sys.exit(f"dry-run：{len(plan)} 筆待修，請先看 plan-orgs.json")

applied = []
try:
    for p in plan:
        update_issue(p["key"], {ORG_FIELD_ID: p["after"]}, notify=False)
        applied.append(p)                     # before 留著，改錯就照原樣寫回
finally:
    save_json("applied-orgs.json", applied)   # 中途失敗也知道改到哪一張
```

![先 dry-run，人看過才寫入，寫入時留一份修改前的值。（示意）](./image-07.webp)
*先 dry-run，人看過才寫入，寫入時留一份修改前的值。（示意）*

有了 applied-*.json，修錯不再是災難，只是再跑一次。

心臟也比較強了。

用 ADF 原文蓋回描述時，還有兩個坑。

描述裡的圖片，在新站是新的 media ID。照原文直接蓋回去，圖就破了，要依寬高和出現順序一張一張對回去。

還有內文裡 !…! 這種文字，搬過去會被誤轉成假圖片。

#### 哪些資料搬壞了修不回來？

也要誠實說：不是每一項都救得回來。下面這幾項是我們實際遇到的，官方文件沒有寫到這麼細。

- 封存的工單：官方寫封存後就不能再編輯，我們用 API 也寫不進去。第二篇那 3 張就是這樣。
- [CHART] Time in Status：Jira 內建欄位，寫不回去。要用的團隊，搬之前先匯出留存。
- 部分變更歷程：現值可以修正，但歷程補不回來，只能留在快照裡。
- Request language：一樣補不回來。

補不回來的，至少要先知道。

Time in Status 這種，搬之前就要先講，不要等使用者自己發現。

#### Automation 沒被搬過去，怎麼重建？

Automation 不會被 Data transfer 複製，要自己匯出、改 ID、再匯入。

匯出的 JSON 裡，狀態、工單類型、專案、link type 都是用 ID 記錄，兩站不一樣，要先建一張對照表換掉。原本的執行者如果在新站沒有產品存取權，規則會建不起來，要改成用 Automation for Jira 執行。

規矩跟修資料一樣：**一律先建成停用（DISABLED）**，讀回來跟原本的規則比對一致，再和負責人確認，一條一條打開。

用不到的，就讓它繼續停用。

### 用 AI 寫比對腳本，哪些事還是要人決定？

快照、比對、修復這幾支腳本，都是請 Claude Code 寫的。

它寫得很快，也很適合做「上千個值逐一比」這種人做會瘋掉的事。

但有幾件事，它不會替你決定：

- 哪些東西不能錯（第一步的清單）
- 哪些差異是真的壞了，哪些只是兩站本來就不同
- dry-run 的計畫，可不可以放行

差異報告是 AI 跑出來的。

按下 --apply 的，是人。

最後我還是自己再對一次，例如用測試客戶帳號登入入口網站走一遍。

報表說沒問題，跟我親眼看過沒問題，中間還差一點點。

### Jira Cloud 跨站搬遷完整檢查清單：搬前、搬中、搬後、舊站

三篇的重點，收成一張清單。存起來，下次搬的時候用。

![三篇的重點，一張清單。](./image-08.webp)
*三篇的重點，一張清單。*

#### 搬之前

- 列出「搬完絕對不能錯」的項目：快照和比對才知道要抓什麼、比什麼
- 確認自己是 organization admin、要搬的 app 的 app admin，也是這些 app 的使用者；跨 org 搬還要兩邊的管理員同意
- 盤點範圍：沒人用的不搬，搬得越少，要驗的越少
- 檢查目的站的日期格式：jira.date.picker.java.format 的小寫 mm 會讓月份全變 1 月
- 比對兩站同名的群組和組織：同名群組一定合併；同名但客戶不同的組織會擋下搬遷
- 截圖 request type 限制名單、記下寄信開單的信箱設定
- 匯出 Automation（要全域管理員）
- 用 API 快照，並回頭跟線上核對快照是完整的

#### 搬的時候

- Group memberships 選「Users and groups separately」
- 看懂 Validate 結果：Check 不是沒事，警告要一條一條看
- Copy plan 14 天後過期，搬遷紀錄自己截圖留著

#### 搬之後

- 用同一支程式快照新站，分三層比對：數量、欄位值、檔案內容
- 比之前先正規化：網址、頁面 ID、時區、客戶帳號 ID、欄位 ID
- 先改設定，再修資料
- 修復一律 dry-run → 人工確認 → 寫入並存修改前的值
- Jira 加 notifyUsers=false；Confluence 用小修改、不通知
- Automation 先建成停用，確認後再一條一條打開
- 修不回來的項目，事先告訴使用者
- 用測試客戶帳號走一遍入口網站

#### 舊站

- 依使用頻率安排觀察期：人多的 space 有問題很快會有人說；冷門的要留更久，或排人去測
- 要處理舊站之前，再做一次最新快照

三篇寫下來，我最想留下的只有一句：

> 畫面說成功，只代表它跑完了，不代表資料都對。

所以下次，如果有人跟你說「Data transfer 顯示成功，就是搬完了」……

請務必讓他先打開一張單，看一下日期。

#### 延伸閱讀

- [[技術傳教士]-Jira Cloud 跨站搬遷實戰：我搬的不是資料，是時光機｜每張單的日期都回到 1 月](https://medium.com/titansoft-atlassian-consultant/jira-cloud-data-transfer-date-format-c063aabc75ef)
- [[技術傳教士]-Jira Cloud 跨站搬遷實戰 2：官方說會複製，我的 Organizations 卻是空的｜JSM 搬完要驗的三件事](https://medium.com/titansoft-atlassian-consultant/jira-cloud-data-transfer-jsm-organizations-1018743a835d)
- [[FAQ]-Jira 管理員如何從 Jira Cloud 備份資料或防止他人匯出資料](https://medium.com/titansoft-atlassian-consultant/779a070098da)
- [[技術傳教士] Jira Automation 最佳實踐與實戰｜打造高效、可控、AI 驅動的自動化架構](https://medium.com/titansoft-atlassian-consultant/c6986845fbb7)

---

[[技術傳教士]-Jira Cloud 跨站搬遷實戰 3：舊站還在，為什麼還要多存一份？｜搬前快照、搬後比對、修錯也能反悔](https://medium.com/titansoft-atlassian-consultant/jira-cloud-data-transfer-snapshot-compare-ded9295324c4) was originally published in [鈦坦科技｜你的 Jira 神隊友](https://medium.com/titansoft-atlassian-consultant) on Medium, where people are continuing the conversation by highlighting and responding to this story.
