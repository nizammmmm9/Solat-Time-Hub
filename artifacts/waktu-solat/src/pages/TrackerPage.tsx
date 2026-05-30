import React, { useState } from "react";
import { useTheme } from "@/hooks/useTheme";
import { AppHeader } from "@/components/AppHeader";
import { PageNav } from "@/components/PageNav";
import { MonthHeatmap } from "@/components/MonthHeatmap";
import {
  usePrayerLog,
  TRACKED_PRAYERS,
  PRAYER_LABELS,
  PRAYER_ICONS,
  type TrackedPrayer,
  type PrayerStatus,
} from "@/hooks/usePrayerLog";

function StatusIcon({ status }: { status: PrayerStatus }) {
  if (status === "done") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="tracker-status-svg done">
        <polyline points="20 6 9 17 4 12"/>
      </svg>
    );
  }
  if (status === "missed") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="tracker-status-svg missed">
        <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
      </svg>
    );
  }
  return <span className="tracker-status-svg pending">○</span>;
}

function DotStatus({ status }: { status: PrayerStatus }) {
  return (
    <div
      className={`week-dot ${status === "done" ? "dot-done" : status === "missed" ? "dot-missed" : "dot-pending"}`}
      title={status ?? "belum"}
    />
  );
}

export function TrackerPage() {
  const { isDark, toggleTheme } = useTheme();
  const { today, toggle, weekDays, stats } = usePrayerLog();

  const [heatmapVersion, setHeatmapVersion] = useState(0);

  const todayDone = stats.todayDone;
  const totalPrayers = TRACKED_PRAYERS.length;
  const progressPct = Math.round((todayDone / totalPrayers) * 100);

  const handleToggle = (prayer: TrackedPrayer) => {
    toggle(prayer);
    setHeatmapVersion(v => v + 1);
  };

  return (
    <div className="app-container">
      <AppHeader
        isDark={isDark}
        onToggleTheme={toggleTheme}
        soundEnabled={false}
        onToggleSound={() => {}}
        onOpenZoneModal={() => {}}
        isDoaPage
      />
      <PageNav />

      {/* Hero */}
      <section className="sahabat-hero tracker-hero">
        <div className="sahabat-hero-content">
          <div className="sahabat-hero-badge">Amal Harian</div>
          <h2>Rekod Solat</h2>
          <p>Jejaki dan pantau konsistensi solat harian anda. Setiap rekod adalah motivasi untuk hari esok.</p>
        </div>
      </section>

      <div className="tracker-wrapper">

        {/* Stats row */}
        <div className="tracker-stats-row">
          <div className="tracker-stat-card">
            <div className="tracker-stat-icon streak-icon">🔥</div>
            <div className="tracker-stat-body">
              <span className="tracker-stat-value">{stats.streak}</span>
              <span className="tracker-stat-label">Hari Streak</span>
            </div>
          </div>
          <div className="tracker-stat-card">
            <div className="tracker-stat-icon">🏆</div>
            <div className="tracker-stat-body">
              <span className="tracker-stat-value">{stats.bestStreak}</span>
              <span className="tracker-stat-label">Terbaik</span>
            </div>
          </div>
          <div className="tracker-stat-card">
            <div className="tracker-stat-icon">📊</div>
            <div className="tracker-stat-body">
              <span className="tracker-stat-value">{stats.weekCompletion}%</span>
              <span className="tracker-stat-label">Minggu Ini</span>
            </div>
          </div>
          <div className="tracker-stat-card">
            <div className="tracker-stat-icon">✅</div>
            <div className="tracker-stat-body">
              <span className="tracker-stat-value">{todayDone}/{totalPrayers}</span>
              <span className="tracker-stat-label">Hari Ini</span>
            </div>
          </div>
        </div>

        {/* Today's prayer tracker */}
        <section className="tracker-section">
          <div className="tracker-section-header">
            <h3>Solat Hari Ini</h3>
            <div className="tracker-progress-pill">
              <div className="tracker-progress-bar" style={{ width: `${progressPct}%` }} />
              <span className="tracker-progress-label">{progressPct}%</span>
            </div>
          </div>
          <div className="tracker-hint">Ketik sekali = Selesai · Ketik dua kali = Terlepas · Ketik tiga kali = Kosongkan</div>
          <div className="today-prayers-grid">
            {TRACKED_PRAYERS.map((prayer) => {
              const status = today[prayer];
              return (
                <button
                  key={prayer}
                  className={`today-prayer-btn status-${status ?? "pending"}`}
                  onClick={() => handleToggle(prayer as TrackedPrayer)}
                  aria-label={`${PRAYER_LABELS[prayer]} — ${status ?? "belum ditanda"}`}
                >
                  <span className="today-prayer-icon">{PRAYER_ICONS[prayer]}</span>
                  <span className="today-prayer-name">{PRAYER_LABELS[prayer]}</span>
                  <div className="today-prayer-status">
                    <StatusIcon status={status} />
                  </div>
                </button>
              );
            })}
          </div>
          {todayDone === totalPrayers && (
            <div className="tracker-complete-banner">
              <span>🌟</span>
              <span>Tahniah! Anda telah melengkapkan kesemua solat fardhu hari ini.</span>
            </div>
          )}
        </section>

        {/* Weekly Calendar */}
        <section className="tracker-section">
          <div className="tracker-section-header">
            <h3>Rekod 7 Hari</h3>
          </div>
          <div className="week-calendar">
            {weekDays.map((day) => {
              const allDone = day.doneCount === TRACKED_PRAYERS.length;
              const hasAny = TRACKED_PRAYERS.some(p => day.log[p] !== null);
              return (
                <div key={day.key} className={`week-day-col${day.isToday ? " today-col" : ""}${allDone ? " perfect-day" : ""}`}>
                  <span className="week-day-label">{day.label}</span>
                  <div className={`week-day-circle${allDone ? " circle-gold" : hasAny ? " circle-partial" : ""}`}>
                    {allDone ? (
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" style={{ width: 16, height: 16 }}>
                        <polyline points="20 6 9 17 4 12"/>
                      </svg>
                    ) : (
                      <span className="week-day-num">{day.dayNum}</span>
                    )}
                  </div>
                  <div className="week-dots">
                    {TRACKED_PRAYERS.map(p => (
                      <DotStatus key={p} status={day.log[p]} />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
          {/* Legend */}
          <div className="week-legend">
            <div className="legend-item"><div className="week-dot dot-done" />Selesai</div>
            <div className="legend-item"><div className="week-dot dot-missed" />Terlepas</div>
            <div className="legend-item"><div className="week-dot dot-pending" />Belum</div>
          </div>
        </section>

        {/* Monthly Heatmap */}
        <section className="tracker-section">
          <div className="tracker-section-header">
            <h3>Kalender Bulanan</h3>
            <span className="heatmap-section-badge">Intensiti Solat</span>
          </div>
          <div style={{ padding: "0 0 4px" }}>
            <MonthHeatmap todayVersion={heatmapVersion} />
          </div>
        </section>

        {/* Motivational quote */}
        <div className="tracker-quote-card">
          <p className="tracker-quote-arabic">إِنَّ الصَّلَاةَ كَانَتْ عَلَى الْمُؤْمِنِينَ كِتَابًا مَّوْقُوتًا</p>
          <p className="tracker-quote-text">"Sesungguhnya solat itu adalah kewajipan yang ditentukan waktunya ke atas orang-orang yang beriman."</p>
          <p className="tracker-quote-source">— Surah An-Nisa' (4:103)</p>
        </div>

      </div>

      <footer className="app-footer">
        <p>Data rekod disimpan dalam peranti anda sahaja.</p>
        <p className="copyright">&copy; 2026 Aplikasi Waktu Solat Moden.</p>
      </footer>
    </div>
  );
}
