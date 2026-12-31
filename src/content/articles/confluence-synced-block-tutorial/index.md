---
title: "【操作教學】Confluence Synced block：同一段內容放在多個頁面，只要改一次"
seoTitle: "Confluence Synced block 教學：建立、複製、修改與同步"
description: "同一段聯絡方式或流程說明貼在很多份文件裡，改版時最怕漏改。這篇用實際畫面示範 Confluence 的 Synced block：怎麼建立、複製到其他頁面、在來源修改，以及權限與取消同步的規則。"
category: blog
date: 2026-12-31
cover: ./cover.webp
tags: ["Confluence", "Synced block", "知識管理", "SOP", "操作教學"]
author: "Leo Chiang"
---

資安通報流程、客服聯絡方式、請假規定，這類段落常常同時出現在好幾份 SOP 裡。內容一改版，就得一頁一頁找出來修改，漏掉一頁，同事看到的就是舊版。

Confluence 的 **Synced block** 就是用來處理這件事：把一段內容設成同步區塊，複製到其他頁面之後，**只要在來源改一次，所有引用的位置都會跟著更新**。

先講結論：

- 在編輯器輸入 `/sync`，或選取既有內容後從區塊選單選 **Sync block**，就能建立同步區塊。
- 點區塊下方的 **Copy to sync**，到另一個頁面貼上，那裡就會出現同一段內容。
- 內容只能在來源修改。來源頁按下 **Update** 發布後，其他位置才會更新。
- 看不看得到內容，跟著來源頁的權限走。

<div class="toc"><p class="toc__title">目錄</p><ol>
<li><a href="#synced-block-是什麼">Synced block 是什麼</a></li>
<li><a href="#步驟-1建立同步區塊">步驟 1：建立同步區塊</a></li>
<li><a href="#步驟-2發布來源頁">步驟 2：發布來源頁</a></li>
<li><a href="#步驟-3複製到其他頁面">步驟 3：複製到其他頁面</a></li>
<li><a href="#步驟-4修改內容">步驟 4：修改內容</a></li>
<li><a href="#查看這個區塊用在哪些地方">查看這個區塊用在哪些地方</a></li>
<li><a href="#權限誰看得到誰可以改">權限：誰看得到、誰可以改</a></li>
<li><a href="#取消同步與刪除">取消同步與刪除</a></li>
<li><a href="#三個主要價值">三個主要價值</a></li>
<li><a href="#常見問題">常見問題</a></li>
<li><a href="#結語">結語</a></li>
</ol></div>

## Synced block 是什麼

Synced block 讓團隊替重要內容維護單一版本，再把它重複用在 Confluence、Jira 與其他 Atlassian 產品裡。它有兩種角色：

- **來源（Source）**：內容真正存放、可以編輯的地方。
- **引用位置**：貼上同步區塊的其他頁面，內容是唯讀的，跟著來源更新。

![一個來源頁的同步區塊，被兩份 SOP 頁面引用](./fig-01-one-source.webp)
<em>這篇的示範情境：一個「SOP 共用段落」頁面當來源，兩份 SOP 引用同一段「資安事件通報流程」。</em>

和一般的複製貼上不同，貼出去的內容不會變成各自獨立的副本，所以不會出現每一頁版本都不一樣的狀況。

![使用 Synced block 的三條規則：只能在來源修改、可見範圍跟著來源頁權限、來源頁發布後才更新](./fig-03-three-rules.webp)
<em>這三條規則決定了 Synced block 適合放什麼內容，後面的步驟會逐一說明。</em>

## 步驟 1：建立同步區塊

建立的方式有兩種，結果相同。

**方式一：從空白開始。** 在頁面的編輯模式輸入 `/sync`，選擇 **Synced block**，再把內容寫進區塊裡。也可以從工具列的 **+** 選單找到它。

![在 Confluence 編輯器輸入 /sync，選單第一項是 Synced block](./shot-01-slash-sync.webp)
<em>輸入 /sync 之後，選單會出現 Synced block。</em>

**方式二：把既有內容轉成同步區塊。** 內容已經寫好的話，不需要重打：

<details class="steps">
<summary>把既有內容轉成同步區塊的步驟</summary>

1. 選取要同步的內容，可以一次選取標題、段落與清單。
2. 點內容左側的拖曳控點（六個點的圖示），打開區塊選單。
3. 選擇 **Sync block**。

</details>

![選取內容後打開區塊選單，選單中有 Sync block 選項](./shot-02-sync-block-menu.webp)
<em>選取標題、段落與清單後，從區塊選單選擇 Sync block。</em>

完成後，內容外圍會多一個框，右上角標示 **Source synced block**，代表這裡是來源。區塊下方的工具列有 **Copy to sync** 與 **Synced locations**。

![剛建立的同步區塊，右上角顯示 Source synced block (unpublished)，下方工具列有 Copy to sync 與 Synced locations (0)](./shot-03-source-unpublished.webp)
<em>剛建立時標示為 unpublished，Synced locations 是 0，代表還沒有其他位置引用。</em>

同步區塊裡可以放文字、版面配置、表格、圖片、卡片等大部分的編輯器元素。

## 步驟 2：發布來源頁

區塊剛建立時，右上角會多一個 **(unpublished)**。按頁面右上角的 **Update** 發布來源頁，標示就會變成 **Source synced block**。

建議先發布來源頁，再複製到其他頁面。

## 步驟 3：複製到其他頁面

<details class="steps">
<summary>複製並貼上同步區塊的步驟</summary>

1. 在來源頁的編輯模式點一下同步區塊，下方會出現工具列。
2. 點 **Copy to sync**。畫面左下角會出現「Synced block copied to clipboard」的提示。
3. 打開要引用的頁面，進入編輯模式。
4. 把游標放在要插入的位置，按 `Ctrl + V`（Mac 是 `Cmd + V`）貼上。
5. 按 **Update** 發布這個頁面。

</details>

![已發布的來源同步區塊，下方工具列的第一個按鈕是 Copy to sync](./shot-04-copy-to-sync.webp)
<em>點一下區塊，再點工具列的 Copy to sync。</em>

貼上之後，區塊右上角顯示的是**來源頁的標題**，方便辨識這段內容從哪裡來。把滑鼠移到這個標題上，可以看到來源的完整標題與最後編輯時間。

![貼到另一個頁面的同步區塊，右上角顯示來源頁標題，下方工具列顯示 Synced locations (3)](./shot-05-pasted-block.webp)
<em>貼到「新進人員到職 SOP」之後的樣子。區塊內容無法在這裡直接修改。</em>

除了 Confluence 頁面，同步區塊也可以貼到 live doc 與 Jira 工作項目。

提醒兩件事：

- 請用工具列的 **Copy to sync** 複製，貼出去的內容才會和來源保持同步。
- 貼到頁面時，目的地頁面必須在編輯模式。

## 步驟 4：修改內容

同步區塊只能在來源修改。在引用頁面的編輯模式點一下區塊，工具列上有一個鉛筆圖示 **Edit synced content at source location**，點下去會帶你到來源頁。

![在引用位置點選同步區塊，工具列的鉛筆圖示顯示提示 Edit synced content at source location](./shot-07-edit-at-source.webp)
<em>有來源頁編輯權限的人，才會看到這個鉛筆圖示。</em>

到了來源頁，直接修改區塊裡的內容。這裡把「30 分鐘內」改成「15 分鐘內」：

![在來源頁把同步區塊裡的 30 分鐘改成 15 分鐘](./shot-08-edit-source.webp)
<em>在來源頁修改後，還要按 Update 發布。</em>

修改之後**要按 Update 發布來源頁**，其他位置才會更新。發布之前，引用位置看到的仍然是舊內容。

![引用頁面在來源頁發布前顯示 30 分鐘內，來源頁按下 Update 之後顯示 15 分鐘內](./fig-02-before-after.webp)
<em>同一個引用頁面：來源頁發布前還是 30 分鐘，發布後重新整理就變成 15 分鐘。這個頁面本身不需要任何操作。</em>

來源如果是 live doc，修改後不久就會更新到其他位置，不需要另外發布。引用位置沒有馬上看到新內容時，重新整理頁面即可。

## 查看這個區塊用在哪些地方

修改之前，建議先確認這段內容會影響哪些頁面。在編輯模式點一下同步區塊，再點工具列的 **Synced locations**，會列出所有使用這個區塊的位置：

![Synced locations 下拉清單列出 3 個位置，來源頁標示 Source，目前所在的頁面標示 This page](./shot-06-synced-locations.webp)
<em>來源頁會標示 Source，目前所在的頁面標示 This page。</em>

## 權限：誰看得到、誰可以改

Synced block 會遵守權限設定，引用位置的區塊沿用來源的內容權限：

| 情況 | 結果 |
|---|---|
| 有來源頁的編輯權限 | 可以修改區塊內容 |
| 只有來源頁的檢視權限 | 在引用位置看得到內容，但不能修改 |
| 沒有來源頁的檢視權限 | 在引用位置看不到內容，會看到申請存取的選項 |

這代表來源頁放在哪裡很重要。把來源放在只有少數人能看的頁面，其他人打開引用它的 SOP 時，會看不到那一段內容。

建議做法：

- 建立一個專門放共用段落的頁面，並確認所有需要閱讀的人都有檢視權限。
- 編輯權限只開給負責維護內容的人，避免共用段落被隨手改動。

## 取消同步與刪除

不想再同步時，有三種做法，影響範圍不同：

| 操作 | 結果 |
|---|---|
| 在引用位置 **Unsync** | 這個位置變成可以自由編輯的一般內容，之後不再接收來源的更新，其他位置不受影響 |
| 在來源 **Unsync** | 來源保留內容，其他所有位置變成空白的區塊 |
| 在來源 **Delete** | 來源的區塊與內容被移除，其他所有位置變成空白的區塊 |

Unsync 是工具列上斷開連結的圖示，Delete 在工具列最右邊的 **•••** 選單裡。

![來源同步區塊工具列最右邊的選單，裡面有 Give feedback 與 Delete](./shot-11-more-menu.webp)
<em>在來源頁點開工具列最右邊的選單，就能看到 Delete。</em>

提醒兩件事：

- 在來源執行 Unsync 或 Delete 之前，先用 Synced locations 確認有哪些頁面會受影響。
- 在引用位置 Unsync 之後，內容不再受來源頁的權限限制，所有能檢視該頁面的人都看得到。內容有機密性時要特別留意。

## 三個主要價值

**1. 內容只維護一份。** 流程改版時只要改來源，不必逐頁尋找、逐頁修改，也不會有漏改的頁面。

**2. 每一頁的內容都一致。** 不管從哪一份 SOP 進來，看到的都是同一段內容。對稽核與教育訓練來說，這比口頭提醒「請以最新版為準」可靠。

**3. 修改權責清楚。** 只有擁有來源頁編輯權限的人可以修改，共用內容由誰負責一目了然。

適合做成同步區塊的內容：

- 多份 SOP 共用的流程，例如資安通報、事故升級、請假規定
- 聯絡窗口、服務時間、支援管道
- 產品規格、價格說明、免責聲明這類需要全公司一致的文字
- 專案頁面與 Jira 工作項目都要顯示的專案摘要

## 常見問題

<details class="steps">
<summary>可以在引用的頁面直接修改內容嗎？</summary>

不行。同步區塊只能在來源修改，而且需要有來源的編輯權限。在引用位置點鉛筆圖示，可以直接前往來源頁。

</details>

<details class="steps">
<summary>來源頁改好了，為什麼其他頁面還是舊的？</summary>

先確認來源頁有沒有按 Update 發布。在頁面上修改同步區塊，要發布新版本之後才會更新到其他位置。已經發布的話，重新整理引用的頁面即可。

</details>

<details class="steps">
<summary>有些同事打開頁面，看不到同步區塊的內容，為什麼？</summary>

他們沒有來源頁的檢視權限。引用位置只會把內容顯示給有來源檢視權限的人，其他人會看到申請存取的選項。調整來源頁的權限就能解決。

</details>

<details class="steps">
<summary>Synced block 和 Block templates 有什麼不同？</summary>

區塊選單裡的 Block templates 是把一段內容存起來重複使用，不必建立整頁的範本。Synced block 則是讓同一段內容在多個位置保持同步，來源一改，其他位置跟著變。

</details>

<details class="steps">
<summary>不小心把來源的區塊刪掉了，其他頁面會怎樣？</summary>

其他位置會變成空白的區塊。所以刪除來源之前，請先用 Synced locations 確認使用範圍；需要保留各頁內容時，先在各個引用位置執行 Unsync，再處理來源。

</details>

## 結語

Synced block 的用法可以濃縮成四個動作：**建立、發布、複製、回來源修改**。先從一段最常被重複貼上的內容開始，例如通報流程或聯絡窗口，把它放進一個大家都能檢視的共用段落頁面，再貼到各份文件裡。之後內容改版，只要改一個地方。

## 需要協助嗎？

Synced block 用得好不好，關鍵在共用內容要放在哪裡、由誰維護、權限怎麼開。鈦坦科技是 Atlassian 黃金級解決方案合作夥伴，可以協助規劃 Confluence 的空間架構、權限與文件治理做法。

<p><a class="btn btn--primary" href="/contact/" data-track="聯絡鈦坦科技（Confluence Synced block 教學）">聯絡鈦坦科技</a></p>

延伸閱讀：

- <a href="../confluence-space-governance/" data-track="Confluence Synced block 教學：延伸閱讀 空間治理">[企業案例]- Confluence 空間治理：如何「看見總量」更要「找到源頭」— 鈦坦科技健檢實戰經驗</a>
- <a href="../confluence-storage-single-source-of-truth/" data-track="Confluence Synced block 教學：延伸閱讀 單一事實來源">[知識管理] Confluence 容量滿了，問題可能不在附件：用單一事實來源整理組織知識</a>

## 參考資料

- Atlassian Support：Create and use synced blocks

畫面與選項名稱可能隨原廠更新而調整，實際可用功能依方案而異。
