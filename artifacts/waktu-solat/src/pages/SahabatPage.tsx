import React, { useState } from "react";
import { useTheme } from "@/hooks/useTheme";
import { AppHeader } from "@/components/AppHeader";
import { PageNav } from "@/components/PageNav";
import { SAHABAT_DB, Sahabat } from "@/data/sahabat";

async function shareSahabat(s: Sahabat, showCopied: () => void) {
  const text = `📖 ${s.arabicName} — ${s.name}\n"${s.title}"\n\n${s.summary}\n\n— Kisah Para Sahabat | Waktu Solat Malaysia`;
  try {
    if (navigator.share) {
      await navigator.share({ title: s.name, text, url: window.location.origin + "/sahabat" });
    } else {
      await navigator.clipboard.writeText(`${text}\n${window.location.origin}/sahabat`);
      showCopied();
    }
  } catch {}
}

export function SahabatPage() {
  const { isDark, toggleTheme } = useTheme();
  const [selected, setSelected] = useState<Sahabat | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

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

      <section className="sahabat-hero">
        <div className="sahabat-hero-content">
          <div className="sahabat-hero-badge">Sirah &amp; Sejarah Islam</div>
          <h2>Kisah Para Sahabat</h2>
          <p>Mengambil inspirasi daripada kehidupan para sahabat Rasulullah SAW — generasi terbaik yang pernah dilahirkan di muka bumi.</p>
        </div>
      </section>

      <div className="sahabat-grid">
        {SAHABAT_DB.map((s, i) => (
          <article key={s.id} className="sahabat-card" style={{ animationDelay: `${i * 0.07}s` }}>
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
              <button className="btn sahabat-read-btn" onClick={() => setSelected(s)}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="btn-icon">
                  <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/>
                  <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>
                </svg>
                Baca Kisah
              </button>
              <button
                className={`share-btn${copiedId === s.id ? " share-copied" : ""}`}
                onClick={() => shareSahabat(s, () => {
                  setCopiedId(s.id);
                  setTimeout(() => setCopiedId(null), 2000);
                })}
                aria-label="Kongsi kisah ini"
              >
                {copiedId === s.id ? (
                  <>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="14" height="14"><polyline points="20 6 9 17 4 12"/></svg>
                    Disalin!
                  </>
                ) : (
                  <>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="14" height="14">
                      <circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/>
                      <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/>
                    </svg>
                    Kongsi
                  </>
                )}
              </button>
            </div>
          </article>
        ))}
      </div>

      <footer className="app-footer">
        <p>Kisah-kisah ini diambil daripada kitab-kitab sirah muktabar.</p>
        <p className="copyright">&copy; 2026 Aplikasi Waktu Solat Moden.</p>
      </footer>

      {selected && (
        <div className="modal-overlay" onClick={e => { if (e.target === e.currentTarget) setSelected(null); }}>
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
                  <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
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
              <button
                className={`share-btn${copiedId === `modal-${selected.id}` ? " share-copied" : ""}`}
                onClick={() => shareSahabat(selected, () => {
                  setCopiedId(`modal-${selected.id}`);
                  setTimeout(() => setCopiedId(null), 2000);
                })}
              >
                {copiedId === `modal-${selected.id}` ? "✓ Disalin!" : "📤 Kongsi Kisah"}
              </button>
              <button className="btn secondary-btn" onClick={() => setSelected(null)}>Tutup</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
