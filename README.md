# Prototype Flowchart｜用原型效果圖設計操作流程

`$prototype-flowchart` 是一套用於網站、App 和管理後台的 Codex Skill。先比較使用者會看到的畫面，再沿着畫面上的按鈕、選單和分頁，建立可切換版本的互動網頁流程圖。

例如，場地預約首頁應該讓人直接選時段，還是先瀏覽場地？打開範本，切換首頁的 **v1** 和 **v2**，就能比較兩種設計需要的步驟。

```text
v1  首頁 ── 立即預約 ──→ 預約時段

v2  首頁 ─┬─ 瀏覽場地 ──→ 場地一覽 ── 選取場地 ──→ 預約時段
          └─ 我的預約 ──→ 預約紀錄 ── 再預約 ────→ 預約時段
```

## 設計理念

1. **先看畫面。** 用相同的裝置尺寸、文案和資料比較幾款原型。看看哪個入口最容易找到，哪些資訊可以留到下一頁。
2. **保留喜歡的細節。** 可以把 A 稿的日期分頁和 B 稿的活動卡結合，再看一輪效果。候選稿留在探索區，選定後才加入正式流程圖。
3. **沿着操作設計下一頁。** 用畫面上的按鈕原文標示路徑，檢查下一頁是否保留使用者剛才的選擇。尚未設計的入口列為「規劃分支」。
4. **讓舊路徑可以重看。** 設計代號和版本號分開管理。例如第 5 款候選稿首次獲採用，仍是該頁的 v1。換回舊版時，該頁的圖片、原型連結和分支會一起切換，其他頁面保留各自的版本選擇。

版本按頁管理。如需重現某次發布的整個網站，請另外記錄當時每一頁採用的版本號。

## 安裝到 Codex

### 方法一 · 在 Codex 對話中安裝

複製以下指令到 Codex。倉庫若設有存取限制，請先確認你的 GitHub 帳戶有讀取權限。

```text
請使用 $skill-installer 安裝以下 GitHub 子目錄中的 Skill，供我的所有專案使用。
https://github.com/ilearner-garyman925/web-development-flow-chart-skill/tree/main/prototype-flowchart
```

### 方法二 · 手動安裝

1. [下載 ZIP](https://github.com/ilearner-garyman925/web-development-flow-chart-skill/archive/refs/heads/main.zip) 並解壓縮。
2. 找到直接包含 `SKILL.md`、`agents/` 和 `assets/` 的 **`prototype-flowchart`** 資料夾。將整個資料夾複製到下列其中一個位置。若已有同名技能，先確認是否需要更新。

| 使用範圍 | 安裝後的檔案位置 |
| --- | --- |
| 所有專案 · Windows | `%USERPROFILE%\.agents\skills\prototype-flowchart\SKILL.md` |
| 所有專案 · macOS / Linux | `~/.agents/skills/prototype-flowchart/SKILL.md` |
| 僅目前專案 | `<專案根目錄>/.agents/skills/prototype-flowchart/SKILL.md` |

在 Codex 輸入 `$prototype-flowchart`，確認可以選到這套技能。若未出現，先檢查是否多複製了一層 ZIP 外層目錄，再重新啟動 Codex。詳見 [OpenAI 的 Skills 說明](https://learn.chatgpt.com/docs/build-skills)。

## 使用例子

以下三段提示可以在同一個專案中依次使用。設計代號請換成實際選定的方案。已有原型圖時，也可以直接從第二步開始。

### 1. 探索首頁方向

> 使用 `$prototype-flowchart` 設計英文學習平台的學生首頁。學生登入後要能找到今天的課堂和上次未完成的練習。請用相同的課程資料，分別以日期分頁、學習路線和活動卡製作三款效果圖，並排展示，讓我先比較入口是否清楚。

### 2. 把選定的畫面串成流程

> 使用 `$prototype-flowchart`，採用 B 稿作為首頁 v1。把我附上的課堂頁和練習頁放入流程圖，分別連到「進入課堂」和「繼續練習」。兩頁都要能返回首頁。「學習紀錄」暫列為規劃分支。請提供可以直接開啟的網頁。

### 3. 加入中介頁，保留舊路徑

> 使用 `$prototype-flowchart`，將我附上的新版首頁設為 v2。點擊「我的練習」後，先進入練習清單，再選擇「繼續練習」。保留 v1 直接進入練習頁的路徑。請切換兩版測試，確認 v1 不會顯示新增的清單頁。

## 試用離線範本

下載並解壓縮倉庫後，用瀏覽器開啟 [prototype-flowchart/assets/flow-chart/index.html](prototype-flowchart/assets/flow-chart/index.html)。請保留同一目錄下的 [flow.js](prototype-flowchart/assets/flow-chart/flow.js)。範本可離線使用，無需安裝套件或啟動伺服器。

- **試走路徑**　切換首頁版本，篩選「預約時段」，再按「還原採用版本」回到預設設計。
- **查看待辦**　首頁 v2 按「規劃分支」可看到「候補通知」。
- **查看效果圖**　內建場地預約示例只提供路徑和圖片位置。加入實際圖片後，可點擊放大，用左右方向鍵切換版本，按 Esc 關閉。

建立新專案時，請把整個 `flow-chart/` 資料夾複製到專案內，在副本中更新圖片和路徑。已有流程圖時，請讓 Codex 沿用現有資料，保留歷史版本。完整工作流程見 [SKILL.md](prototype-flowchart/SKILL.md)。
