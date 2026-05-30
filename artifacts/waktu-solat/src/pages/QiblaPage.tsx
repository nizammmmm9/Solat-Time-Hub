import React, { useMemo } from "react";
import { useTheme } from "@/hooks/useTheme";
import { AppHeader } from "@/components/AppHeader";
import { PageNav } from "@/components/PageNav";
import { useQibla } from "@/hooks/useQibla";

function formatDistance(km: number) {
  if (km >= 1000) return `${(km / 1000).toFixed(2)} ribu km`;
  return `${Math.round(km).toLocaleString()} km`;
}

function compassLabel(deg: number) {
  const dirs = ["U", "TL", "T", "TG", "S", "BD", "B", "BL"];
  return dirs[Math.round(deg / 45) % 8];
}

export function QiblaPage() {
  const { isDark, toggleTheme } = useTheme();
  const qibla = useQibla();

  const needleStyle = useMemo(() => {
    if (qibla.needleAngle == null) return {};
    return { transform: `rotate(${qibla.needleAngle}deg)` };
  }, [qibla.needleAngle]);

  const isCalibrated = qibla.status === "active";
  const isStatic = qibla.status === "no-orientation" || (qibla.bearing !== null && qibla.compassHeading === null);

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
          <p>Tentukan arah Kiblat menggunakan kompas dan GPS peranti anda secara langsung.</p>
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
                <circle cx="12" cy="12" r="10"/>
                <line x1="12" y1="8" x2="12" y2="12"/>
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
            <p>Tekan butang di bawah untuk mengaktifkan kompas peranti anda bagi paparan arah Kiblat secara langsung.</p>
            <button className="btn primary-btn qibla-permission-btn" onClick={qibla.requestPermission}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="btn-icon">
                <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 18a8 8 0 1 1 8-8 8 8 0 0 1-8 8z"/>
                <path d="M12 6v6l4 2"/>
              </svg>
              Aktifkan Kompas
            </button>
          </div>
        )}

        {/* Compass — show when bearing is known */}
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
                  {qibla.bearing != null && (
                    <span className="qibla-dir-label">{compassLabel(qibla.bearing)}</span>
                  )}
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

            {/* Compass */}
            <div className="qibla-compass-area">
              <div className={`qibla-compass-ring${isCalibrated ? " calibrated" : ""}`}>
                {/* Tick marks */}
                <div className="compass-ticks">
                  {Array.from({ length: 72 }).map((_, i) => (
                    <div
                      key={i}
                      className={`compass-tick${i % 9 === 0 ? " major" : i % 3 === 0 ? " minor" : ""}`}
                      style={{ transform: `rotate(${i * 5}deg)` }}
                    />
                  ))}
                </div>

                {/* Cardinal labels */}
                {["U", "T", "S", "B"].map((dir, i) => (
                  <span
                    key={dir}
                    className={`compass-cardinal${dir === "U" ? " north" : ""}`}
                    style={{ transform: `rotate(${i * 90}deg)` }}
                  >
                    <span style={{ display: "block", transform: `rotate(${-i * 90}deg)` }}>{dir}</span>
                  </span>
                ))}

                {/* Inner face */}
                <div className="compass-face">
                  {/* Needle */}
                  <div className="qibla-needle-wrap" style={needleStyle}>
                    <div className="qibla-needle">
                      {/* Kaabah icon at tip */}
                      <div className="kaabah-icon">
                        <svg viewBox="0 0 24 24" fill="currentColor">
                          <path d="M19 20H5V8l7-5 7 5v12zM9 20v-5h6v5" opacity="0.9"/>
                          <path d="M9 11h6v3H9z" opacity="0.5"/>
                        </svg>
                      </div>
                      <div className="needle-body-top" />
                      <div className="needle-center-dot" />
                      <div className="needle-body-bottom" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Status pill */}
              <div className={`compass-status-pill${isCalibrated ? " active" : " static"}`}>
                <span className={`status-dot${isCalibrated ? " live" : ""}`} />
                {isCalibrated
                  ? "Kompas Langsung Aktif"
                  : isStatic
                  ? "Bearing Statik (tiada kompas)"
                  : "Menunggu kompas..."}
              </div>

              {/* Instruction */}
              {isCalibrated && (
                <p className="qibla-instruction">
                  Pusingkan peranti anda sehingga anak panah emas menunjuk ke hadapan anda — itulah arah Kiblat.
                </p>
              )}
              {!isCalibrated && qibla.bearing !== null && (
                <p className="qibla-instruction">
                  Hadap arah <strong>{Math.round(qibla.bearing)}°</strong> dari Utara. Aktifkan kompas untuk panduan langsung.
                </p>
              )}
            </div>

            {/* Tips */}
            <div className="qibla-tips">
              <div className="qibla-tip-item">
                <span>📱</span>
                <p>Jauhkan dari objek logam dan elekrik untuk bacaan kompas yang lebih tepat.</p>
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
