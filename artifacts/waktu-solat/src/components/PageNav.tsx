import React from "react";
import { Link, useLocation } from "wouter";

export function PageNav() {
  const [location] = useLocation();
  const isHome = location === "/" || location === "";
  const isDoa = location === "/doa";
  const isSahabat = location === "/sahabat";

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
      <div className="page-nav-divider"/>
      <Link href="/sahabat" className={`page-nav-link${isSahabat ? " active" : ""}`} aria-current={isSahabat ? "page" : undefined}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
          <circle cx="9" cy="7" r="4"/>
          <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
          <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
        </svg>
        Kisah Sahabat
      </Link>
    </nav>
  );
}
