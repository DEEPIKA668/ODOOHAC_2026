/** Fallback coordinates when Geocoding is skipped (reduces API calls on dashboard). */
const PRESETS: Record<string, { lat: number; lng: number }> = {
  tokyo: { lat: 35.6762, lng: 139.6503 },
  paris: { lat: 48.8566, lng: 2.3522 },
  bali: { lat: -8.4095, lng: 115.1889 },
  chennai: { lat: 13.0827, lng: 80.2707 },
  reykjavik: { lat: 64.1466, lng: -21.9426 },
  lisbon: { lat: 38.7223, lng: -9.1393 },
  seoul: { lat: 37.5665, lng: 126.978 },
};

export function coordsForDestination(destination: string): { lat: number; lng: number } | null {
  const key = destination.toLowerCase();
  for (const [name, coords] of Object.entries(PRESETS)) {
    if (key.includes(name)) return coords;
  }
  return null;
}

export const DEFAULT_MAP_CENTER = { lat: 24.0, lng: 45.0 };
