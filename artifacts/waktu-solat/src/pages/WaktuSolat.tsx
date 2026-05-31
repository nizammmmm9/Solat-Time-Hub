import React, { useState, useEffect, useRef } from "react";
import { usePrayerTimes, formatUnixTime } from "@/hooks/usePrayerTimes";
import { useSound } from "@/hooks/useSound";
import { useAdhan } from "@/hooks/useAdhan";
import { useTheme } from "@/hooks/useTheme";
import { AppHeader } from "@/components/AppHeader";
import { PageNav } from "@/components/PageNav";
import { ZoneModal } from "@/components/ZoneModal";
import { Toast } from "@/components/Toast";
import { AdhanToast } from "@/components/AdhanToast";
import { ZIKIR_DATABASE } from "@/data/zikir";
import { getZoneInfo } from "@/data/zones";
import { findNearestZone } from "@/data/zoneCoords";

function getDefaultZone() {
  return localStorage.getItem("selected_zone") || "PNG01";
}

type ToastData = { title: string; body: string } | null;

export function WaktuSolat() {
  const [zone, setZone] = useState(getDefaultZone);
  const [modalOpen, setModalOpen] = useState(false);
  const [toast, setToast] = useState<ToastData>(null);
  const [adhanPrayerName, setAdhanPrayerName] = useState<string | null>(null);
  const [zikirIdx, setZikirIdx] = useState(() => Math.floor(Math.random() * ZIKIR_DATABASE.length));
  const [gpsLocating, setGpsLocating] = useState(false);
  const lastZikirRef = useRef(zikirIdx);

  const { isDark, toggleTheme } = useTheme();
  const { soundEnabled, toggleSound } = useSound();
  const { adhanEnabled, isPlaying, toggleAdhan, playAdhan, stopAdhan, testAdhan } = useAdhan();

  const prayer = usePrayerTimes(zone);

  useEffect(() => {
    prayer.setOnPrayerChange((name, zoneCode) => {
      const info = getZoneInfo(zoneCode);
      const loc = info ? info.daerah : zoneCode;
      if (adhanEnabled) {
        playAdhan();
        setAdhanPrayerName(name);
      } else {
        setToast({
          title: "Waktu Solat Bermula",
          body: `Waktu <strong>${name}</strong> telah masuk bagi kawasan <strong>${loc}</strong>.`,
        });
      }
    });
  }, [adhanEnabled]);

  const handleSaveZone = (newZone: string) => {
    setZone(newZone);
    localStorage.setItem("selected_zone", newZone);
  };

  const handleGpsLocate = () => {
    if (!navigator.geolocation) {
      setToast({ title: "GPS Tidak Tersedia", body: "Peranti anda tidak menyokong geolokasi." });
      return;
    }
    setGpsLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        const nearest = findNearestZone(latitude, longitude);
        handleSaveZone(nearest);
        const info = getZoneInfo(nearest);
        setToast({
          title: "Zon Dijumpai 📍",
          body: `Zon ditukar kepada <strong>${nearest}</strong> — ${info ? info.daerah : nearest}.`,
        });
        setGpsLocating(false);
      },
      (err) => {
        setGpsLocating(false);
        if (err.code === err.PERMISSION_DENIED) {
          setToast({ title: "Akses Lokasi Ditolak", body: "Sila benarkan akses lokasi dalam tetapan pelayar anda." });
        } else {
          setToast({ title: "GPS Gagal", body: "Tidak dapat mengesan lokasi. Pastikan GPS diaktifkan." });
        }
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 }
    );
  };

  const handleRefreshZikir = () => {
    let idx: number;
    do {
      idx = Math.floor(Math.random() * ZIKIR_DATABASE.length);
    } while (idx === lastZikirRef.current && ZIKIR_DATABASE.length > 1);
    lastZikirRef.current = idx;
    setZikirIdx(idx);
  };

  const zikir = ZIKIR_DATABASE[zikirIdx];

  const prayers = prayer.todayPrayers
    ? [
        { key: "fajr" as const, name: "Subuh", time: prayer.todayPrayers.fajr, icon: <SubuhIcon /> },
        { key: "syuruk" as const, name: "Syuruk", time: prayer.todayPrayers.syuruk, icon: <SyurukIcon /> },
        { key: "dhuhr" as const, name: "Zohor", time: prayer.todayPrayers.dhuhr, icon: <ZohorIcon /> },
        { key: "asr" as const, name: "Asar", time: prayer.todayPrayers.asr, icon: <AsarIcon /> },
        { key: "maghrib" as const, name: "Maghrib", time: prayer.todayPrayers.maghrib, icon: <MaghribIcon /> },
        { key: "isha" as const, name: "Isyak", time: prayer.todayPrayers.isha, icon: <IsyakIcon /> },
      ]
    : [];

  return (
    <div className="app-container">
      <AppHeader
        isDark={isDark}
        onToggleTheme={toggleTheme}
        soundEnabled={soundEnabled}
        onToggleSound={() => {
          toggleSound();
          if (!soundEnabled) {
            const info = getZoneInfo(zone);
            setToast({
              title: "Notifikasi Diaktifkan",
              body: `Notifikasi suara telah diaktifkan bagi zon <strong>${info ? info.daerah : zone}</strong>.`,
            });
          }
        }}
        onOpenZoneModal={() => setModalOpen(true)}
        adhanEnabled={adhanEnabled}
        onToggleAdhan={() => {
          toggleAdhan();
          setToast({
            title: adhanEnabled ? "Azan Dimatikan" : "Azan Diaktifkan",
            body: adhanEnabled
              ? "Bunyi azan tidak akan dimainkan apabila masuk waktu solat."
              : "Bunyi azan akan dimainkan secara automatik apabila masuk waktu solat.",
          });
        }}
        adhanPlaying={isPlaying}
        onTestAdhan={testAdhan}
        onGpsLocate={handleGpsLocate}
        gpsLocating={gpsLocating}
      />

      <PageNav />

      {/* Hero */}
      <section className="hero-section">
        <div className="hero-overlay" />
        <div className="hero-content">
          <div className="location-container">
            <span className="location-badge">{prayer.zoneCode || zone}</span>
            <h2>{prayer.zoneName}</h2>
            <p>{prayer.stateName}</p>
          </div>

          <div className="countdown-container">
            <p className="countdown-label">{prayer.nextPrayerLabel}</p>
            <div className={`countdown-timer${prayer.countdown === "00:00:00" ? " countdown-zero" : ""}`}>
              {prayer.countdown}
            </div>
            <p className="countdown-sub">{prayer.nextPrayerSub}</p>
          </div>

          <div className="date-container">
            <div className="date-card">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="date-icon">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                <line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/>
                <line x1="3" y1="10" x2="21" y2="10"/>
              </svg>
              <span>{prayer.gregorianDate}</span>
            </div>
            <div className="date-divider" />
            <div className="date-card">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="date-icon">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
              </svg>
              <span>{prayer.hijriDate}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Prayer Times */}
      <main className="prayer-times-section">
        <div className="section-title">
          <h3>Waktu Solat Hari Ini</h3>
          <span className="pulse-indicator" />
        </div>

        {prayer.loading && (
          <div className="loader-container">
            <div className="spinner" />
            <p>Memuatkan jadual waktu solat...</p>
          </div>
        )}

        {!prayer.loading && prayer.error && (
          <div className="error-container">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="error-icon">
              <circle cx="12" cy="12" r="10"/>
              <line x1="12" y1="8" x2="12" y2="12"/>
              <line x1="12" y1="16" x2="12.01" y2="16"/>
            </svg>
            <h4>Sambungan Gagal</h4>
            <p>{prayer.error}</p>
            <button className="btn secondary-btn" onClick={prayer.retry}>Cuba Semula</button>
          </div>
        )}

        {!prayer.loading && !prayer.error && (
          <div className="prayer-grid">
            {prayers.map((p) => {
              const state = prayer.cardStates[p.key] || "waiting";
              const badge = prayer.badgeTexts[p.key] || "Menunggu";
              return (
                <div key={p.key} className={`prayer-card ${state}`}>
                  <div className="prayer-icon-bg">{p.icon}</div>
                  <div className="prayer-info">
                    <span className="prayer-name">{p.name}</span>
                    <span className="prayer-time">{formatUnixTime(p.time)}</span>
                  </div>
                  <span className="status-badge">{badge}</span>
                </div>
              );
            })}
          </div>
        )}
      </main>

      {/* Zikir */}
      <section className="zikir-section">
        <div className="section-title">
          <h3>Zikir &amp; Doa Hari Ini</h3>
          <button
            className="icon-btn"
            aria-label="Zikir Lain"
            style={{ width: 36, height: 36, borderRadius: 10 }}
            onClick={handleRefreshZikir}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ width: 18, height: 18 }}>
              <path d="M23 4v6h-6M1 20v-6h6M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
        <div className="zikir-card">
          <div className="zikir-badge">Zikir/Doa Pilihan</div>
          <p className="zikir-arabic">{zikir.arabic}</p>
          <p className="zikir-transliteration">{zikir.transliteration}</p>
          <p className="zikir-translation">{zikir.translation}</p>
          <div className="zikir-divider" />
          <p className="zikir-benefit">{zikir.benefit}</p>
        </div>
      </section>

      <footer className="app-footer">
        <p>Sumber data rasmi daripada <strong>e-Solat JAKIM</strong>.</p>
        <p className="copyright">&copy; 2026 Aplikasi Waktu Solat Moden. Direka dengan penuh dedikasi.</p>
      </footer>

      <ZoneModal
        isOpen={modalOpen}
        currentZone={zone}
        onClose={() => setModalOpen(false)}
        onSave={handleSaveZone}
      />

      <Toast toast={toast} onClose={() => setToast(null)} />

      <AdhanToast
        prayerName={adhanPrayerName}
        onStop={() => { stopAdhan(); }}
        onClose={() => setAdhanPrayerName(null)}
      />
    </div>
  );
}

function SubuhIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="prayer-icon">
      <path d="M12 2V5M12 19V22M4.22 4.22L6.34 6.34M17.66 17.66L19.78 19.78M1 12H4M20 12H23M4.22 19.78L6.34 17.66M17.66 6.34L19.78 4.22" strokeLinecap="round"/>
      <path d="M12 18C8.68629 18 6 15.3137 6 12C6 8.68629 8.68629 6 12 6V18Z" fill="currentColor" opacity="0.3"/>
    </svg>
  );
}
function SyurukIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="prayer-icon">
      <path d="M12 16V10M12 10L9 13M12 10L15 13M2 20H22" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M17 10C17 7.23858 14.7614 5 12 5C9.23858 5 7 7.23858 7 10H17Z" fill="currentColor" opacity="0.3"/>
    </svg>
  );
}
function ZohorIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="prayer-icon">
      <circle cx="12" cy="12" r="5" fill="currentColor" opacity="0.3"/>
      <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" strokeLinecap="round"/>
    </svg>
  );
}
function AsarIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="prayer-icon">
      <circle cx="12" cy="12" r="5" fill="currentColor" opacity="0.1"/>
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z"/>
      <path d="M12.5 7v5.5l4.5 2.5" strokeLinecap="round"/>
    </svg>
  );
}
function MaghribIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="prayer-icon">
      <path d="M12 5V11M12 11L9 8M12 11L15 8M2 16H22" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M17 16C17 13.2386 14.7614 11 12 11C9.23858 11 7 13.2386 7 16H17Z" fill="currentColor" opacity="0.3"/>
    </svg>
  );
}
function IsyakIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="prayer-icon">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" fill="currentColor" opacity="0.3"/>
      <path d="M19 3v4M17 5h4M11 1v2M10 2h2" strokeLinecap="round"/>
    </svg>
  );
}
