import React, { useState } from "react";
import { useTheme } from "@/hooks/useTheme";
import { AppHeader } from "@/components/AppHeader";
import { PageNav } from "@/components/PageNav";
import { SAHABAT_DB, Sahabat } from "@/data/sahabat";

export function SahabatPage() {
  const { isDark, toggleTheme } = useTheme();
  const [selected, setSelected] = useState<Sahabat | null>(null);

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
      <section className="sahabat-hero">
        <div className="sahabat-hero-content">
          <div className="sahabat-hero-badge">Sirah & Sejarah Islam</div>
          <h2>Kisah Para Sahabat</h2>
          <p>
            Mengambil inspirasi daripada kehidupan para sahabat Rasulullah SAW — generasi
            terbaik yang pernah dilahirkan di muka bumi.
          </p>
        </div>
      </section>

      {/* Grid */}
      <div className="sahabat-grid">
        {SAHABAT_DB.map((s, i) => (
          <article
            key={s.id}
            className="sahabat-card"
            style={{ animationDelay: `${i * 0.07}s` }}
          >
            <div className="sahabat-card-top">
              <div className="sahabat-icon-wrap">
                <span className="sahabat-icon">{s.icon}</span>
              </div>
              <span className={`sahabat-category-badge ${s.category === "Khulafa' Ar-Rasyidin" ? "badge-khalifah" : "badge-sahabat"}`}>
                {s.category}
              </span>
            </div>
            <div className="sahabat-card-body">
              <p className="sahabat-arabic-name">{s.arabicName}</p>
              <h3 className="sahabat-name">{s.name}</h3>
              <p className="sahabat-title">{s.title}</p>
              <p className="sahabat-summary">{s.summary}</p>
            </div>
            <div className="sahabat-card-footer">
              <button
                className="btn sahabat-read-btn"
                onClick={() => setSelected(s)}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="btn-icon">
                  <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/>
                  <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>
                </svg>
                Baca Seterusnya
              </button>
            </div>
          </article>
        ))}
      </div>

      <footer className="app-footer">
        <p>Kisah-kisah ini diambil daripada kitab-kitab sirah muktabar.</p>
        <p className="copyright">&copy; 2026 Aplikasi Waktu Solat Moden.</p>
      </footer>

      {/* Story Modal */}
      {selected && (
        <div
          className="modal-overlay"
          onClick={(e) => { if (e.target === e.currentTarget) setSelected(null); }}
        >
          <div className="story-modal-card">
            <div className="story-modal-header">
              <div className="story-header-info">
                <span className="story-header-icon">{selected.icon}</span>
                <div>
                  <p className="story-arabic">{selected.arabicName}</p>
                  <h3 className="story-modal-title">{selected.name}</h3>
                  <p className="story-modal-subtitle">{selected.title}</p>
                </div>
              </div>
              <button className="icon-btn" onClick={() => setSelected(null)} aria-label="Tutup">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="close-icon">
                  <line x1="18" y1="6" x2="6" y2="18"/>
                  <line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
              </button>
            </div>
            <div className="story-modal-body">
              {selected.story.map((para, idx) => (
                <p key={idx} className="story-paragraph">{para}</p>
              ))}
              <div className="story-virtue-box">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ width: 18, height: 18, flexShrink: 0, color: "var(--accent-gold)", marginTop: 2 }}>
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                </svg>
                <p>{selected.virtue}</p>
              </div>
            </div>
            <div className="story-modal-footer">
              <button className="btn secondary-btn" onClick={() => setSelected(null)}>Tutup</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
