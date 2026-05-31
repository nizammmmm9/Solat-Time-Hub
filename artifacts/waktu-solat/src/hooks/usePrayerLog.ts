import { useState, useCallback, useMemo } from "react";

export const TRACKED_PRAYERS = ["fajr", "dhuhr", "asr", "maghrib", "isha"] as const;
export type TrackedPrayer = typeof TRACKED_PRAYERS[number];
export type PrayerStatus = "done" | "missed" | null;
export type DayLog = Record<TrackedPrayer, PrayerStatus>;

export const PRAYER_LABELS: Record<TrackedPrayer, string> = {
  fajr: "Subuh",
  dhuhr: "Zohor",
  asr: "Asar",
  maghrib: "Maghrib",
  isha: "Isyak",
};

export const PRAYER_ICONS: Record<TrackedPrayer, string> = {
  fajr: "🌙",
  dhuhr: "☀️",
  asr: "🌤",
  maghrib: "🌅",
  isha: "⭐",
};

function todayKey(): string {
  return new Date().toLocaleDateString("sv-SE");
}

function dateKey(offsetDays: number): string {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return d.toLocaleDateString("sv-SE");
}

function getStoredLog(key: string): DayLog {
  try {
    const raw = localStorage.getItem(`prayer_log_${key}`);
    if (raw) return { ...emptyLog(), ...JSON.parse(raw) };
  } catch {}
  return emptyLog();
}

export function getDoneCountForDate(dateStr: string): number {
  const log = getStoredLog(dateStr);
  return TRACKED_PRAYERS.filter(p => log[p] === "done").length;
}

function emptyLog(): DayLog {
  return { fajr: null, dhuhr: null, asr: null, maghrib: null, isha: null };
}

function saveLog(key: string, log: DayLog) {
  localStorage.setItem(`prayer_log_${key}`, JSON.stringify(log));
}

// Simple binary toggle: null → done → null
function nextStatus(s: PrayerStatus): PrayerStatus {
  return s === "done" ? null : "done";
}

export interface WeekDay {
  key: string;
  label: string;
  dayNum: number;
  isToday: boolean;
  log: DayLog;
  doneCount: number;
}

export interface PrayerLogStats {
  streak: number;
  bestStreak: number;
  weekCompletion: number;
  todayDone: number;
}

export function usePrayerLog() {
  const [today, setToday] = useState<DayLog>(() => getStoredLog(todayKey()));
  const [, forceUpdate] = useState(0);

  const toggle = useCallback((prayer: TrackedPrayer) => {
    const key = todayKey();
    const current = getStoredLog(key);
    const updated = { ...current, [prayer]: nextStatus(current[prayer]) };
    saveLog(key, updated);
    setToday(updated);
  }, []);

  const weekDays: WeekDay[] = useMemo(() => {
    const shortDays = ["Ah", "Is", "Sl", "Rb", "Km", "Ju", "Sa"];
    return Array.from({ length: 7 }, (_, i) => {
      const offset = i - 6;
      const key = dateKey(offset);
      const d = new Date();
      d.setDate(d.getDate() + offset);
      const log = i === 6 ? today : getStoredLog(key);
      const doneCount = TRACKED_PRAYERS.filter(p => log[p] === "done").length;
      return { key, label: shortDays[d.getDay()], dayNum: d.getDate(), isToday: offset === 0, log, doneCount };
    });
  }, [today]);

  const stats: PrayerLogStats = useMemo(() => {
    let streak = 0;
    for (let offset = 0; offset >= -30; offset--) {
      const key = dateKey(offset);
      const log = offset === 0 ? today : getStoredLog(key);
      const allDone = TRACKED_PRAYERS.every(p => log[p] === "done");
      if (allDone) streak++;
      else if (offset < 0) break;
    }

    let bestStreak = 0, cur = 0;
    for (let offset = -29; offset <= 0; offset++) {
      const key = dateKey(offset);
      const log = offset === 0 ? today : getStoredLog(key);
      const allDone = TRACKED_PRAYERS.every(p => log[p] === "done");
      if (allDone) { cur++; bestStreak = Math.max(bestStreak, cur); } else cur = 0;
    }

    let totalSlots = 0, doneSlots = 0;
    for (let offset = -6; offset <= 0; offset++) {
      const key = dateKey(offset);
      const log = offset === 0 ? today : getStoredLog(key);
      TRACKED_PRAYERS.forEach(p => {
        if (log[p] !== null) { totalSlots++; if (log[p] === "done") doneSlots++; }
      });
    }
    const weekCompletion = totalSlots > 0 ? Math.round((doneSlots / totalSlots) * 100) : 0;
    const todayDone = TRACKED_PRAYERS.filter(p => today[p] === "done").length;
    return { streak, bestStreak, weekCompletion, todayDone };
  }, [today]);

  return { today, toggle, weekDays, stats };
}
