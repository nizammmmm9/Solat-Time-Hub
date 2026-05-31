import React, { useState, useMemo } from "react";
import { useTheme } from "@/hooks/useTheme";
import { AppHeader } from "@/components/AppHeader";
import { PageNav } from "@/components/PageNav";
import { DOA_DB, Doa } from "@/data/doa";

type Category = "all" | "Pagi & Petang" | "Perlindungan" | "Rezeki";

function catClass(cat: string) {
  if (cat === "Pagi & Petang") return "pagi";
  if (cat === "Perlindungan") return "lindung";
  if (cat === "Rezeki") return "rezeki";
  return "";
}

function esc(s: string) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function highlight(text: string, q: string) {
  if (!q) return esc(text);
  const safe = q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return esc(text).replace(new RegExp(`(${safe})`, "gi"), "<mark>$1</mark>");
}

async function shareContent(title: string, arabic: string, meaning: string, showCopied: () => void) {
  const text = `📿 ${title}\n\n${arabic}\n\n"${meaning}"\n\n— Waktu Solat Malaysia`;
  try {
    if (navigator.share) {
      await navigator.share({ title, text, url: window.location.origin });
    } else {
      await navigator.clipboard.writeText(`${text}\n${window.location.origin}`);
      showCopied();
    }
  } catch {}
}

export function DoaPage() {
  const { isDark, toggleTheme } = useTheme();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<Category>("all");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    return DOA_DB.filter(d => {
      const matchCat = category === "all" || d.category === category;
      const q = query.trim().toLowerCase();
      const matchQ = !q || (
        d.title.toLowerCase().includes(q) ||
        d.arabic.includes(query.trim()) ||
        d.trans.toLowerCase().includes(q) ||
        d.meaning.toLowerCase().includes(q) ||
        d.category.toLowerCase().includes(q)
      );
      return matchCat && matchQ;
    });
  }, [query, category]);

  const counts = useMemo(() => {
    const q = query.trim().toLowerCase();
    const c = { all: 0, "Pagi & Petang": 0, Perlindungan: 0, Rezeki: 0 };
    DOA_DB.forEach(d => {
      const matchQ = !q || (
        d.title.toLowerCase().includes(q) ||
        d.arabic.includes(query.trim()) ||
        d.trans.toLowerCase().includes(q) ||
        d.meaning.toLowerCase().includes(q)
      );
      if (matchQ) { c.all++; c[d.category]++; }
    });
    return c;
  }, [query]);

  const resultsLabel = query.trim()
    ? `${filtered.length} keputusan untuk "${query.trim()}"`
    : category !== "all"
    ? `${filtered.length} doa dalam kategori ini`
    : `${filtered.length} doa tersenarai`;

  const q = query.trim();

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

      <section className="doa-hero">
        <div className="doa-hero-content">
          <div className="doa-hero-badge">Panduan Spiritual</div>
          <h2>Koleksi Doa</h2>
          <p>Himpunan doa pilihan daripada Al-Quran dan As-Sunnah untuk diamalkan dalam kehidupan seharian.</p>
        </div>
      </section>

      <div className="controls-section">
        <div className="search-wrapper">
          <svg className="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
          <input
            type="search"
            className="search-input"
            placeholder="Cari tajuk, transliterasi, atau makna doa..."
            autoComplete="off"
            spellCheck={false}
            value={query}
            onChange={e => setQuery(e.target.value)}
          />
          {query && (
            <button className="search-clear visible" aria-label="Padam carian" onClick={() => setQuery("")}>&times;</button>
          )}
        </div>

        <div className="cat-tabs" role="tablist">
          {(["all", "Pagi & Petang", "Perlindungan", "Rezeki"] as Category[]).map(cat => {
            const isActive = category === cat;
            const label = cat === "all" ? "Semua" : cat;
            const count = cat === "all" ? counts.all : counts[cat];
            const cc = catClass(cat);
            return (
              <button
                key={cat}
                className={`cat-tab${cc ? ` ${cc}-tab` : ""}${isActive ? " active" : ""}`}
                data-cat={cat}
                role="tab"
                aria-selected={isActive}
                onClick={() => setCategory(cat)}
              >
                {label}
                <span className="tab-count">{count}</span>
              </button>
            );
          })}
        </div>

        <div className="results-bar">
          <span className="results-count">{resultsLabel}</span>
        </div>
      </div>

      <div className="doa-grid" role="list">
        {filtered.length === 0 ? (
          <div className="empty-state" role="status">
            <div className="empty-state-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
              </svg>
            </div>
            <h4>Tiada Keputusan</h4>
            <p>Cuba cari dengan kata kunci lain atau pilih kategori yang berbeza.</p>
          </div>
        ) : (
          filtered.map((doa, i) => (
            <DoaCard
              key={doa.id}
              doa={doa}
              query={q}
              delay={Math.min(i, 6) * 0.03}
              copied={copiedId === doa.id}
              onShare={() => shareContent(doa.title, doa.arabic, doa.meaning, () => {
                setCopiedId(doa.id);
                setTimeout(() => setCopiedId(null), 2000);
              })}
            />
          ))
        )}
      </div>

      <footer className="app-footer">
        <p>Rujukan daripada <strong>Al-Quran &amp; As-Sunnah</strong>. Sahih Bukhari, Muslim &amp; riwayat muktabar.</p>
        <p className="copyright">&copy; 2026 Aplikasi Waktu Solat Moden. Direka dengan penuh dedikasi.</p>
      </footer>
    </div>
  );
}

function DoaCard({ doa, query, delay, onShare, copied }: { doa: Doa; query: string; delay: number; onShare: () => void; copied: boolean }) {
  const cc = catClass(doa.category);
  return (
    <article className="doa-card" role="listitem" data-id={doa.id} style={{ animationDelay: `${delay}s` }}>
      <div className={`doa-card-strip strip-${cc}`} />
      <div className="doa-card-body">
        <div className="doa-card-header">
          <div className="doa-title" dangerouslySetInnerHTML={{ __html: highlight(doa.title, query) }} />
          <span className={`doa-cat-badge badge-${cc}`}>{doa.category}</span>
        </div>
        <div className="doa-arabic" lang="ar">{doa.arabic}</div>
        <div className="doa-details">
          <div className="detail-block">
            <div className="detail-label">Transliterasi</div>
            <div className="doa-transliteration" dangerouslySetInnerHTML={{ __html: highlight(doa.trans, query) }} />
          </div>
          <div className="detail-block">
            <div className="detail-label">Maksud</div>
            <div className="doa-meaning" dangerouslySetInnerHTML={{ __html: highlight(doa.meaning, query) }} />
          </div>
        </div>
      </div>
      <div className="card-share-footer">
        <button className={`share-btn${copied ? " share-copied" : ""}`} onClick={onShare} aria-label="Kongsi doa ini">
          {copied ? (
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
  );
}
