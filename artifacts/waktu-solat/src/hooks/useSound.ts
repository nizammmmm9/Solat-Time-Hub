import { useState, useEffect } from "react";

export function useSound() {
  const [soundEnabled, setSoundEnabled] = useState(
    () => localStorage.getItem("sound_enabled") === "true"
  );

  useEffect(() => {
    localStorage.setItem("sound_enabled", soundEnabled ? "true" : "false");
  }, [soundEnabled]);

  const playChime = () => {
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const audioCtx = new AudioCtx();
      const notes = [523.25, 659.25, 783.99, 1046.5];
      const duration = 0.18;
      notes.forEach((freq, index) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, audioCtx.currentTime + index * 0.12);
        gain.gain.setValueAtTime(0.12, audioCtx.currentTime + index * 0.12);
        gain.gain.exponentialRampToValueAtTime(
          0.001,
          audioCtx.currentTime + index * 0.12 + duration
        );
        osc.start(audioCtx.currentTime + index * 0.12);
        osc.stop(audioCtx.currentTime + index * 0.12 + duration);
      });
    } catch {
      // Audio not supported
    }
  };

  const toggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    if (next) {
      if ("Notification" in window && Notification.permission !== "granted" && Notification.permission !== "denied") {
        Notification.requestPermission();
      }
      playChime();
    }
  };

  const triggerPrayerAlert = (prayerName: string, location: string) => {
    if (soundEnabled) playChime();
    if (soundEnabled && "Notification" in window && Notification.permission === "granted") {
      try {
        new Notification("Masuk Waktu Solat", {
          body: `Waktu ${prayerName} telah bermula bagi kawasan ${location}.`,
        });
      } catch {
        // Notification failed
      }
    }
  };

  return { soundEnabled, toggleSound, playChime, triggerPrayerAlert };
}
