import React, { useState, useMemo } from "react";
import { getDoneCountForDate } from "@/hooks/usePrayerLog";

const DAY_LABELS = ["Isn", "Sel", "Rab", "Kha", "Jum", "Sab", "Aho"];
const MONTH_NAMES = [
  "Januari", "Februari", "Mac", "April", "Mei", "Jun",
  "Julai", "Ogos", "September", "Oktober", "November", "Disember",
];

interface CalCell { day: number | null; dateStr: string | null; doneCount: number; isFuture: boolean; isToday: boolean; }

function buildGrid(year: number, month: number): CalCell[][] {
  const today = new Date();
  const todayStr = today.toLocaleDateString("sv-SE");
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDow = new Date(year, month, 1).getDay(); // 0=Sun
  const offset = (firstDow + 6) % 7; // Monday-based offset

  const cells: CalCell[] = [];
  for (let i = 0; i < offset; i++) cells.push({ day: null, dateStr: null, doneCount: 0, isFuture: false, isToday: false });

  for (let d = 1; d <= daysInMonth; d++) {
    const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
    const cellDate = new Date(year, month, d);
    const isFuture = cellDate > today;
    const isToday = dateStr === todayStr;
    const doneCount = isFuture ? 0 : getDoneCountForDate(dateStr);
    cells.push({ day: d, dateStr, doneCount, isFuture, isToday });
  }

  while (cells.length % 7 !== 0) cells.push({ day: null, dateStr: null, doneCount: 0, isFuture: false, isToday: false });

  const weeks: CalCell[][] = [];
  for (let i = 0; i < cells.length; i += 7) weeks.push(cells.slice(i, i + 7));
  return weeks;
}

function heatClass(count: number, isFuture: boolean, day: number | null): string {
  if (day === null) return "heat-empty";
  if (isFuture) return "heat-future";
  return `heat-${count}`;
}

interface TooltipState { show: boolean; x: number; y: number; text: string; }

export function MonthHeatmap({ todayVersion }: { todayVersion: number }) {
  const now = new Date();
  const [viewYear, setViewYear] = useState(now.getFullYear());
  const [viewMonth, setViewMonth] = useState(now.getMonth());
  const [tooltip, setTooltip] = useState<TooltipState>({ show: false, x: 0, y: 0, text: "" });

  const weeks = useMemo(() => buildGrid(viewYear, viewMonth), [viewYear, viewMonth, todayVersion]);

  const monthStats = useMemo(() => {
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
    const todayDate = now;
    let total = 0, perfect = 0, partial = 0;
    for (let d = 1; d <= daysInMonth; d++) {
      const dateStr = `${viewYear}-${String(viewMonth + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
      const cellDate = new Date(viewYear, viewMonth, d);
      if (cellDate > todayDate) break;
      total++;
      const count = getDoneCountForDate(dateStr);
      if (count === 5) perfect++;
      else if (count > 0) partial++;
    }
    return { total, perfect, partial };
  }, [viewYear, viewMonth, todayVersion]);

  const goToPrev = () => {
    if (viewMonth === 0) { setViewYear(y => y - 1); setViewMonth(11); }
    else setViewMonth(m => m - 1);
  };
  const goToNext = () => {
    const nextIsFuture = viewYear > now.getFullYear() || (viewYear === now.getFullYear() && viewMonth >= now.getMonth());
    if (nextIsFuture) return;
    if (viewMonth === 11) { setViewYear(y => y + 1); setViewMonth(0); }
    else setViewMonth(m => m + 1);
  };

  const isNextDisabled = viewYear > now.getFullYear() || (viewYear === now.getFullYear() && viewMonth >= now.getMonth());

  const showTip = (e: React.MouseEvent, cell: CalCell) => {
    if (!cell.day || cell.isFuture) return;
    const prayerNames = ["Subuh", "Zohor", "Asar", "Maghrib", "Isyak"];
    const label = cell.doneCount === 0
      ? "Tiada rekod"
      : cell.doneCount === 5
      ? "Sempurna — 5/5 solat"
      : `${cell.doneCount}/5 solat`;
    setTooltip({ show: true, x: e.clientX, y: e.clientY, text: `${cell.day} ${MONTH_NAMES[viewMonth]} — ${label}` });
  };
  const hideTip = () => setTooltip(t => ({ ...t, show: false }));

  return (
    <div className="heatmap-card">
      {/* Header */}
      <div className="heatmap-header">
        <button className="heatmap-nav-btn" onClick={goToPrev} aria-label="Bulan lepas">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <polyline points="15 18 9 12 15 6"/>
          </svg>
        </button>
        <div className="heatmap-month-label">
          <span className="heatmap-month-name">{MONTH_NAMES[viewMonth]}</span>
          <span className="heatmap-year">{viewYear}</span>
        </div>
        <button className="heatmap-nav-btn" onClick={goToNext} disabled={isNextDisabled} aria-label="Bulan hadapan">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <polyline points="9 18 15 12 9 6"/>
          </svg>
        </button>
      </div>

      {/* Month mini-stats */}
      <div className="heatmap-mini-stats">
        <span className="heatmap-mini-stat">
          <span className="heat-dot heat-5" />
          <span>{monthStats.perfect} sempurna</span>
        </span>
        <span className="heatmap-mini-sep">·</span>
        <span className="heatmap-mini-stat">
          <span className="heat-dot heat-2" />
          <span>{monthStats.partial} separa</span>
        </span>
        <span className="heatmap-mini-sep">·</span>
        <span className="heatmap-mini-stat">
          <span className="heat-dot heat-0b" />
          <span>{monthStats.total - monthStats.perfect - monthStats.partial} kosong</span>
        </span>
      </div>

      {/* Day labels */}
      <div className="heatmap-grid">
        <div className="heatmap-dow-row">
          {DAY_LABELS.map(d => <span key={d} className="heatmap-dow">{d}</span>)}
        </div>

        {/* Weeks */}
        {weeks.map((week, wi) => (
          <div key={wi} className="heatmap-week-row">
            {week.map((cell, di) => (
              <div
                key={di}
                className={`heatmap-cell ${heatClass(cell.doneCount, cell.isFuture, cell.day)}${cell.isToday ? " heat-today" : ""}`}
                onMouseEnter={e => showTip(e, cell)}
                onMouseLeave={hideTip}
                aria-label={cell.day ? `${cell.day} ${MONTH_NAMES[viewMonth]}: ${cell.doneCount}/5` : ""}
              >
                {cell.day && <span className="heat-day-num">{cell.day}</span>}
                {cell.doneCount === 5 && !cell.isFuture && cell.day && (
                  <span className="heat-star">★</span>
                )}
              </div>
            ))}
          </div>
        ))}
      </div>

      {/* Legend */}
      <div className="heatmap-legend">
        <span className="heatmap-legend-label">Kurang</span>
        {[0, 1, 2, 3, 4, 5].map(n => (
          <div key={n} className={`heatmap-legend-cell heat-${n}`} title={`${n}/5 solat`} />
        ))}
        <span className="heatmap-legend-label">Lebih</span>
      </div>

      {/* Tooltip */}
      {tooltip.show && (
        <div className="heatmap-tooltip" style={{ left: tooltip.x + 10, top: tooltip.y - 36, position: "fixed" }}>
          {tooltip.text}
        </div>
      )}
    </div>
  );
}
