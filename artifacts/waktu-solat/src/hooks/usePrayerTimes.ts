import { useState, useEffect, useRef } from "react";
import { getZoneInfo } from "@/data/zones";
import { MALAY_DAYS, MALAY_MONTHS, HIJRI_MONTHS } from "@/data/constants";

export interface PrayerDay {
  day: number;
  fajr: number;
  syuruk: number;
  dhuhr: number;
  asr: number;
  maghrib: number;
  isha: number;
  hijri?: string;
}

export interface PrayerData {
  zone: string;
  year: number;
  month_number: number;
  prayers: PrayerDay[];
}

export interface PrayerCard {
  key: "fajr" | "syuruk" | "dhuhr" | "asr" | "maghrib" | "isha";
  name: string;
  time: number;
}

export type CardState = "passed" | "next" | "active" | "waiting";

export function formatUnixTime(timestamp: number): string {
  const date = new Date(timestamp * 1000);
  let hours = date.getHours();
  const minutes = String(date.getMinutes()).padStart(2, "0");
  const ampm = hours >= 12 ? "PM" : "AM";
  hours = hours % 12 || 12;
  return `${String(hours).padStart(2, "0")}:${minutes} ${ampm}`;
}

export function usePrayerTimes(zone: string) {
  const [data, setData] = useState<PrayerData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [countdown, setCountdown] = useState("--:--:--");
  const [nextPrayerLabel, setNextPrayerLabel] = useState("Seterusnya");
  const [nextPrayerSub, setNextPrayerSub] = useState("Waktu solat seterusnya...");
  const [cardStates, setCardStates] = useState<Record<string, CardState>>({});
  const [badgeTexts, setBadgeTexts] = useState<Record<string, string>>({});
  const [gregorianDate, setGregorianDate] = useState("--:--:--");
  const [hijriDate, setHijriDate] = useState("--:--:--");
  const [zoneCode, setZoneCode] = useState("");
  const [zoneName, setZoneName] = useState("Memuatkan zon...");
  const [stateName, setStateName] = useState("-");

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const lastActivePrayerKeyRef = useRef<string | null>(null);
  const onPrayerChangeRef = useRef<((name: string, zone: string) => void) | null>(null);

  const setOnPrayerChange = (fn: (name: string, zone: string) => void) => {
    onPrayerChangeRef.current = fn;
  };

  useEffect(() => {
    loadPrayerTimes(zone);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [zone]);

  async function loadPrayerTimes(zoneCode: string) {
    setLoading(true);
    setError(null);

    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const cacheKey = `prayer_times_${zoneCode}_${year}_${month}`;

    const cached = localStorage.getItem(cacheKey);
    if (cached) {
      try {
        const parsed = JSON.parse(cached) as PrayerData;
        setData(parsed);
        displayData(parsed);
        setLoading(false);
        return;
      } catch {
        localStorage.removeItem(cacheKey);
      }
    }

    try {
      const res = await fetch(`https://api.waktusolat.app/v2/solat/${zoneCode}`);
      if (!res.ok) throw new Error(`API error: ${res.status}`);
      const fetched = (await res.json()) as PrayerData;
      localStorage.setItem(cacheKey, JSON.stringify(fetched));
      setData(fetched);
      displayData(fetched);
    } catch (e) {
      setError((e as Error).message || "Gagal menyambung ke pelayan API.");
    } finally {
      setLoading(false);
    }
  }

  function displayData(d: PrayerData) {
    const now = new Date();
    const todayDay = now.getDate();

    const info = getZoneInfo(d.zone);
    if (info) {
      setZoneCode(info.code);
      setZoneName(info.daerah);
      setStateName(info.state.toUpperCase());
    } else {
      setZoneCode(d.zone);
      setZoneName("Zon Pilihan");
      setStateName("-");
    }

    const todayData = d.prayers.find((p) => p.day === todayDay);
    if (!todayData) {
      setError("Data waktu solat untuk hari ini tiada dalam pangkalan data.");
      return;
    }

    const greg = new Date(d.year, d.month_number - 1, todayDay);
    const dayName = MALAY_DAYS[greg.getDay()];
    const monthName = MALAY_MONTHS[greg.getMonth()];
    setGregorianDate(`${dayName}, ${todayDay} ${monthName} ${d.year}`);

    if (todayData.hijri) {
      const parts = todayData.hijri.split("-");
      const hYear = parts[0];
      const hMonth = parseInt(parts[1], 10);
      const hDay = parseInt(parts[2], 10);
      setHijriDate(`${hDay} ${HIJRI_MONTHS[hMonth - 1]} ${hYear}H`);
    }

    const tomorrowData = d.prayers.find((p) => p.day === todayDay + 1);

    if (intervalRef.current) clearInterval(intervalRef.current);

    const tick = () => {
      const currentUnix = Math.floor(Date.now() / 1000);
      const prayers: PrayerCard[] = [
        { name: "Subuh", key: "fajr", time: todayData.fajr },
        { name: "Syuruk", key: "syuruk", time: todayData.syuruk },
        { name: "Zohor", key: "dhuhr", time: todayData.dhuhr },
        { name: "Asar", key: "asr", time: todayData.asr },
        { name: "Maghrib", key: "maghrib", time: todayData.maghrib },
        { name: "Isyak", key: "isha", time: todayData.isha },
      ];

      const tomorrowFajr = tomorrowData ? tomorrowData.fajr : todayData.fajr + 86400;
      const events = [
        ...prayers.map((p) => ({ ...p, isTomorrow: false })),
        { name: "Subuh", key: "fajr" as const, time: tomorrowFajr, isTomorrow: true },
      ];

      let nextIdx = events.findIndex((e) => e.time > currentUnix);
      let activeEvent: (typeof events)[0] | null = null;
      let nextEvent: (typeof events)[0];

      if (nextIdx === -1) {
        nextEvent = events[0];
        activeEvent = events[events.length - 1];
      } else if (nextIdx === 0) {
        nextEvent = events[0];
        activeEvent = null;
      } else {
        nextEvent = events[nextIdx];
        activeEvent = events[nextIdx - 1];
      }

      if (activeEvent) {
        const key = `${activeEvent.key}_${activeEvent.isTomorrow ? "tomorrow" : "today"}`;
        if (lastActivePrayerKeyRef.current === null) {
          lastActivePrayerKeyRef.current = key;
        } else if (lastActivePrayerKeyRef.current !== key) {
          onPrayerChangeRef.current?.(activeEvent.name, d.zone);
          lastActivePrayerKeyRef.current = key;
        }
      }

      let diff = nextEvent.time - currentUnix;
      if (diff < 0) diff = 0;
      const hrs = Math.floor(diff / 3600);
      const mins = Math.floor((diff % 3600) / 60);
      const secs = diff % 60;
      setCountdown(
        `${String(hrs).padStart(2, "0")}:${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`
      );
      setNextPrayerLabel(`Masa Ke ${nextEvent.name}`);
      setNextPrayerSub(
        `${nextEvent.name} pada ${formatUnixTime(nextEvent.time)}${nextEvent.isTomorrow ? " (Esok)" : ""}`
      );

      const newStates: Record<string, CardState> = {};
      const newBadges: Record<string, string> = {};
      prayers.forEach((p) => {
        if (p.time < currentUnix) {
          newStates[p.key] = "passed";
          newBadges[p.key] = "Selesai";
        } else {
          newStates[p.key] = "waiting";
          newBadges[p.key] = "Menunggu";
        }
      });

      if (activeEvent && !activeEvent.isTomorrow) {
        newStates[activeEvent.key] = "active";
        newBadges[activeEvent.key] = "Aktif";
      }
      if (nextEvent && !nextEvent.isTomorrow) {
        newStates[nextEvent.key] = "next";
        newBadges[nextEvent.key] = "Seterusnya";
      } else if (nextEvent && nextEvent.isTomorrow) {
        newBadges[nextEvent.key] = "Esok";
      }

      setCardStates(newStates);
      setBadgeTexts(newBadges);
    };

    tick();
    intervalRef.current = setInterval(tick, 1000);
  }

  const todayPrayers = data
    ? data.prayers.find((p) => p.day === new Date().getDate())
    : null;

  return {
    loading,
    error,
    todayPrayers,
    countdown,
    nextPrayerLabel,
    nextPrayerSub,
    cardStates,
    badgeTexts,
    gregorianDate,
    hijriDate,
    zoneCode,
    zoneName,
    stateName,
    retry: () => loadPrayerTimes(zone),
    setOnPrayerChange,
  };
}
