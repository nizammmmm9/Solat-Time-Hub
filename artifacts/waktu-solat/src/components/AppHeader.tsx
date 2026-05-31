import React from "react";

interface AppHeaderProps {
  isDark: boolean;
  onToggleTheme: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onOpenZoneModal: () => void;
  isDoaPage?: boolean;
  adhanEnabled?: boolean;
  onToggleAdhan?: () => void;
  adhanPlaying?: boolean;
  onTestAdhan?: () => void;
  onGpsLocate?: () => void;
  gpsLocating?: boolean;
}

export function AppHeader({
  isDark,
  onToggleTheme,
  soundEnabled,
  onToggleSound,
  onOpenZoneModal,
  isDoaPage = false,
  adhanEnabled,
  onToggleAdhan,
  adhanPlaying = false,
  onTestAdhan,
  onGpsLocate,
  gpsLocating = false,
}: AppHeaderProps) {
  const isPrayerPage = !isDoaPage;

  return (
    <header className="app-header">
      <div className="logo-area">
        {isDoaPage ? (
          <svg className="logo-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
            <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" stroke="currentColor" strokeWidth="1.8"/>
            <path d="M9 7h7M9 11h7M9 15h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.5"/>
          </svg>
        ) : (
          <svg className="logo-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8"/>
            <polyline points="12 6 12 12 16 14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M2 12h2M20 12h2M12 2v2M12 20v2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.4"/>
          </svg>
        )}
        <div className="logo-text">
          <h1>Waktu Solat</h1>
          <p>Lifestyle Muslim</p>
        </div>
      </div>

      <div className="header-actions">
        {/* Theme toggle */}
        <button className="icon-btn" aria-label="Tukar Tema" onClick={onToggleTheme} title="Tukar Tema">
          {isDark ? (
            <svg className="theme-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
            </svg>
          ) : (
            <svg className="theme-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="5"/>
              <line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/>
              <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
              <line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/>
              <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
            </svg>
          )}
        </button>

        {isPrayerPage && (
          <>
            {/* Chime toggle */}
            <button
              className="icon-btn"
              aria-label="Notifikasi Suara"
              onClick={onToggleSound}
              title={soundEnabled ? "Matikan notifikasi suara" : "Aktifkan notifikasi suara"}
            >
              {soundEnabled ? (
                <svg className="theme-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9z"/>
                  <path d="M13.73 21a1.999 1.999 0 0 1-3.46 0"/>
                </svg>
              ) : (
                <svg className="theme-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M13.73 21a1.999 1.999 0 0 1-3.46 0m10-10A17.89 17.89 0 0 1 18 8a6 6 0 0 0-12 0 18.06 18.06 0 0 1-2.27 3m13.88-5.36L2.45 19.3M9 20H3.35"/>
                </svg>
              )}
            </button>

            {/* Adhan toggle + test */}
            {onToggleAdhan !== undefined && (
              <div className="adhan-btn-group">
                <button
                  className={`icon-btn adhan-toggle-btn${adhanEnabled ? " adhan-on" : " adhan-off"}${adhanPlaying ? " adhan-playing" : ""}`}
                  aria-label="Azan Audio"
                  onClick={onToggleAdhan}
                  title={adhanEnabled ? "Matikan Azan" : "Aktifkan Azan"}
                >
                  <svg className="theme-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M9 18V5l12-2v13"/>
                    <circle cx="6" cy="18" r="3"/>
                    <circle cx="18" cy="16" r="3"/>
                  </svg>
                  {adhanEnabled && (
                    <span className="adhan-badge">{adhanPlaying ? "▶" : "ON"}</span>
                  )}
                </button>
                {onTestAdhan && (
                  <button
                    className="test-adhan-btn"
                    onClick={onTestAdhan}
                    title="Uji Bunyi Azan"
                    aria-label="Uji Bunyi Azan"
                  >
                    Uji
                  </button>
                )}
              </div>
            )}

            {/* GPS locate button */}
            {onGpsLocate && (
              <button
                className={`icon-btn gps-btn${gpsLocating ? " gps-locating" : ""}`}
                aria-label="Guna Lokasi Semasa"
                onClick={onGpsLocate}
                title="Guna Lokasi Semasa"
                disabled={gpsLocating}
              >
                <svg className="theme-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="3"/>
                  <path d="M12 2v3M12 19v3M2 12h3M19 12h3"/>
                  <path d="M12 8a4 4 0 1 0 4 4"/>
                </svg>
              </button>
            )}

            {/* Zone button */}
            <button className="btn primary-btn" onClick={onOpenZoneModal}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="btn-icon">
                <path d="M12 2a8 8 0 0 0-8 8c0 5.25 8 12 8 12s8-6.75 8-12a8 8 0 0 0-8-8z"/>
                <circle cx="12" cy="10" r="3"/>
              </svg>
              <span>Tukar Zon</span>
            </button>
          </>
        )}
      </div>
    </header>
  );
}
