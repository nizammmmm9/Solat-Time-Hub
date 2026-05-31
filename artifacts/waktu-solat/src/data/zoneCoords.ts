export interface ZoneCoord {
  code: string;
  lat: number;
  lon: number;
}

export const ZONE_COORDS: ZoneCoord[] = [
  { code: "JHR01", lat: 1.97,  lon: 104.00 },
  { code: "JHR02", lat: 1.55,  lon: 103.72 },
  { code: "JHR03", lat: 1.80,  lon: 103.40 },
  { code: "JHR04", lat: 2.10,  lon: 103.00 },
  { code: "KDH01", lat: 6.12,  lon: 100.37 },
  { code: "KDH02", lat: 5.65,  lon: 100.50 },
  { code: "KDH03", lat: 5.80,  lon: 100.65 },
  { code: "KDH04", lat: 5.67,  lon: 100.91 },
  { code: "KDH05", lat: 5.42,  lon: 100.60 },
  { code: "KDH06", lat: 6.35,  lon: 99.80  },
  { code: "KDH07", lat: 5.80,  lon: 100.45 },
  { code: "KTN01", lat: 6.12,  lon: 102.24 },
  { code: "KTN02", lat: 4.87,  lon: 101.97 },
  { code: "MLK01", lat: 2.20,  lon: 102.25 },
  { code: "NGS01", lat: 2.73,  lon: 102.23 },
  { code: "NGS02", lat: 2.97,  lon: 102.10 },
  { code: "NGS03", lat: 2.55,  lon: 101.93 },
  { code: "PHG01", lat: 2.83,  lon: 104.17 },
  { code: "PHG02", lat: 3.81,  lon: 103.33 },
  { code: "PHG03", lat: 3.53,  lon: 102.42 },
  { code: "PHG04", lat: 3.83,  lon: 101.98 },
  { code: "PHG05", lat: 3.73,  lon: 101.70 },
  { code: "PHG06", lat: 4.47,  lon: 101.38 },
  { code: "PRK01", lat: 3.82,  lon: 101.22 },
  { code: "PRK02", lat: 4.60,  lon: 101.08 },
  { code: "PRK03", lat: 5.43,  lon: 101.13 },
  { code: "PRK04", lat: 5.35,  lon: 101.25 },
  { code: "PRK05", lat: 5.02,  lon: 100.48 },
  { code: "PRK06", lat: 4.23,  lon: 100.65 },
  { code: "PRK07", lat: 4.03,  lon: 101.02 },
  { code: "PLS01", lat: 6.40,  lon: 100.20 },
  { code: "PNG01", lat: 5.42,  lon: 100.33 },
  { code: "SGR01", lat: 3.18,  lon: 101.55 },
  { code: "SGR02", lat: 3.02,  lon: 101.60 },
  { code: "SGR03", lat: 2.72,  lon: 101.58 },
  { code: "SGR04", lat: 3.32,  lon: 101.53 },
  { code: "SGR05", lat: 3.33,  lon: 101.37 },
  { code: "SGR06", lat: 3.65,  lon: 101.38 },
  { code: "SGR07", lat: 3.05,  lon: 101.35 },
  { code: "SGR08", lat: 3.35,  lon: 101.93 },
  { code: "SGR09", lat: 3.50,  lon: 101.77 },
  { code: "TRG01", lat: 5.31,  lon: 103.14 },
  { code: "TRG02", lat: 5.00,  lon: 103.07 },
  { code: "TRG03", lat: 4.47,  lon: 103.43 },
  { code: "TRG04", lat: 4.15,  lon: 103.38 },
  { code: "SBH01", lat: 6.12,  lon: 117.17 },
  { code: "SBH02", lat: 5.83,  lon: 118.12 },
  { code: "SBH03", lat: 4.38,  lon: 118.12 },
  { code: "SBH04", lat: 5.55,  lon: 118.37 },
  { code: "SBH05", lat: 5.12,  lon: 117.08 },
  { code: "SBH06", lat: 5.97,  lon: 116.07 },
  { code: "SBH07", lat: 6.18,  lon: 116.73 },
  { code: "SBH08", lat: 5.85,  lon: 116.55 },
  { code: "SBH09", lat: 5.33,  lon: 116.32 },
  { code: "SBH10", lat: 5.48,  lon: 115.73 },
  { code: "SRW01", lat: 1.55,  lon: 110.35 },
  { code: "SRW02", lat: 2.30,  lon: 111.83 },
  { code: "SRW03", lat: 1.55,  lon: 110.25 },
  { code: "SRW04", lat: 3.33,  lon: 113.05 },
  { code: "SRW05", lat: 2.30,  lon: 112.42 },
  { code: "SRW06", lat: 4.35,  lon: 113.99 },
  { code: "SRW07", lat: 3.08,  lon: 114.40 },
  { code: "KUL01", lat: 3.17,  lon: 101.67 },
  { code: "LBN01", lat: 5.28,  lon: 115.23 },
  { code: "PJY01", lat: 2.93,  lon: 101.70 },
];

export function findNearestZone(lat: number, lon: number): string {
  let best = ZONE_COORDS[0].code;
  let bestDist = Infinity;
  for (const z of ZONE_COORDS) {
    const d = (z.lat - lat) ** 2 + (z.lon - lon) ** 2;
    if (d < bestDist) { bestDist = d; best = z.code; }
  }
  return best;
}
