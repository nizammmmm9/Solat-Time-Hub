import { useState, useCallback, useMemo } from "react";
import { AMALAN_LIST } from "@/data/amalan";

export type AmalanLog = Record<string, boolean>;

function todayKey(): string {
  return new Date().toLocaleDateString("sv-SE");
}

function getStoredAmalan(key: string): AmalanLog {
  try {
    const raw = localStorage.getItem(`amalan_log_${key}`);
    if (raw) return JSON.parse(raw);
  } catch {}
  return {};
}

function saveAmalan(key: string, log: AmalanLog) {
  localStorage.setItem(`amalan_log_${key}`, JSON.stringify(log));
}

export function useAmalan() {
  const [log, setLog] = useState<AmalanLog>(() => getStoredAmalan(todayKey()));

  const toggle = useCallback((id: string) => {
    const key = todayKey();
    const current = getStoredAmalan(key);
    const updated = { ...current, [id]: !current[id] };
    saveAmalan(key, updated);
    setLog(updated);
  }, []);

  const stats = useMemo(() => {
    const total = AMALAN_LIST.length;
    const done = AMALAN_LIST.filter(a => log[a.id]).length;
    const pct = total > 0 ? Math.round((done / total) * 100) : 0;
    return { total, done, pct };
  }, [log]);

  return { log, toggle, stats };
}
