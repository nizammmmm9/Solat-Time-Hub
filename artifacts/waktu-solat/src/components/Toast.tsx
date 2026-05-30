import React, { useState, useEffect } from "react";

interface ToastData {
  title: string;
  body: string;
}

interface ToastProps {
  toast: ToastData | null;
  onClose: () => void;
}

export function Toast({ toast, onClose }: ToastProps) {
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(onClose, 8000);
    return () => clearTimeout(timer);
  }, [toast, onClose]);

  if (!toast) return null;

  return (
    <div className="toast-notification">
      <div className="toast-icon">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ width: 20, height: 20 }}>
          <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9zm-9.73 13a3 3 0 0 0 5.46 0"/>
        </svg>
      </div>
      <div className="toast-content">
        <h4>{toast.title}</h4>
        <p dangerouslySetInnerHTML={{ __html: toast.body }} />
      </div>
      <button className="toast-close-btn" onClick={onClose}>&times;</button>
    </div>
  );
}
