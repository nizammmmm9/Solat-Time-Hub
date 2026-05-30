import { useState, useEffect, useRef, useCallback } from "react";

const MAKKAH_LAT = 21.4225;
const MAKKAH_LON = 39.8262;

export type QiblaStatus =
  | "idle"
  | "locating"
  | "orientation-pending"
  | "active"
  | "no-orientation"
  | "error";

export interface QiblaState {
  status: QiblaStatus;
  bearing: number | null;       // Qibla bearing from north (0-360)
  compassHeading: number | null; // Device compass heading (0-360)
  needleAngle: number | null;   // Rotation for the needle
  distanceKm: number | null;
  accuracy: number | null;
  errorMsg: string | null;
  requestPermission: () => void;
}

function toRad(deg: number) { return deg * (Math.PI / 180); }

function calcBearing(userLat: number, userLon: number): number {
  const φ1 = toRad(userLat);
  const φ2 = toRad(MAKKAH_LAT);
  const Δλ = toRad(MAKKAH_LON - userLon);
  const y = Math.sin(Δλ) * Math.cos(φ2);
  const x = Math.cos(φ1) * Math.sin(φ2) - Math.sin(φ1) * Math.cos(φ2) * Math.cos(Δλ);
  return ((Math.atan2(y, x) * 180) / Math.PI + 360) % 360;
}

function calcDistanceKm(userLat: number, userLon: number): number {
  const R = 6371;
  const dLat = toRad(MAKKAH_LAT - userLat);
  const dLon = toRad(MAKKAH_LON - userLon);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(userLat)) * Math.cos(toRad(MAKKAH_LAT)) * Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export function useQibla(): QiblaState {
  const [status, setStatus] = useState<QiblaStatus>("idle");
  const [bearing, setBearing] = useState<number | null>(null);
  const [compassHeading, setCompassHeading] = useState<number | null>(null);
  const [distanceKm, setDistanceKm] = useState<number | null>(null);
  const [accuracy, setAccuracy] = useState<number | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const orientationStarted = useRef(false);

  const handleOrientation = useCallback((e: DeviceOrientationEvent) => {
    let heading: number | null = null;

    if ((e as DeviceOrientationEvent & { webkitCompassHeading?: number }).webkitCompassHeading != null) {
      heading = (e as DeviceOrientationEvent & { webkitCompassHeading?: number }).webkitCompassHeading!;
    } else if (e.alpha != null) {
      heading = (360 - e.alpha) % 360;
    }

    if (heading !== null) {
      setCompassHeading(heading);
      setStatus("active");
    }
  }, []);

  const startOrientation = useCallback(() => {
    if (orientationStarted.current) return;
    orientationStarted.current = true;
    window.addEventListener("deviceorientationevent" in window
      ? "deviceorientation"
      : "deviceorientationabsolute", handleOrientation as EventListener, true);
  }, [handleOrientation]);

  const requestPermission = useCallback(async () => {
    const DOE = DeviceOrientationEvent as unknown as {
      requestPermission?: () => Promise<string>;
    };
    if (typeof DOE.requestPermission === "function") {
      try {
        const perm = await DOE.requestPermission();
        if (perm === "granted") {
          startOrientation();
        } else {
          setStatus("no-orientation");
        }
      } catch {
        setStatus("no-orientation");
      }
    } else {
      startOrientation();
    }
  }, [startOrientation]);

  // Step 1: Geolocate
  useEffect(() => {
    setStatus("locating");
    if (!navigator.geolocation) {
      setErrorMsg("Peranti anda tidak menyokong Geolocation.");
      setStatus("error");
      return;
    }
    const wid = navigator.geolocation.watchPosition(
      (pos) => {
        const { latitude, longitude, accuracy: acc } = pos.coords;
        setBearing(calcBearing(latitude, longitude));
        setDistanceKm(calcDistanceKm(latitude, longitude));
        setAccuracy(acc);

        // Step 2: Orientation
        const DOE = DeviceOrientationEvent as unknown as {
          requestPermission?: () => Promise<string>;
        };
        if (typeof DOE.requestPermission === "function") {
          // iOS 13+ — needs user gesture
          setStatus("orientation-pending");
        } else {
          setStatus("orientation-pending");
          startOrientation();
        }
      },
      (err) => {
        if (err.code === err.PERMISSION_DENIED) {
          setErrorMsg("Kebenaran lokasi ditolak. Sila benarkan akses lokasi dalam tetapan pelayar anda.");
        } else {
          setErrorMsg("Tidak dapat mendapatkan lokasi anda. Pastikan GPS diaktifkan.");
        }
        setStatus("error");
      },
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 30000 }
    );
    return () => {
      navigator.geolocation.clearWatch(wid);
      window.removeEventListener("deviceorientation", handleOrientation as EventListener, true);
      window.removeEventListener("deviceorientationabsolute", handleOrientation as EventListener, true);
    };
  }, []);

  const needleAngle =
    bearing !== null && compassHeading !== null
      ? (bearing - compassHeading + 360) % 360
      : bearing; // fallback: show static bearing from north

  return {
    status,
    bearing,
    compassHeading,
    needleAngle,
    distanceKm,
    accuracy,
    errorMsg,
    requestPermission,
  };
}
