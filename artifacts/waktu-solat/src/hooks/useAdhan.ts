import { useState, useEffect, useRef, useCallback } from "react";

const ADHAN_URLS = [
  "https://www.islamcan.com/audio/adhan/azan1.mp3",
  "https://download.quranicaudio.com/quran/Adhan_Ali_Ahmed_Mullah/001.mp3",
];

let globalAudioCtx: AudioContext | null = null;
let audioUnlocked = false;

function getAudioCtx(): AudioContext {
  if (!globalAudioCtx || globalAudioCtx.state === "closed") {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    globalAudioCtx = new AudioCtx();
  }
  return globalAudioCtx;
}

export function unlockAudioContext() {
  if (audioUnlocked) return;
  try {
    const ctx = getAudioCtx();
    if (ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }
    const buf = ctx.createBuffer(1, 1, 22050);
    const src = ctx.createBufferSource();
    src.buffer = buf;
    src.connect(ctx.destination);
    src.start(0);
    audioUnlocked = true;
  } catch {}
}

export function useAdhan() {
  const [adhanEnabled, setAdhanEnabled] = useState(
    () => localStorage.getItem("adhan_enabled") !== "false"
  );
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Unlock audio on first user interaction (iOS PWA fix)
  useEffect(() => {
    const unlock = () => {
      unlockAudioContext();
      document.removeEventListener("touchstart", unlock, true);
      document.removeEventListener("click", unlock, true);
    };
    document.addEventListener("touchstart", unlock, { once: true, passive: true, capture: true });
    document.addEventListener("click", unlock, { once: true, capture: true });
    return () => {
      document.removeEventListener("touchstart", unlock, true);
      document.removeEventListener("click", unlock, true);
    };
  }, []);

  useEffect(() => {
    localStorage.setItem("adhan_enabled", adhanEnabled ? "true" : "false");
  }, [adhanEnabled]);

  useEffect(() => {
    return () => { stopAdhan(); };
  }, []);

  const stopAdhan = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      audioRef.current = null;
    }
    setIsPlaying(false);
  }, []);

  const tryPlayUrl = (urlIdx: number): Promise<void> => {
    return new Promise((resolve, reject) => {
      if (urlIdx >= ADHAN_URLS.length) { reject(new Error("All URLs failed")); return; }
      const audio = new Audio(ADHAN_URLS[urlIdx]);
      audio.volume = 0.85;
      audio.crossOrigin = "anonymous";
      audio.onended = () => { setIsPlaying(false); audioRef.current = null; };
      audio.onerror = () => { reject(new Error(`URL ${urlIdx} failed`)); };
      audio.oncanplaythrough = () => {
        audioRef.current = audio;
        audio.play().then(() => { setIsPlaying(true); resolve(); }).catch(reject);
      };
      audio.load();
    });
  };

  const playAdhanSynthetic = useCallback(() => {
    try {
      const ctx = getAudioCtx();
      if (ctx.state === "suspended") { ctx.resume().catch(() => {}); }
      const playNote = (freq: number, startTime: number, dur: number, vol = 0.15) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, ctx.currentTime + startTime);
        gain.gain.setValueAtTime(0, ctx.currentTime + startTime);
        gain.gain.linearRampToValueAtTime(vol, ctx.currentTime + startTime + 0.05);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + startTime + dur);
        osc.start(ctx.currentTime + startTime);
        osc.stop(ctx.currentTime + startTime + dur);
      };
      const seq = [
        [392, 0.0, 0.6], [440, 0.5, 0.6], [493.88, 1.0, 0.6],
        [440, 1.6, 0.5], [392, 2.0, 0.8],
        [349.23, 2.8, 0.6], [392, 3.3, 0.6], [440, 3.8, 0.6],
        [392, 4.4, 1.0],
        [440, 5.5, 0.6], [493.88, 6.0, 0.6], [523.25, 6.5, 0.8],
        [493.88, 7.3, 0.5], [440, 7.8, 1.2],
      ];
      seq.forEach(([freq, start, dur]) => playNote(freq, start, dur));
      setIsPlaying(true);
      setTimeout(() => setIsPlaying(false), 9500);
    } catch {}
  }, []);

  const playAdhan = useCallback(async () => {
    stopAdhan();
    if (!adhanEnabled) return;
    unlockAudioContext();
    for (let i = 0; i < ADHAN_URLS.length; i++) {
      try { await tryPlayUrl(i); return; } catch { continue; }
    }
    playAdhanSynthetic();
  }, [adhanEnabled, stopAdhan, playAdhanSynthetic]);

  const testAdhan = useCallback(() => {
    unlockAudioContext();
    stopAdhan();
    playAdhanSynthetic();
  }, [stopAdhan, playAdhanSynthetic]);

  const toggleAdhan = () => setAdhanEnabled(prev => !prev);

  return { adhanEnabled, isPlaying, toggleAdhan, playAdhan, stopAdhan, testAdhan };
}
