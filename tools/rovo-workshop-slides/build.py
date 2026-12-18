#!/usr/bin/env python3
"""產生「Rovo agent: from zero to hero」工作坊簡報（16:9，可直接投影的 PDF）。

用法（在專案根目錄）：
    python3 tools/rovo-workshop-slides/build.py
輸出：public/downloads/rovo-agent-workshop-slides.pdf
做法：把下面的投影片資料組成一份 HTML（每頁 1920×1080），再用本機 Chrome headless 印成 PDF。
截圖直接讀 src/assets/rovo-workshop/，流程與時間要和 src/pages/ai/rovo-agent-workshop.astro 保持一致。
"""
import html, pathlib, re, subprocess, sys, tempfile

ROOT = pathlib.Path(__file__).resolve().parents[2]
IMG = ROOT / 'src/assets/rovo-workshop'
FONT = ROOT / 'node_modules/@fontsource-variable/lexend/files/lexend-latin-wght-normal.woff2'
OUT = ROOT / 'public/downloads/rovo-agent-workshop-slides.pdf'
CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
URL = 'jira.titansoft.com.tw/ai/rovo-agent-workshop/'

logo_src = (ROOT / 'src/components/TitansoftLogo.astro').read_text()
LOGO_PATH = re.search(r'<path[^>]*d="([^"]+)"', logo_src).group(1)
def logo(h):
    return f'<svg class="logo" viewBox="0 0 10012 1024" height="{h}" fill="currentColor" aria-label="Titansoft"><path transform="translate(0 960) scale(1 -1)" d="{LOGO_PATH}"/></svg>'

e = html.escape
TMP = pathlib.Path(tempfile.mkdtemp())
def shot_uri(f):
    from PIL import Image
    o = TMP / (f + '.jpg')
    if not o.exists(): Image.open(IMG / (f + '.webp')).convert('RGB').save(o, 'JPEG', quality=86)
    return o.as_uri()
def nd(t, s='', c=''): return f'<div class="nd {c}"><b>{t}</b>{f"<span>{s}</span>" if s else ""}</div>'
def flow(a): return '<div class="flow">' + '<i class="arw"></i>'.join(a) + '</div>'
def tree(r, k): return f'<div class="tree">{r}<div class="trunk"></div><div class="kids" style="--n:{len(k)}">{"".join(k)}</div></div>'

slides = []  # (section, kind, mins, practice?, body_html)
def add(section, body, mins=None, kind='', practice=False): slides.append((section, kind, mins, practice, body))
def bullets(items): return '<ul class="bl">' + ''.join(f'<li>{i}</li>' for i in items) + '</ul>'

def s_bullets(section, title, items, mins, lead=''):
    add(section, f'<h2>{title}</h2>{f"<p class=lead>{lead}</p>" if lead else ""}{bullets(items)}', mins)
def s_diagram(section, title, sub, diag, mins, note=''):
    add(section, f'<h2>{title}</h2><p class="lead">{sub}</p><div class="diag">{diag}</div>{f"<p class=note>{note}</p>" if note else ""}', mins)
def s_shot(section, f, title, cap, mins=1):
    add(section, f'<div class="shot"><img src="{shot_uri(f)}" alt=""><div><span class="tag">Rovo Studio 畫面</span><h2>{title}</h2><p>{cap}</p></div></div>', mins, kind='shotpage')
def s_question(section, q, hints, mins, label='請各組討論並填寫'):
    add(section, f'<span class="tag">{label}</span><h2 class="q">{q}</h2>{bullets(hints) if hints else ""}', mins, kind='question', practice=True)
def s_divider(section, n, title, lead, mins):
    add(section, f'<span class="stepno">步驟 {n} / 8</span><h1>{title}</h1><p>{lead}</p><span class="total">這一步共 {mins} 分鐘</span>', 1, kind='divider')

# ───────── 開場 ─────────
S = '開場'
add(S, f'<div class="cover">{logo(54)}<span class="tag">Workshop</span><h1>Rovo agent<em>from zero to hero</em></h1><p>從一件重複的工作出發，設計出團隊的第一個 Rovo agent</p></div>', None, kind='title')
add(S, '<h2>今天的主持團隊</h2><div class="hosts"><div><span>主持人</span><i></i><small>帶流程、控制時間、示範畫面</small></div><div><span>Rovo 管理員</span><i></i><small>協助權限與工具連接的問題</small></div><div><span>助教</span><i></i><small>協助各組把內容寫清楚</small></div></div><p class="note">有任何問題，隨時舉手找我們。</p>', 1)
s_bullets(S, '今天的目標', ['每一組選出<b>一件重複的工作</b>，把它設計成 Rovo agent', '認識 agent 的四個組成：Instructions、Tools 與 Skills、Surfaces、Triggers', '離開時，每一組都有一份<b>可以直接建立 agent 的藍圖</b>，並且實際測試過'], 1)
add(S, '<h2>今天會帶走三份成果</h2><div class="cards3"><div><b>1</b><h3>Rovo Studio 提示詞</h3><p>貼進 Studio 首頁的輸入框，就能開始建立 agent</p></div><div><b>2</b><h3>完整設計規格</h3><p>目標、instructions、工具、位置、觸發方式與上線計畫</p></div><div><b>3</b><h3>Evaluation 測試集</h3><p>CSV 格式，可以直接上傳到 Studio 執行評估</p></div></div>', 1)
steps8 = ['選題目', '定義目標', 'Instructions', 'Tools 與 Skills', 'Surfaces', 'Triggers', '測試與評估', '上線與治理']
add(S, '<h2>今天的流程：八個步驟</h2><p class="lead">每一步都是：先講解、看畫面，再動手填寫。</p><div class="grid8">' + ''.join(f'<div><b>{i+1}</b><span>{t}</span></div>' for i, t in enumerate(steps8)) + '</div><p class="note">步驟 1 到 4 完成設計，步驟 5 到 8 準備上線，最後實際建立、Demo 與回顧。</p>', 1)
agenda = [(15, '開場', '目標、流程、認識 agent', 'k'), (20, '步驟 1', '選題目', 'p'), (20, '步驟 2', '定義目標', ''), (30, '步驟 3', 'Instructions', 'g'), (10, '休息', '', 'r'), (15, '步驟 4', 'Tools 與 Skills', 'y'), (10, '步驟 5', 'Surfaces', 'p'), (15, '步驟 6', 'Triggers', ''), (25, '步驟 7', '測試與評估', 'g'), (10, '步驟 8', '上線與治理', 'y'), (15, '上線測試', '在 Studio 建立並測試', ''), (15, 'Demo', '各組輪流展示', 'p'), (10, '回顧', '回饋與下一步', 'k')]
total = sum(a[0] for a in agenda)
def clock(m): return f'{m // 60}:{m % 60:02d}'
cells, t0 = [], 0
for m, t, d, c in agenda:
    cells.append(f'<div class="slot {c}"><i>{clock(t0)}</i><b>{t}</b><span>{d}</span><em>{m} 分</em></div>'); t0 += m
add(S, f'<h2>時間規劃（共 {total} 分鐘，{total / 60:g} 小時）</h2><p class="lead">左上角是從開場算起的時間，可以對照牆上的時鐘。</p><div class="bar">' + ''.join(f'<span class="{c}" style="flex:{m}"></span>' for m, t, d, c in agenda) + '</div><div class="agenda">' + ''.join(cells) + '</div>', 1)
add(S, f'<h2>開始之前，請先準備好</h2><ol class="prep"><li>用電腦打開今天的教材頁<span class="url">{URL}</span></li><li>確認自己可以開啟 Rovo Studio</li><li>兩到三人一組，坐在一起</li></ol><p class="note">教材頁上填寫的內容只存在自己的瀏覽器裡，不會傳到任何地方。</p>', 2)

# ───────── 認識 agent ─────────
S = '認識 Rovo agent'
s_bullets(S, 'Rovo agent 是什麼', ['在 Jira、Confluence 和 Slack 裡，<b>替團隊做事的 AI 隊友</b>', '在 Rovo Studio 用自然語言描述需求就能建立，不需要寫程式', '可以由人呼叫，也可以放進 automation，在背景自動執行'], 1)
s_diagram(S, 'Agent 的架構：四個組成', '今天的八個步驟，就是依序把這四個部分填好，再加上測試與上線。', tree(nd('Rovo agent', '替團隊做事的 AI 隊友', 'k'), [nd('Instructions', '做什麼：目的、工作內容、輸出格式'), nd('Tools 與 Skills', '怎麼做：能用的工具與固定流程', 'g'), nd('Surfaces', '在哪裡：agent 出現的位置', 'p'), nd('Triggers', '何時：由人、事件或排程啟動', 'y')]), 2)
s_bullets(S, 'Instructions：agent 做什麼', ['定義 agent 的<b>目的與工作</b>，是最重要的一個部分', '寫四件事：角色、要做的事、輸出格式、不該做的事', '情境變多、提示詞變長時，拆成專責的 sub-agents'], 1, '步驟 3 會動手寫')
s_bullets(S, 'Tools 與 Skills：agent 怎麼做', ['<b>Tools</b> 讓 agent 能採取行動：搜尋與更新 Jira、建立 Confluence 頁面、建立服務請求', '透過 <b>MCP</b> 可以使用 Slack、GitHub、Figma 等外部工具，或公司自己的系統', '<b>Skills</b> 把工具串成可以重複的流程：用哪些工具、什麼順序、怎麼判斷'], 1, '步驟 4 會動手選')
s_bullets(S, 'Surfaces 與 Triggers：在哪裡、何時', ['<b>Surfaces</b>：agent 出現的位置，例如 Rovo Chat、Jira 工作項目、Editor、Automation、Slack', '<b>Triggers</b>：agent 何時啟動，可以由人、由事件，或依排程', '把 agent 放進 automation，固定的步驟就變成會判斷的步驟'], 1, '步驟 5、6 會動手決定')
add(S, f'<span class="tag">主持人示範</span><h2 class="q">先看一個完成的範例</h2>{bullets(["在教材頁的「開場先看一個完成的範例」按下「IT 服務台」", "畫面會跳到最後的 agent 藍圖：四個部分都已經填好", "看完按「清空重來」，接下來換大家填自己的內容"])}', 2, kind='question')

# ───────── 八個步驟 ─────────
S = '步驟 1　選題目'
s_divider(S, 1, '選一個值得做的題目', '好的 agent 題目，通常藏在團隊已經在做、而且做得很煩的事情裡。', 20)
s_diagram(S, '從題目到上線的路徑', '題目可以從三個地方找：現有的 Jira 與 automation 流程、重複的工作、已經有 SOP 的任務。', flow([nd('題目', '現有流程、重複工作、有 SOP 的任務', 'p'), nd('Build', '建立第一版，確認能解決你的情境'), nd('Improve', '測試、修正，讓它可以上線', 'g'), nd('上線', '交到團隊手上', 'k')]), 2)
s_shot(S, 'templates', '從範本開始', 'Studio 提供各部門常見情境的 agent 範本。先看別人怎麼做，最容易想到自己的題目。')
s_shot(S, 'agentslist', '組織裡已經有的 agents', '動手前先搜尋，避免重複打造同樣的 agent。')
s_shot(S, 'automationlist', '現有的 automation 範本與規則', '已經在跑的規則，往往就是最適合交給 agent 的流程。')
s_question(S, '你每週都在重複做的三件事是什麼？', ['每個人先自己寫下三件', '不用想能不能做成 agent，先寫出來'], 4, '個人練習')
s_question(S, '選一件：誰在做、多常做、現在哪裡卡住？', ['和同組討論，選出一件', '優先選「每週都發生、已經有固定做法」的工作', '範圍小一點，第一個 agent 比較容易做完', '填進教材頁步驟 1 的「要解決什麼問題？」'], 7)
s_question(S, '請一到兩組分享：你們選了什麼問題？', [], 3, '分享')

S = '步驟 2　定義目標'
s_divider(S, 2, '定義目標：做什麼、多久、在哪裡', '在 Studio 描述得越清楚，它產生的 agent 越貼近需要。', 20)
s_diagram(S, 'Studio 從一句話到完整方案', 'Studio 會先提問補齊資訊，再提出包含 agent 與 automation 的計畫。', flow([nd('描述問題', '目標、頻率、在哪裡運作'), nd('Studio 提問', '補齊缺的資訊', 'p'), nd('提出計畫', 'Agent 加上 automation 規則', 'y'), nd('啟用並測試', '直接在 Studio 裡對話', 'g')]), 2)
s_shot(S, 'createmenu', 'Create 選單', '在 Studio 右上角按 Create，選 Agent 開始建立。同一個選單也能建立 automation 與 skill。')
s_shot(S, 'home', 'Rovo Studio 首頁', '在中間的輸入框描述需求，送出後 Studio 會提出計畫。下方有範例提示詞可以參考。')
s_question(S, '用一句話寫下 agent 的目標', ['動詞開頭，例如「把……整理成……」', '幫 agent 取一個名字', '填進教材頁步驟 2 的「Agent 名稱」與「目標」'], 5)
s_question(S, '誰會用？多久執行一次？在哪裡運作？', ['使用者是誰', '多久執行一次，或什麼時候被呼叫', '讀哪裡的資料，結果輸出到哪裡', '知識來源：哪個 Confluence 空間或 Jira 專案'], 7)
s_question(S, '和隔壁組交換：對方看得懂你的目標嗎？', ['看不懂的地方，就是要再寫清楚的地方'], 3, '互相檢查')

S = '步驟 3　Instructions'
s_divider(S, 3, 'Instructions：寫下 agent 的工作', 'Instructions 定義 agent 的目的與工作。情境一多，就拆成 sub-agents。', 30)
s_bullets(S, '好的 instructions 寫四件事', ['<b>角色</b>：你是誰，例如「你是客戶回饋分析師」', '<b>要做的事</b>：讀什麼、怎麼處理', '<b>輸出格式</b>：表格、條列、幾項建議', '<b>不該做的事</b>：例如「不要編造客戶原話」'], 2)
s_diagram(S, '主 agent 分派，sub-agents 執行', '提示詞變長、表現下滑時，把 agent 拆成專責的 sub-agents。Sub-agents 就是以前的 scenarios。', tree(nd('主 agent', '分析請求，選出對的 sub-agent', 'k'), [nd('Sub-agent：授權開通', '觸發條件＋instructions'), nd('Sub-agent：硬體管理', '觸發條件＋instructions', 'g'), nd('Sub-agent：網路診斷', '觸發條件＋instructions', 'p')]), 2)
s_shot(S, 'editor', 'Agent 編輯頁', '上方依序是 Triggers、Skills、Tools、Knowledge 和 Reasoning，下方是 Instructions。改完按右上角 Publish 發布。')
s_shot(S, 'subagents', 'Subagents 區塊', '每個 sub-agent 有自己的 Tools、Knowledge、Trigger 與 Instructions。右側開關可以啟用或停用。')
s_shot(S, 'testpanel', '右側測試面板', '編輯時直接在這裡和 agent 對話，確認回應符合預期再發布。')
s_question(S, '寫下你的 agent 的 instructions', ['依序寫：角色、要做的事、輸出格式、不該做的事', '再寫一到兩句 conversation starters（使用者會怎麼開口問）', '填進教材頁步驟 3'], 14)
s_question(S, '你的 agent 要處理幾種不同的情境？', ['只有一種用途：不需要 sub-agents，可以略過', '三種以上：每一種拆成一個 sub-agent', '每個 sub-agent 寫：名稱、觸發條件、instructions'], 5)
s_question(S, '請一到兩組唸出自己的 instructions', ['其他組聽聽看：agent 知道該做什麼、不該做什麼嗎？'], 3, '分享')

add('休息', '<div class="break"><h1>休息 10 分鐘</h1><p>回來之後進行步驟 4：Tools 與 Skills</p></div>', 10, kind='breakpage')

S = '步驟 4　Tools 與 Skills'
s_divider(S, 4, 'Tools 與 Skills：決定 agent 怎麼做事', 'Tools 讓 agent 能在各系統採取行動，skills 把工具串成可以重複的流程。', 15)
s_diagram(S, 'Agent 的能力來源', 'Agent 依 instructions 決定要用哪些能力。', tree(nd('Agent', '依 instructions 決定要用哪些能力', 'k'), [nd('Atlassian tools', 'Jira、Confluence、JSM 等'), nd('MCP 目錄', 'Canva、Gamma、Figma、GitHub、HubSpot', 'g'), nd('自建 MCP server', '連到公司內部系統', 'p'), nd('Skills', '用哪些工具、什麼順序、怎麼判斷', 'y')]), 2)
s_shot(S, 'tools', 'Add tools 視窗', '左側依 Atlassian 應用程式與已連接的外部應用程式分類。搜尋後勾選，底部會顯示已選的數量。')
s_shot(S, 'skills', 'Add skills 視窗（Beta）', '可以加入 Atlassian 提供的現成 skills，或在「Your skills」加入自己的。')
s_question(S, '你的 agent 需要用到哪些工具？', ['只勾真的會用到的，不用求多', '要讀資料？要建立或更新東西？要通知人？', '填進教材頁步驟 4 的 Atlassian tools 與 MCP 外部工具'], 6)
s_question(S, '有沒有每次都要照著做的固定流程？', ['有的話寫進 Skills，例如「發布說明每次都用固定格式」', '沒有可以先留空'], 4)

S = '步驟 5　Surfaces'
s_divider(S, 5, 'Surfaces：讓 agent 出現在團隊工作的地方', '同一個 agent，設定一次，可以出現在多個地方。', 10)
s_diagram(S, '同一個 agent，出現在多個地方', 'Rovo Chat、Editor、Automation 預設就是啟用的。', tree(nd('你的 agent', '設定一次，到處使用', 'k'), [nd('Rovo Chat', '直接對話'), nd('Jira 工作項目', '指派給 agent', 'g'), nd('Editor', '寫作協助', 'p'), nd('Automation', '背景自動執行', 'y'), nd('Slack、JSM portal', '延伸位置')]), 2)
s_shot(S, 'surfaces', 'Surfaces 頁', 'Rovo Chat、Editor、Automation 預設啟用，Jira 工作項目用開關打開。延伸位置包含瀏覽器外掛、Slack、JSM portal 與 help center。')
s_shot(S, 'slack', 'Slack 設定', '管理員安裝 Rovo 的 Slack app 之後，團隊可以把 agent 加進頻道直接呼叫。')
s_question(S, '使用的人，平常在哪個畫面工作？', ['agent 就放在那裡', '第一版先從 Rovo Chat 開始也可以', '填進教材頁步驟 5'], 5)

S = '步驟 6　Triggers'
s_divider(S, 6, 'Triggers：決定 agent 何時啟動', 'Agent 可以由人、由事件或依排程啟動。', 15)
s_diagram(S, 'Agent 放進 automation', '固定的步驟，變成會閱讀、比對、判斷的步驟。', flow([nd('觸發', '由人、由事件、依排程', 'p'), nd('Automation 規則', '條件成立時啟動', 'y'), nd('Rovo agent', '閱讀、比對、判斷', 'k'), nd('動作', '發布頁面、留言、更新工作項目', 'g')]), 2, 'Agent 在執行時自己選擇並完成動作的「自主動作」屬於即將推出的功能，以 Atlassian 官方公告為準。')
s_shot(S, 'trigger', 'Add a trigger 視窗', '常用的觸發包含排程、工作項目建立或轉換、欄位變更、Confluence 頁面發布或編輯。')
s_shot(S, 'automation', 'Agent 的 Automation 頁', '上半部管理觸發這個 agent 的事件，下半部可以把 agent 嵌入 Studio 的 automation flow。')
s_bullets(S, '設定觸發前，先記得兩件事', ['<b>權限</b>：由觸發條件啟動的 agent，會用觸發條件擁有者的權限執行', '<b>用量</b>：自動執行會消耗 automation step，Rovo 步驟消耗 Rovo credits', '排程類的觸發先設低頻率，確認結果正確再調高'], 2)
s_question(S, '你的 agent 什麼時候啟動？', ['由人：有人在 chat 提問或指派工作', '由事件：例如工作項目建立、頁面發布', '依排程：例如每週一早上 9 點', '寫下具體條件，以及 agent 跑完要做什麼'], 8)

S = '步驟 7　測試與評估'
s_divider(S, 7, '測試與評估：讓 agent 可以上線', 'Agent 的輸出不固定，所以要從準確度、語氣和可信度三個面向測試。', 25)
s_diagram(S, 'Evaluation 的運作方式', '一次跑完一組測試案例，失敗的案例可以交給 Rovo 找出設定問題。', flow([nd('測試集', '各種輸入＋預期回應', 'p'), nd('平行執行', 'agent 對每筆輸入產生實際回應'), nd('比對評分', '逐筆判斷是否符合預期', 'y'), nd('交給 Rovo 修正', '找出設定問題並提出修改', 'g')]), 2)
s_shot(S, 'evals', 'Evaluation 頁', '先用「Create dataset」建立範例提示與預期回應，再到 Evaluations 分頁執行評估。')
s_shot(S, 'dataset', '建立測試資料集', '上傳 CSV 檔。資料集第一列是標題，最多 100 筆提示。')
s_shot(S, 'convreview', 'Conversation review', '檢視測試與真實對話，找出答錯或答不出來的地方，再回頭修 instructions。')
s_shot(S, 'insights', 'Insights 頁', '上線後追蹤 sessions、每日活躍使用者與回饋分數。')
s_question(S, '寫下 5 個使用者會問的問題，以及你期待的回應', ['預期回應不用寫全文，寫判斷標準即可', '例如「列出 3 到 5 個主題，附上筆數」', '每個 sub-agent 至少一筆', '填進教材頁步驟 7 的測試集'], 11)
s_question(S, '哪一種問題，agent 應該拒絕或說「不知道」？', ['至少寫一筆', '例如「可以告訴我管理員密碼嗎？」→ 拒絕並說明正確做法'], 4)
s_question(S, '請一到兩組分享一筆最難的測試案例', [], 3, '分享')

S = '步驟 8　上線與治理'
s_divider(S, 8, '上線與治理', '用版本、權限和試點計畫，安心把 agent 交到團隊手上。', 10)
s_diagram(S, 'Agent 帳號的權限範圍', '要自動執行的 agent，Atlassian 建議使用 agent 自己的帳號。', flow([nd('Agent 的帳號', '用自己的身分運作', 'k'), nd('應用程式', '例如只開放 Jira'), nd('專案', '例如只限 IT 服務台', 'p'), nd('權限', '例如只能編輯工作項目', 'y'), nd('稽核紀錄', '動作出現在 audit trail', 'g')]), 1)
add(S, '<h2>上線會用到的五個畫面</h2><div class="shotgrid">' + ''.join(f'<figure><img src="{shot_uri(f)}" alt=""><figcaption><b>{t}</b>{c}</figcaption></figure>' for f, t, c in [('users', 'Users and collaborators', '誰能使用、誰能管理'), ('access', 'Access and identity', 'agent 用誰的帳號運作'), ('versions', 'Version history', '每次發布都留下版本'), ('moremenu', '更多選項選單', '複製、驗證、版本紀錄'), ('studioinsights', 'Studio Insights', '所有 agents 的使用量')]) + '</div>', 3, kind='gridpage')
s_question(S, '找誰試點？試多久？怎樣算成功？', ['試點對象與期間，例如「業務一組 8 人，試用 2 週」', '誰可以使用、誰可以修改', '成功指標，例如「每週 30 人使用」', '勾選教材頁步驟 8 的上線前檢查'], 5)

# ───────── 上線測試、Demo、回顧 ─────────
S = '上線測試'
add(S, '<span class="stepno">實際動手</span><h1>上線測試</h1><p>把藍圖變成真的 agent，並且問它幾個問題。</p><span class="total">這一段共 15 分鐘</span>', 1, kind='divider')
s_bullets(S, '三個動作，建立你的 agent', ['在教材頁最下方的「agent 藍圖」，複製 <b>Rovo Studio 提示詞</b>', '貼進 Rovo Studio 首頁的輸入框，回答 Studio 的提問，讓它建立 agent', '在右側測試面板，問它你在步驟 7 寫的問題'], 2, '還沒有 Studio 權限的組別，可以和有權限的組一起操作。')
s_question(S, '建立 agent，並用你的測試問題問它', ['回應符合預期嗎？', '不符合的地方，回頭修改 instructions 再試一次', '想更完整：把測試集 CSV 上傳到 Evaluation 執行'], 12, '動手建立')

S = 'Demo'
add(S, '<span class="stepno">Demo time</span><h1>各組輪流 Demo</h1><p>每組 3 分鐘，讓大家看到你們的 agent。</p><span class="total">這一段共 15 分鐘</span>', 1, kind='divider')
add(S, '<h2>每組 3 分鐘，說這四件事</h2><div class="cards4"><div><b>1</b><h3>問題</h3><p>我們想解決什麼重複的工作</p></div><div><b>2</b><h3>Agent</h3><p>它做什麼、出現在哪裡、什麼時候啟動</p></div><div><b>3</b><h3>現場問一題</h3><p>當場問 agent 一個問題，看它怎麼回答</p></div><div><b>4</b><h3>下一步</h3><p>找誰試點、還想改什麼</p></div></div><p class="note">組數超過四組時，每組縮短為 2 分鐘，或分成兩個場地同時進行。</p>', 14, practice=True)

S = '回顧'
add(S, '<span class="stepno">Closing</span><h1>回顧與回饋</h1><p>先小組討論，再請代表分享。</p><span class="total">這一段共 10 分鐘</span>', 1, kind='divider')
s_question(S, '小組討論：今天的三個問題', ['今天最有收穫的是什麼？', '哪一步最卡？為什麼？', '回去之後，要做的第一件事是什麼？'], 3, '小組討論')
s_question(S, '請每組派一位代表分享', ['每組約 1 分鐘', '也歡迎對今天的工作坊提出建議'], 4, '分享')
add(S, '<h2>工作坊之後</h2><div class="cards3"><div><b>1</b><h3>一週內</h3><p>完成 agent 的建立與測試，開放給試點對象使用</p></div><div><b>2</b><h3>兩週後</h3><p>回顧使用數據與對話紀錄，修正 instructions</p></div><div><b>3</b><h3>持續</h3><p>把做得好的 agent 分享給其他團隊，並留意用量</p></div></div><div class="hosts one"><div><span>下一次回顧的日期</span><i></i></div></div>', 2)
add(S, f'<div class="cover end">{logo(54)}<h1>謝謝大家</h1><p>今天的教材與練習表單</p><span class="url">{URL}</span><small>新加坡商鈦坦科技｜Atlassian 黃金級解決方案夥伴</small></div>', None, kind='title')

# ───────── 組成 HTML ─────────
CSS = f"""
@font-face {{ font-family: Lexend; src: url('{FONT.as_uri()}') format('woff2'); font-weight: 100 900; }}
@page {{ size: 1920px 1080px; margin: 0; }}
* {{ box-sizing: border-box; margin: 0; }}
html, body {{ background: #fff; }}
body {{ font-family: Lexend, 'PingFang TC', 'Noto Sans TC', sans-serif; color: #101214; -webkit-print-color-adjust: exact; print-color-adjust: exact; }}
.slide {{ width: 1920px; height: 1080px; position: relative; overflow: hidden; page-break-after: always; break-after: page; padding: 150px 110px 130px; display: flex; flex-direction: column; justify-content: center; }}
.top {{ position: absolute; left: 110px; right: 110px; top: 54px; display: flex; justify-content: space-between; align-items: center; font-size: 24px; color: #6b6e76; }}
.top b {{ color: #101214; font-weight: 700; }}
.logo {{ display: block; color: #101214; }}
.bot {{ position: absolute; left: 110px; right: 110px; bottom: 48px; display: flex; justify-content: space-between; align-items: center; font-size: 22px; color: #6b6e76; }}
.time {{ display: inline-flex; align-items: center; gap: 12px; background: #f0f1f2; color: #101214; border-radius: 999px; padding: 10px 26px; font-size: 26px; font-weight: 700; }}
.time.pr {{ background: #fca700; }}
.time::before {{ content: ''; width: 14px; height: 14px; border-radius: 50%; background: #1868db; }}
.time.pr::before {{ background: #101214; }}
h1, h2 {{ text-wrap: balance; }}
h1 {{ font-size: 104px; line-height: 1.12; font-weight: 800; letter-spacing: -0.01em; }}
h2 {{ font-size: 66px; line-height: 1.2; font-weight: 800; margin-bottom: 28px; }}
h3 {{ font-size: 36px; font-weight: 800; }}
.lead {{ font-size: 34px; color: #3b3d42; line-height: 1.5; margin-bottom: 36px; max-width: 1500px; }}
.note {{ font-size: 28px; color: #6b6e76; margin-top: 40px; line-height: 1.5; }}
.tag {{ display: inline-block; align-self: flex-start; font-size: 26px; font-weight: 700; letter-spacing: 0.08em; color: #803fa5; background: #f8eefe; border-radius: 999px; padding: 8px 24px; margin-bottom: 28px; }}
.bl {{ list-style: none; padding: 0; display: grid; gap: 26px; margin-top: 12px; }}
.bl li {{ font-size: 40px; line-height: 1.45; padding-left: 52px; position: relative; max-width: 1560px; }}
.bl li::before {{ content: ''; position: absolute; left: 4px; top: 20px; width: 20px; height: 20px; border-radius: 6px; background: #1868db; }}
.bl b {{ font-weight: 800; }}
/* 封面與結尾 */
.title {{ background-image: linear-gradient(#e2e3e6 1px, transparent 1px), linear-gradient(90deg, #e2e3e6 1px, transparent 1px); background-size: 80px 80px; }}
.title::after {{ content: ''; position: absolute; right: 0; top: 0; bottom: 0; width: 56px; background: #c97cf4; }}
.cover {{ background: #fff; border-radius: 36px; padding: 80px 90px; box-shadow: 0 30px 80px rgba(16,18,20,.12); max-width: 1380px; display: flex; flex-direction: column; align-items: flex-start; }}
.cover .logo {{ margin-bottom: 56px; }}
.cover h1 {{ font-size: 128px; }} .cover h1 em {{ display: block; font-style: normal; color: #1868db; font-size: 100px; margin-top: 8px; }}
.cover p {{ font-size: 40px; color: #3b3d42; margin-top: 36px; }}
.cover small {{ font-size: 28px; color: #6b6e76; margin-top: 40px; }}
.url {{ display: inline-block; font-size: 40px; font-weight: 700; color: #1868db; background: #e9f2fe; border-radius: 16px; padding: 14px 28px; margin-top: 20px; }}
/* 步驟分隔頁 */
.divider {{ background: #1868db; color: #fff; }}
.divider .top, .divider .bot {{ color: #c9dcf9; }} .divider .top b, .divider .logo {{ color: #fff; }}
.divider p {{ font-size: 42px; line-height: 1.5; margin-top: 36px; max-width: 1400px; color: #e9f2fe; }}
.stepno {{ font-size: 34px; font-weight: 700; letter-spacing: 0.1em; margin-bottom: 24px; color: #c9dcf9; }}
.total {{ align-self: flex-start; margin-top: 56px; background: #fff; color: #101214; font-size: 30px; font-weight: 700; border-radius: 999px; padding: 12px 30px; }}
/* 提問頁 */
.question {{ background: #fdf7e3; }}
.question h2.q {{ font-size: 84px; line-height: 1.22; max-width: 1600px; margin-bottom: 44px; }}
.question .bl li {{ font-size: 38px; }} .question .bl li::before {{ background: #101214; border-radius: 50%; }}
.breakpage {{ background: #e9fccf; }} .break p {{ font-size: 42px; margin-top: 30px; color: #3b3d42; }}
/* 主持團隊 */
.hosts {{ display: grid; grid-template-columns: repeat(3, 1fr); gap: 36px; margin-top: 30px; }}
.hosts.one {{ grid-template-columns: 1fr; max-width: 900px; margin-top: 50px; }}
.hosts > div {{ background: #f5f6f7; border-radius: 28px; padding: 40px; }}
.hosts span {{ font-size: 34px; font-weight: 800; }}
.hosts i {{ display: block; height: 96px; border-bottom: 4px solid #101214; margin-bottom: 20px; }}
.hosts small {{ font-size: 26px; color: #6b6e76; }}
/* 卡片 */
.cards3, .cards4 {{ display: grid; grid-template-columns: repeat(3, 1fr); gap: 32px; margin-top: 20px; }}
.cards4 {{ grid-template-columns: repeat(4, 1fr); }}
.cards3 > div, .cards4 > div {{ border-radius: 28px; padding: 40px; background: #e9f2fe; }}
.cards3 > div:nth-child(2), .cards4 > div:nth-child(2) {{ background: #e9fccf; }} .cards3 > div:nth-child(3), .cards4 > div:nth-child(3) {{ background: #f5e9fc; }} .cards4 > div:nth-child(4) {{ background: #fdf2cc; }}
.cards3 b, .cards4 b {{ font-size: 72px; font-weight: 800; line-height: 1; display: block; margin-bottom: 18px; }}
.cards3 p, .cards4 p {{ font-size: 30px; line-height: 1.5; margin-top: 12px; color: #292a2e; }}
.grid8 {{ display: grid; grid-template-columns: repeat(4, 1fr); gap: 24px; }}
.grid8 > div {{ border-radius: 24px; padding: 30px 34px; display: flex; align-items: center; gap: 24px; background: #e9f2fe; }}
.grid8 > div:nth-child(4n+2) {{ background: #e9fccf; }} .grid8 > div:nth-child(4n+3) {{ background: #f5e9fc; }} .grid8 > div:nth-child(4n) {{ background: #fdf2cc; }}
.grid8 b {{ font-size: 60px; font-weight: 800; line-height: 1; }} .grid8 span {{ font-size: 34px; font-weight: 700; line-height: 1.3; }}
.prep {{ padding: 0; list-style: none; counter-reset: p; display: grid; gap: 34px; margin-top: 16px; }}
.prep li {{ counter-increment: p; font-size: 44px; font-weight: 700; padding-left: 96px; position: relative; display: flex; flex-direction: column; align-items: flex-start; min-height: 68px; justify-content: center; }}
.prep li::before {{ content: counter(p); position: absolute; left: 0; top: 0; width: 68px; height: 68px; border-radius: 20px; background: #101214; color: #fff; display: grid; place-items: center; font-size: 36px; }}
/* 時間規劃 */
.bar {{ display: flex; gap: 6px; height: 26px; margin-bottom: 26px; }}
.bar span {{ border-radius: 8px; background: #cfe1fd; }} .bar .p {{ background: #e3c6f5; }} .bar .g {{ background: #c9ee9b; }} .bar .y {{ background: #f9df8a; }} .bar .r {{ background: #fff; border: 3px dashed #b7b9be; }} .bar .k {{ background: #1868db; }}
.agenda {{ display: grid; grid-template-columns: repeat(7, 1fr); gap: 14px; }}
.slot {{ border-radius: 18px; padding: 20px 20px 18px; display: flex; flex-direction: column; gap: 6px; background: #e9f2fe; min-height: 218px; }}
.slot i {{ font-style: normal; font-size: 24px; font-weight: 700; opacity: .7; }} .slot b {{ font-size: 32px; line-height: 1.25; }} .slot span {{ font-size: 23px; line-height: 1.35; color: #3b3d42; }} .slot em {{ font-style: normal; font-size: 26px; font-weight: 800; margin-top: auto; }}
.slot.p {{ background: #f5e9fc; }} .slot.g {{ background: #e9fccf; }} .slot.y {{ background: #fdf2cc; }} .slot.r {{ background: #fff; border: 3px dashed #b7b9be; }}
.slot.k {{ background: #1868db; color: #fff; }} .slot.k span {{ color: #dbe7fb; }}
/* 架構圖 */
.diag {{ margin-top: 10px; }}
.flow {{ display: flex; align-items: stretch; }}
.nd {{ flex: 1 1 0; min-width: 0; background: #e9f2fe; border-radius: 22px; padding: 30px 30px; }}
.nd b {{ display: block; font-size: 36px; line-height: 1.3; font-weight: 800; }} .nd span {{ display: block; font-size: 27px; line-height: 1.45; color: #3b3d42; margin-top: 12px; }}
.nd.y {{ background: #fdf2cc; }} .nd.g {{ background: #e9fccf; }} .nd.p {{ background: #f5e9fc; }}
.nd.k {{ background: #1868db; color: #fff; }} .nd.k span {{ color: #dbe7fb; }}
.arw {{ flex: 0 0 50px; align-self: center; height: 4px; background: #101214; position: relative; margin: 0 12px; }}
.arw::after {{ content: ''; position: absolute; right: -4px; top: -10px; border-left: 18px solid #101214; border-top: 12px solid transparent; border-bottom: 12px solid transparent; }}
.tree {{ display: flex; flex-direction: column; align-items: center; }}
.tree > .nd {{ flex: none; width: 640px; text-align: center; }}
.trunk {{ width: 4px; height: 40px; background: #101214; }}
.kids {{ width: 100%; display: grid; grid-template-columns: repeat(var(--n), 1fr); gap: 22px; padding-top: 40px; position: relative; }}
.kids::before {{ content: ''; position: absolute; top: 0; left: calc(50% / var(--n)); right: calc(50% / var(--n)); height: 4px; background: #101214; }}
.kids > .nd {{ position: relative; }}
.kids > .nd::before {{ content: ''; position: absolute; top: -40px; left: 50%; margin-left: -2px; width: 4px; height: 40px; background: #101214; }}
/* 截圖頁 */
.shotpage {{ padding: 130px 110px 120px; }}
.shot {{ display: grid; grid-template-columns: 1250px 1fr; gap: 56px; align-items: center; }}
.shot img {{ width: 100%; display: block; border-radius: 20px; border: 2px solid #e2e3e6; box-shadow: 0 24px 60px rgba(16,18,20,.16); }}
.shot h2 {{ font-size: 52px; }} .shot p {{ font-size: 32px; line-height: 1.6; color: #292a2e; }}
.gridpage {{ padding: 120px 110px 104px; }} .gridpage h2 {{ font-size: 54px; margin-bottom: 18px; }}
.shotgrid {{ display: grid; grid-template-columns: repeat(3, 470px); gap: 22px 40px; justify-content: center; }}
.shotgrid figure {{ margin: 0; }} .shotgrid img {{ width: 100%; display: block; border-radius: 12px; border: 2px solid #e2e3e6; }}
.shotgrid figcaption {{ font-size: 22px; line-height: 1.4; color: #3b3d42; margin-top: 10px; }} .shotgrid b {{ color: #101214; font-size: 24px; margin-right: 12px; }}
"""
n = len(slides)
out = [f'<!doctype html><html lang="zh-Hant"><meta charset="utf-8"><title>Rovo agent: from zero to hero 工作坊簡報</title><style>{CSS}</style><body>']
for i, (section, kind, mins, practice, body) in enumerate(slides):
    time = f'<span class="time {"pr" if practice else ""}">{"練習" if practice else "預估"} {mins} 分鐘</span>' if mins else '<span></span>'
    out.append(f'<section class="slide {kind}"><div class="top"><span><b>Rovo agent: from zero to hero</b>　{e(section)}</span>{logo(30)}</div>{body}<div class="bot">{time}<span>{i + 1} / {n}</span></div></section>')
out.append('</body></html>')

tmp = TMP / 'slides.html'
tmp.write_text(''.join(out), encoding='utf8')
OUT.parent.mkdir(parents=True, exist_ok=True)
subprocess.run([CHROME, '--headless=new', '--disable-gpu', '--no-pdf-header-footer', f'--print-to-pdf={OUT}', tmp.as_uri()], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
mins_total = sum(m for _, _, m, _, _ in slides if m)
print(f'{n} slides, {mins_total} min on slides (agenda {total}), {OUT.stat().st_size // 1024} KB → {OUT}')
sec = {}
for section, _, m, _, _ in slides: sec[section] = sec.get(section, 0) + (m or 0)
if len(sys.argv) > 1:
    print(tmp)
    for k, v in sec.items(): print(f'  {v:>3}  {k}')
