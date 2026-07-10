// ============================================================
//  共用邏輯與常數（index.html 與 admin.html 共同使用）
// ============================================================
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { firebaseConfig, settings } from "./firebase-config.js";

// 初始化 Firebase（兩個頁面都會呼叫這裡）
export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export { settings };

// ------------------------------------------------------------
//  出缺席狀態定義
// ------------------------------------------------------------
export const STATUSES = {
  present: { key: "present", label: "出席", short: "出", color: "#16a34a" },
  late:    { key: "late",    label: "遲到", short: "遲", color: "#d97706" },
  leave:   { key: "leave",   label: "請假", short: "假", color: "#2563eb" },
  absent:  { key: "absent",  label: "缺席", short: "缺", color: "#dc2626" },
};
export const UNMARKED = { key: "unmarked", label: "未點名", short: "—", color: "#94a3b8" };
export const STATUS_ORDER = ["present", "late", "leave", "absent"];

export function statusInfo(key) {
  return STATUSES[key] || UNMARKED;
}

// ------------------------------------------------------------
//  準時燈號（依到校時間判斷 紅／黃／綠燈）
// ------------------------------------------------------------
export const punctuality = {
  onTimeBefore: settings.onTimeBefore || "07:50",
  lateAfter: settings.lateAfter || "08:00",
};

export const TIERS = {
  green:  { key: "green",  label: "準時",   light: "🟢", color: "#16a34a" },
  yellow: { key: "yellow", label: "快遲到", light: "🟡", color: "#eab308" },
  red:    { key: "red",    label: "遲到",   light: "🔴", color: "#dc2626" },
};

// 傳入 "HH:MM" 到校時間，回傳 "green" / "yellow" / "red"；無時間則回傳 null。
// （"HH:MM" 皆補零，字串比較即等同時間比較）
export function punctualityTier(time) {
  if (!time) return null;
  if (time < punctuality.onTimeBefore) return "green";
  if (time < punctuality.lateAfter) return "yellow";
  return "red";
}

export function tierInfo(time) {
  const t = punctualityTier(time);
  return t ? TIERS[t] : null;
}

// ------------------------------------------------------------
//  日期 / 時間工具
// ------------------------------------------------------------
export const pad = (n) => String(n).padStart(2, "0");

// 依「早上幾點翻新」規則，計算目前這一場點名屬於哪一天（回傳 "YYYY-MM-DD"）
export function getRollCallDate(refreshHour = settings.refreshHour, now = new Date()) {
  const d = new Date(now);
  if (d.getHours() < refreshHour) d.setDate(d.getDate() - 1);
  return dateKey(d);
}

export function dateKey(d) {
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

export function nowTime(now = new Date()) {
  return `${pad(now.getHours())}:${pad(now.getMinutes())}`;
}

const WEEKDAYS = ["日", "一", "二", "三", "四", "五", "六"];

export function formatDateHuman(key) {
  const [y, m, d] = key.split("-").map(Number);
  const wd = WEEKDAYS[new Date(y, m - 1, d).getDay()];
  return `${y} 年 ${m} 月 ${d} 日（週${wd}）`;
}

export function formatDateShort(key) {
  const [y, m, d] = key.split("-").map(Number);
  const wd = WEEKDAYS[new Date(y, m - 1, d).getDay()];
  return `${m}/${d}（${wd}）`;
}
