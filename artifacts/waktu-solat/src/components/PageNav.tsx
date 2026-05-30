import React from "react";
import { Link, useLocation } from "wouter";

export function PageNav() {
  const [location] = useLocation();
  const isHome = location === "/" || location === "";
  const isDoa = location === "/doa";

  return (
    <nav className="page-nav" aria-label="Navigasi utama">
      <Link href="/" className={`page-nav-link${isHome ? " active" : ""}`} aria-current={isHome ? "page" : undefined}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="10"/>
          <polyline points="12 6 12 12 16 14"/>
        </svg>
        Waktu Solat
      </Link>
      <div className="page-nav-divider"/>
      <Link href="/doa" className={`page-nav-link${isDoa ? " active" : ""}`} aria-current={isDoa ? "page" : undefined}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
          <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
        </svg>
        Koleksi Doa
      </Link>
    </nav>
  );
}
