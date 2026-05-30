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
  return new Date().toLocaleDateString("sv-SE"); // YYYY-MM-DD in local TZ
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

/** Public helper — get done count for any YYYY-MM-DD date string */
export function getDoneCountForDate(dateStr: string): number {
  const log = getStoredLog(dateStr);
  return TRACKED_PRAYERS.filter((p) => log[p] === "done").length;
}

function emptyLog(): DayLog {
  return { fajr: null, dhuhr: null, asr: null, maghrib: null, isha: null };
}

function saveLog(key: string, log: DayLog) {
  localStorage.setItem(`prayer_log_${key}`, JSON.stringify(log));
}

function nextStatus(s: PrayerStatus): PrayerStatus {
  if (s === null) return "done";
  if (s === "done") return "missed";
  return null;
}

export interface WeekDay {
  key: string;
  label: string;       // e.g. "Sn"
  dayNum: number;      // day of month
  isToday: boolean;
  log: DayLog;
  doneCount: number;
}

export interface PrayerLogStats {
  streak: number;
  bestStreak: number;
  weekCompletion: number; // 0-100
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
      const offset = i - 6; // -6 to 0 (today = 0)
      const key = dateKey(offset);
      const d = new Date();
      d.setDate(d.getDate() + offset);
      const log = i === 6 ? today : getStoredLog(key);
      const doneCount = TRACKED_PRAYERS.filter(p => log[p] === "done").length;
      return {
        key,
        label: shortDays[d.getDay()],
        dayNum: d.getDate(),
        isToday: offset === 0,
        log,
        doneCount,
      };
    });
  }, [today]);

  const stats: PrayerLogStats = useMemo(() => {
    // Current streak — count consecutive days (going back) with all 5 done
    let streak = 0;
    let bestStreak = 0;
    let tempStreak = 0;
    for (let offset = 0; offset >= -30; offset--) {
      const key = dateKey(offset);
      const log = offset === 0 ? today : getStoredLog(key);
      const done = TRACKED_PRAYERS.filter(p => log[p] === "done").length;
      const allDone = done === TRACKED_PRAYERS.length;
      if (allDone) {
        if (tempStreak === 0 || offset === 0 || streak === tempStreak) {
          tempStreak++;
          streak = tempStreak;
        }
        bestStreak = Math.max(bestStreak, tempStreak);
      } else {
        if (offset === 0) tempStreak = 0;
        else { bestStreak = Math.max(bestStreak, tempStreak); tempStreak = 0; }
      }
    }

    // Recompute streak cleanly
    streak = 0;
    for (let offset = 0; offset >= -30; offset--) {
      const key = dateKey(offset);
      const log = offset === 0 ? today : getStoredLog(key);
      const allDone = TRACKED_PRAYERS.every(p => log[p] === "done");
      if (allDone) streak++;
      else if (offset < 0) break;
    }

    // Best streak (last 30 days)
    bestStreak = 0;
    let cur = 0;
    for (let offset = -29; offset <= 0; offset++) {
      const key = dateKey(offset);
      const log = offset === 0 ? today : getStoredLog(key);
      const allDone = TRACKED_PRAYERS.every(p => log[p] === "done");
      if (allDone) { cur++; bestStreak = Math.max(bestStreak, cur); }
      else cur = 0;
    }

    // Week completion (last 7 days, only prayers marked either done or missed count)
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
