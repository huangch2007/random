// ============================================================
//  ⚙️  設定檔 —— 你只需要編輯這一個檔案
// ============================================================
//
//  1) 到 https://console.firebase.google.com/ 建立一個免費專案，
//     開啟 Firestore Database（測試模式），並新增一個「網頁 App」。
//  2) Firebase 會給你一段 firebaseConfig，把下面這一段整個換掉。
//     （詳細圖文步驟請看 README.md）
//
// ------------------------------------------------------------
export const firebaseConfig = {
  apiKey: "AIzaSyB98JW4mDuaniRarqne4I5aie846E9lO8I",
  authDomain: "checkin-e2600.firebaseapp.com",
  projectId: "checkin-e2600",
  storageBucket: "checkin-e2600.firebasestorage.app",
  messagingSenderId: "206928720639",
  appId: "1:206928720639:web:1264a47cfd46ac213192ca",
  measurementId: "G-579GGV8BVQ"
};

// ------------------------------------------------------------
//  一般設定 —— 可自由修改
// ------------------------------------------------------------
export const settings = {
  // 班級名稱（顯示在頁面標題）
  className: "吳曉雯老師的班級",

  // 後台管理密碼（進入 admin.html 需要輸入）
  // ⚠️ 這只是簡單的防護，適合班級內部使用；不要放機密資料。
  adminPassword: "wendy2026",

  // 每天幾點「換成新的一天」重新開始點名（24 小時制）。
  // 6 代表：清晨 6:00 之前都還算「前一天」，6:00 一到就翻新為當天。
  refreshHour: 6,

  // 準時燈號時間界線（24 小時制 "HH:MM"）：
  //   到校時間 < onTimeBefore        → 🟢 綠燈（準時）
  //   onTimeBefore ~ lateAfter 之間  → 🟡 黃燈（快遲到）
  //   到校時間 >= lateAfter          → 🔴 紅燈（遲到）
  onTimeBefore: "07:50",
  lateAfter: "08:00",
};
