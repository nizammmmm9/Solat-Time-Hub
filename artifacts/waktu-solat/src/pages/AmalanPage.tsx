import React from "react";
import { useTheme } from "@/hooks/useTheme";
import { AppHeader } from "@/components/AppHeader";
import { PageNav } from "@/components/PageNav";
import { useAmalan } from "@/hooks/useAmalan";
import { AMALAN_LIST } from "@/data/amalan";

export function AmalanPage() {
  const { isDark, toggleTheme } = useTheme();
  const { log, toggle, stats } = useAmalan();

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

      <section className="sahabat-hero amalan-hero">
        <div className="sahabat-hero-content">
          <div className="sahabat-hero-badge">Amal Sunat Harian</div>
          <h2>Amalan Sunat</h2>
          <p>Jejaki amalan-amalan sunat harian anda. Istiqamah adalah kunci kejayaan di dunia dan akhirat.</p>
        </div>
      </section>

      <div className="amalan-wrapper">

        {/* Progress ring */}
        <div className="amalan-progress-card">
          <div className="amalan-ring-wrap">
            <svg viewBox="0 0 80 80" className="amalan-ring-svg">
              <circle cx="40" cy="40" r="34" fill="none" stroke="var(--border)" strokeWidth="6"/>
              <circle
                cx="40" cy="40" r="34" fill="none"
                stroke="var(--accent-gold)"
                strokeWidth="6"
                strokeLinecap="round"
                strokeDasharray={`${213.6}`}
                strokeDashoffset={`${213.6 * (1 - stats.pct / 100)}`}
                style={{ transform: "rotate(-90deg)", transformOrigin: "50% 50%", transition: "stroke-dashoffset 0.5s ease" }}
              />
            </svg>
            <div className="amalan-ring-text">
              <span className="amalan-ring-pct">{stats.pct}%</span>
              <span className="amalan-ring-sub">{stats.done}/{stats.total}</span>
            </div>
          </div>
          <div className="amalan-progress-info">
            <h3>Kemajuan Hari Ini</h3>
            <p>{stats.done === stats.total
              ? "🌟 Tahniah! Semua amalan sunat hari ini selesai!"
              : stats.done === 0
              ? "Mulakan amalan sunat anda hari ini."
              : `${stats.total - stats.done} amalan lagi untuk hari ini.`}
            </p>
          </div>
        </div>

        {/* Amalan checklist */}
        <section className="amalan-section">
          <div className="tracker-section-header">
            <h3>Senarai Amalan</h3>
            <span className="heatmap-section-badge">Hari Ini</span>
          </div>
          <div className="amalan-list">
            {AMALAN_LIST.map(item => {
              const done = !!log[item.id];
              return (
                <div key={item.id} className={`amalan-item${done ? " amalan-done" : ""}`}>
                  <div className="amalan-item-left">
                    <span className="amalan-item-icon">{item.icon}</span>
                    <div className="amalan-item-info">
                      <div className="amalan-item-arabic" lang="ar">{item.arabicLabel}</div>
                      <div className="amalan-item-label">{item.label}</div>
                      <div className="amalan-item-desc">{item.description}</div>
                      {item.target && (
                        <span className="amalan-target-badge">{item.target}</span>
                      )}
                    </div>
                  </div>
                  <button
                    className={`amalan-check-btn${done ? " amalan-check-done" : ""}`}
                    onClick={() => toggle(item.id)}
                    aria-label={done ? `${item.label} — tandakan sebagai belum` : `${item.label} — tandakan sebagai selesai`}
                  >
                    {done ? (
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" width="20" height="20">
                        <polyline points="20 6 9 17 4 12"/>
                      </svg>
                    ) : (
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="20" height="20">
                        <circle cx="12" cy="12" r="9"/>
                      </svg>
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </section>

        {/* Motivational hadith */}
        <div className="tracker-quote-card">
          <p className="tracker-quote-arabic">أَحَبُّ الأَعْمَالِ إِلَى اللَّهِ أَدْوَمُهَا وَإِنْ قَلَّ</p>
          <p className="tracker-quote-text">"Amalan yang paling disukai Allah adalah yang dilakukan secara berterusan walaupun sedikit."</p>
          <p className="tracker-quote-source">— Sahih Bukhari &amp; Muslim</p>
        </div>

      </div>

      <footer className="app-footer">
        <p>Data amalan disimpan dalam peranti anda sahaja.</p>
        <p className="copyright">&copy; 2026 Aplikasi Waktu Solat Moden.</p>
      </footer>
    </div>
  );
}
