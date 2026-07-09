# 台灣繁體中文｜每日點名系統

一套可放在 **GitHub Pages** 的點名系統，後端用免費的 **Firebase Firestore** 雲端資料庫。

- 📋 `index.html`：每日點名主頁面（老師點名用，即時同步）
- ⚙️ `admin.html`：後台管理（密碼保護，管理學生、修改任一天紀錄、匯出 CSV）
- 🕕 每天清晨 6:00 自動翻新為新的一天（時間可調）
- ☁️ 資料存雲端，手機、平板、電腦即時同步

---

## 一、為什麼需要 Firebase？

GitHub Pages 只能放「靜態網頁」，沒辦法自己存資料。所以我們用 Google 免費的
**Firebase Firestore** 當後端資料庫——你只要建立一次、把設定貼進 `firebase-config.js`，
之後所有點名資料都會自動存到雲端。免費額度對一個班級來說綽綽有餘。

---

## 二、Firebase 設定步驟（約 5 分鐘，只需做一次）

1. 用 Google 帳號登入 <https://console.firebase.google.com/>，點 **「建立專案 / Add project」**。
   - 取個名字（例如 `wendy-checkin`），一路按下一步，Analytics 可關閉。

2. 建立 **Firestore 資料庫**：
   - 左側選單 → **Build → Firestore Database → 建立資料庫 (Create database)**。
   - 位置選 `asia-east1`（台灣附近）。
   - 模式先選 **「以測試模式開始 (Start in test mode)」**（稍後再設安全規則）。

3. 建立 **網頁 App**，取得設定：
   - 專案首頁 → 點 **`</>`（Web）** 圖示 → 取個暱稱 → 註冊 App。
   - 會看到一段 `const firebaseConfig = { ... }`，**把整段複製起來**。

4. 貼進本專案的 `firebase-config.js`：
   - 打開 `firebase-config.js`，把 `firebaseConfig` 那一段整個換成你複製的內容。
   - 順便修改下面的 `className`（班級名稱）與 `adminPassword`（後台密碼）。

完成！打開 `index.html` 就能用了。

---

## 三、部署到 GitHub Pages

1. 把這個資料夾裡的所有檔案（`index.html`、`admin.html`、`common.js`、
   `firebase-config.js`、`styles.css`）上傳到你的 GitHub 儲存庫。
2. Repo → **Settings → Pages** → Source 選 `main` 分支 → 存檔。
3. 稍等一分鐘，網址會像：
   `https://你的帳號.github.io/儲存庫名/index.html`
   （若放在 `wendy/` 資料夾下，就是 `.../wendy/index.html`）

> 進後台：在網址後面加 `/admin.html`，輸入你設定的密碼即可。

---

## 四、建議的 Firestore 安全規則

測試模式 30 天後會自動鎖住讀寫。到期前，請到
**Firestore Database → 規則 (Rules)** 貼上下面規則並發布。

這組規則允許任何人讀寫 `students` 與 `attendance`（適合班級內部、不含機密的情況）：

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /students/{doc}   { allow read, write: if true; }
    match /attendance/{doc} { allow read, write: if true; }
  }
}
```

> ⚠️ **安全性說明**：`admin.html` 的密碼只是前端的簡單防護，擋一般人而已；
> 懂技術的人仍可直接讀寫資料庫。若你需要真正的權限控管，請改用
> **Firebase Authentication**，並把上面的 `if true` 換成 `if request.auth != null`。
> 對一般班級點名用途，上面的設定已經足夠。

---

## 五、資料結構（供進階者參考）

Firestore 內會有兩個 collection：

- **`students`**：每位學生一份文件
  `{ name: "王小明", seatNo: 1, active: true, createdAt }`
- **`attendance`**：每天一份文件，文件 ID 是日期 `YYYY-MM-DD`
  ```
  {
    date: "2026-07-09",
    records: {
      <studentId>: { status: "present", time: "08:03", note: "", updatedAt }
    }
  }
  ```
  `status` 可為 `present`（出席）、`late`（遲到）、`leave`（請假）、`absent`（缺席）。

---

## 六、常用操作

| 想做的事 | 怎麼做 |
|---|---|
| 新增/刪除學生 | 後台 → 👥 學生管理 |
| 一次匯入整班名單 | 學生管理 → 「批次匯入名單」，每行 `座號,姓名` |
| 修改昨天/上週的點名 | 後台 → 📅 出缺席紀錄 → 選日期 |
| 匯出成績給家長/存檔 | 後台 → 📤 統計匯出 → 選區間 → 下載 CSV |
| 改班級名稱、密碼、翻新時間 | 編輯 `firebase-config.js` |

---

有問題可再回來調整設定檔即可，網頁本身不用改。祝點名順利 🎉
