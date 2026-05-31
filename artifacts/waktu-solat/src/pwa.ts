import { registerSW } from "virtual:pwa-register";

export function registerPWA() {
  if (import.meta.env.PROD) {
    const updateSW = registerSW({
      onNeedRefresh() {
        // A new version is available — auto-update silently
        updateSW(true);
      },
      onOfflineReady() {
        console.log("[PWA] Aplikasi sedia untuk digunakan tanpa internet.");
      },
      onRegistered(registration) {
        console.log("[PWA] Service Worker berdaftar:", registration);
      },
      onRegisterError(error) {
        console.error("[PWA] Ralat pendaftaran Service Worker:", error);
      },
    });
  }
}
