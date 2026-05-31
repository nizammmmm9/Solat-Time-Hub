import React, { useMemo, useRef, useEffect, useState } from "react";
import { useTheme } from "@/hooks/useTheme";
import { AppHeader } from "@/components/AppHeader";
import { PageNav } from "@/components/PageNav";
import { useQibla } from "@/hooks/useQibla";

function formatDistance(km: number) {
  if (km >= 1000) return `${(km / 1000).toFixed(2)} ribu km`;
  return `${Math.round(km).toLocaleString()} km`;
}

export function QiblaPage() {
  const { isDark, toggleTheme } = useTheme();
  const qibla = useQibla();
  const [isAligned, setIsAligned] = useState(false);
  const prevAlignedRef = useRef(false);
  const [flashKey, setFlashKey] = useState(0);

  const needleAngle = qibla.needleAngle ?? 0;
  const isCalibrated = qibla.status === "active";

  // Detect alignment: arrow within ±15° of 0° (pointing at Kaaba at top)
  useEffect(() => {
    if (!isCalibrated || qibla.needleAngle == null) {
      setIsAligned(false);
      prevAlignedRef.current = false;
      return;
    }
    const angle = ((qibla.needleAngle % 360) + 360) % 360;
    const aligned = angle <= 15 || angle >= 345;
    if (aligned && !prevAlignedRef.current) {
      // Trigger haptic on alignment
      try { navigator.vibrate([50, 30, 50, 30, 100]); } catch {}
      setFlashKey(k => k + 1);
    }
    prevAlignedRef.current = aligned;
    setIsAligned(aligned);
  }, [qibla.needleAngle, isCalibrated]);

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
          <div className="sahabat-hero-badge">Navigasi Ibadah</div>
          <h2>Arah Kiblat</h2>
          <p>Putar peranti anda sehingga anak panah menghala ke ikon Kaabah untuk mendapatkan arah Kiblat.</p>
        </div>
      </section>

      <div className="qibla-wrapper">
        {/* Status cards */}
        {qibla.status === "locating" && (
          <div className="qibla-status-card">
            <div className="spinner" />
            <p>Mengesan lokasi anda...</p>
          </div>
        )}

        {qibla.status === "error" && (
          <div className="qibla-status-card error-state">
            <div className="qibla-error-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/>
                <line x1="12" y1="16" x2="12.01" y2="16"/>
              </svg>
            </div>
            <h4>Lokasi Tidak Dapat Dikesan</h4>
            <p>{qibla.errorMsg}</p>
          </div>
        )}

        {qibla.status === "orientation-pending" && (
          <div className="qibla-permission-card">
            <div className="qibla-permission-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 18a8 8 0 1 1 8-8 8 8 0 0 1-8 8z"/>
                <path d="M12 6v6l4 2"/>
              </svg>
            </div>
            <h4>Akses Kompas Diperlukan</h4>
            <p>Tekan butang di bawah untuk mengaktifkan kompas peranti anda.</p>
            <button className="btn primary-btn qibla-permission-btn" onClick={qibla.requestPermission}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="btn-icon">
                <circle cx="12" cy="12" r="10"/>
                <path d="M12 6v6l4 2"/>
              </svg>
              Aktifkan Kompas
            </button>
          </div>
        )}

        {/* Target-Lock Compass */}
        {qibla.bearing !== null && qibla.status !== "error" && (
          <>
            {/* Info strip */}
            <div className="qibla-info-strip">
              <div className="qibla-info-item">
                <span className="qibla-info-label">Jarak ke Makkah</span>
                <span className="qibla-info-value">
                  {qibla.distanceKm ? formatDistance(qibla.distanceKm) : "—"}
                </span>
              </div>
              <div className="qibla-info-divider" />
              <div className="qibla-info-item">
                <span className="qibla-info-label">Bearing Kiblat</span>
                <span className="qibla-info-value">
                  {qibla.bearing != null ? `${Math.round(qibla.bearing)}°` : "—"}
                </span>
              </div>
              {qibla.accuracy && (
                <>
                  <div className="qibla-info-divider" />
                  <div className="qibla-info-item">
                    <span className="qibla-info-label">Ketepatan GPS</span>
                    <span className="qibla-info-value">±{Math.round(qibla.accuracy)}m</span>
                  </div>
                </>
              )}
            </div>

            {/* Target-Lock Visual */}
            <div className="qibla-targetlock-area">
              <div className={`qibla-targetlock-ring${isAligned ? " ring-aligned" : ""}${!isCalibrated ? " ring-static" : ""}`} key={isAligned ? `aligned-${flashKey}` : "normal"}>

                {/* Kaaba fixed at top (12 o'clock) */}
                <div className="kaaba-target">
                  <svg viewBox="0 0 32 32" fill="currentColor" width="32" height="32">
                    <rect x="4" y="10" width="24" height="18" rx="1"/>
                    <rect x="8" y="14" width="6" height="8" fill="none" stroke="currentColor" strokeWidth="1.5" rx="0.5" opacity="0.7"/>
                    <rect x="10" y="6" width="12" height="6" rx="1" opacity="0.6"/>
                    <rect x="13" y="3" width="6" height="4" rx="0.5" opacity="0.4"/>
                  </svg>
                  {isAligned && <div className="kaaba-aligned-glow" />}
                </div>

                {/* Alignment arc hint */}
                <div className="targetlock-arc-hint" />

                {/* Rotating arrow (device direction relative to Qibla) */}
                {isCalibrated && (
                  <div
                    className={`targetlock-arrow${isAligned ? " arrow-aligned" : ""}`}
                    style={{ transform: `translate(-50%, -50%) rotate(${needleAngle}deg)` }}
                  >
                    <svg viewBox="0 0 40 80" width="40" height="80" fill="none">
                      {/* Arrow pointing up */}
                      <polygon points="20,2 32,30 20,22 8,30" fill={isAligned ? "#22c55e" : "var(--accent-gold)"}/>
                      <line x1="20" y1="22" x2="20" y2="78" stroke={isAligned ? "#22c55e" : "var(--accent-gold)"} strokeWidth="4" strokeLinecap="round"/>
                      <circle cx="20" cy="78" r="5" fill={isAligned ? "#22c55e" : "var(--text-muted)"} opacity="0.6"/>
                    </svg>
                  </div>
                )}

                {/* Static bearing indicator (no compass) */}
                {!isCalibrated && (
                  <div className="targetlock-static-label">
                    <span>{Math.round(qibla.bearing ?? 0)}°</span>
                    <span className="static-sub">Aktifkan kompas untuk panduan langsung</span>
                  </div>
                )}

                {/* Center dot */}
                <div className={`targetlock-center${isAligned ? " center-aligned" : ""}`} />
              </div>

              {/* Aligned banner */}
              {isAligned ? (
                <div className="qibla-aligned-banner">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" width="20" height="20">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                  Kiblat Terkunci!
                </div>
              ) : (
                <div className={`compass-status-pill${isCalibrated ? " active" : " static"}`}>
                  <span className={`status-dot${isCalibrated ? " live" : ""}`} />
                  {isCalibrated ? "Putar peranti ke arah Kaabah ↑" : "Bearing Statik (tiada kompas)"}
                </div>
              )}

              {isCalibrated && !isAligned && (
                <p className="qibla-instruction">
                  Pusingkan peranti anda perlahan-lahan sehingga anak panah emas menghala tepat ke ikon Kaabah di atas.
                </p>
              )}
            </div>

            {/* Tips */}
            <div className="qibla-tips">
              <div className="qibla-tip-item">
                <span>📱</span>
                <p>Jauhkan dari objek logam dan elektrik untuk bacaan kompas yang lebih tepat.</p>
              </div>
              <div className="qibla-tip-item">
                <span>🔄</span>
                <p>Kalibrasikan kompas dengan menggerakkan peranti dalam corak angka lapan (∞).</p>
              </div>
            </div>
          </>
        )}
      </div>

      <footer className="app-footer">
        <p>Koordinat Kaabah: 21.4225°U, 39.8262°T</p>
        <p className="copyright">&copy; 2026 Aplikasi Waktu Solat Moden.</p>
      </footer>
    </div>
  );
}
