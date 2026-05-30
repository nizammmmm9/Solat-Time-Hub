import React, { useEffect } from "react";

interface AdhanToastProps {
  prayerName: string | null;
  onStop: () => void;
  onClose: () => void;
}

export function AdhanToast({ prayerName, onStop, onClose }: AdhanToastProps) {
  useEffect(() => {
    if (!prayerName) return;
    const t = setTimeout(onClose, 60000);
    return () => clearTimeout(t);
  }, [prayerName, onClose]);

  if (!prayerName) return null;

  return (
    <div className="adhan-toast">
      <div className="adhan-toast-glow" />
      <div className="adhan-toast-icon">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9z"/>
          <path d="M13.73 21a1.999 1.999 0 0 1-3.46 0"/>
        </svg>
      </div>
      <div className="adhan-toast-content">
        <h4>Allahu Akbar — Masuk Waktu Solat</h4>
        <p>Waktu <strong>{prayerName}</strong> telah tiba. Marilah kita tunaikan solat.</p>
      </div>
      <div className="adhan-toast-actions">
        <button className="adhan-stop-btn" onClick={() => { onStop(); onClose(); }}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ width: 14, height: 14 }}>
            <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
          </svg>
          Hentikan Azan
        </button>
        <button className="adhan-dismiss-btn" onClick={onClose}>✕</button>
      </div>
    </div>
  );
}
