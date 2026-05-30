import React, { useState, useEffect } from "react";
import { ZONES_DATA, getZoneInfo } from "@/data/zones";

interface ZoneModalProps {
  isOpen: boolean;
  currentZone: string;
  onClose: () => void;
  onSave: (zone: string) => void;
}

export function ZoneModal({ isOpen, currentZone, onClose, onSave }: ZoneModalProps) {
  const [selectedState, setSelectedState] = useState("");
  const [selectedZone, setSelectedZone] = useState("");

  useEffect(() => {
    if (isOpen) {
      const info = getZoneInfo(currentZone);
      if (info) {
        setSelectedState(info.state);
        setSelectedZone(info.code);
      }
    }
  }, [isOpen, currentZone]);

  if (!isOpen) return null;

  const states = Object.keys(ZONES_DATA).sort();
  const zones = selectedState ? ZONES_DATA[selectedState] : [];
  const selectedZoneInfo = selectedZone ? getZoneInfo(selectedZone) : null;

  const handleSave = () => {
    if (selectedZone) {
      onSave(selectedZone);
      onClose();
    }
  };

  return (
    <div className="modal-overlay" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="modal-card">
        <div className="modal-header">
          <h3>Pilih Negeri &amp; Zon</h3>
          <button className="icon-btn" aria-label="Tutup" onClick={onClose}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="close-icon">
              <line x1="18" y1="6" x2="6" y2="18"/>
              <line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>
        <div className="modal-body">
          <div className="form-group">
            <label htmlFor="state-select">Negeri</label>
            <div className="select-wrapper">
              <select
                id="state-select"
                className="form-control"
                value={selectedState}
                onChange={(e) => { setSelectedState(e.target.value); setSelectedZone(""); }}
              >
                <option value="">Pilih Negeri</option>
                {states.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="select-chevron">
                <polyline points="6 9 12 15 18 9"/>
              </svg>
            </div>
          </div>
          <div className="form-group">
            <label htmlFor="zone-select">Zon Waktu Solat</label>
            <div className="select-wrapper">
              <select
                id="zone-select"
                className="form-control"
                value={selectedZone}
                onChange={(e) => setSelectedZone(e.target.value)}
                disabled={!selectedState}
              >
                <option value="">{selectedState ? "Pilih Zon Waktu Solat" : "Sila pilih negeri dahulu"}</option>
                {zones.map((z) => (
                  <option key={z.code} value={z.code}>{z.code} - {z.daerah}</option>
                ))}
              </select>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="select-chevron">
                <polyline points="6 9 12 15 18 9"/>
              </svg>
            </div>
          </div>
          {selectedZoneInfo && (
            <div className="modal-info-box">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="info-icon">
                <circle cx="12" cy="12" r="10"/>
                <line x1="12" y1="16" x2="12" y2="12"/>
                <line x1="12" y1="8" x2="12.01" y2="8"/>
              </svg>
              <p>Meliputi kawasan: {selectedZoneInfo.daerah}</p>
            </div>
          )}
        </div>
        <div className="modal-footer">
          <button className="btn secondary-btn" onClick={onClose}>Batal</button>
          <button className="btn primary-btn" disabled={!selectedZone} onClick={handleSave}>Simpan Zon</button>
        </div>
      </div>
    </div>
  );
}
