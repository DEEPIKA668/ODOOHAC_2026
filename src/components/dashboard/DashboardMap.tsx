"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  GoogleMap,
  Marker,
  Polyline,
  useJsApiLoader,
} from "@react-google-maps/api";
import type { Trip } from "@/types/traveloop";
import {
  coordsForDestination,
  DEFAULT_MAP_CENTER,
} from "@/lib/geo-presets";
import { useTraveloopStore } from "@/store/useTraveloopStore";

const mapContainerStyle: React.CSSProperties = {
  width: "100%",
  height: "100%",
  borderRadius: "1rem",
};

type MapPoint = {
  lat: number;
  lng: number;
  title: string;
  destination: string;
};

function tripSignature(trips: Trip[]) {
  return trips
    .filter((t) => t.status === "upcoming" || t.status === "active")
    .map((t) => `${t.id}:${t.destination}:${t.status}`)
    .join("|");
}

function MapFallback({ reason }: { reason?: string }) {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#0a0a0a]/60 rounded-2xl z-0">
      <p className="text-gray-500 font-medium z-10 text-center px-6">
        {reason ??
          "Add NEXT_PUBLIC_GOOGLE_MAPS_API_KEY to .env.local for the live intelligence map."}
      </p>
      <div className="absolute top-1/2 left-1/4 w-32 h-32 bg-primary/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute top-1/3 right-1/3 w-48 h-48 bg-secondary/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-40 h-40 bg-green-500/10 rounded-full blur-3xl animate-pulse" />
    </div>
  );
}

function GeocodedTripMap({ trips }: { trips: Trip[] }) {
  const mapRef = useRef<google.maps.Map | null>(null);
  const [points, setPoints] = useState<MapPoint[]>([]);
  const [geoPhase, setGeoPhase] = useState<"idle" | "resolving" | "ready">(
    "idle"
  );

  const sig = useMemo(() => tripSignature(trips), [trips]);

  useEffect(() => {
    let cancelled = false;
    const active = trips.filter(
      (t) => t.status === "upcoming" || t.status === "active"
    );

    if (active.length === 0) {
      setPoints([]);
      setGeoPhase("ready");
      return;
    }

    setPoints([]);
    setGeoPhase("resolving");

    const geocoder = new google.maps.Geocoder();

    const resolveOne = (t: Trip): Promise<MapPoint | null> =>
      new Promise((resolve) => {
        const preset = coordsForDestination(t.destination);
        if (preset) {
          resolve({
            ...preset,
            title: t.title,
            destination: t.destination,
          });
          return;
        }
        if (!t.destination?.trim()) {
          resolve(null);
          return;
        }
        geocoder.geocode({ address: t.destination }, (results, status) => {
          if (
            status === google.maps.GeocoderStatus.OK &&
            results?.[0]?.geometry?.location
          ) {
            const loc = results[0].geometry.location;
            resolve({
              lat: loc.lat(),
              lng: loc.lng(),
              title: t.title,
              destination: t.destination,
            });
          } else {
            resolve(null);
          }
        });
      });

    void (async () => {
      const resolved = await Promise.all(active.map(resolveOne));
      if (cancelled) return;
      setPoints(resolved.filter(Boolean) as MapPoint[]);
      setGeoPhase("ready");
    })();

    return () => {
      cancelled = true;
    };
  }, [sig, trips]);

  const center = useMemo(() => {
    if (!points.length) return DEFAULT_MAP_CENTER;
    const lat = points.reduce((s, p) => s + p.lat, 0) / points.length;
    const lng = points.reduce((s, p) => s + p.lng, 0) / points.length;
    return { lat, lng };
  }, [points]);

  const path = useMemo(
    () => points.map((p) => ({ lat: p.lat, lng: p.lng })),
    [points]
  );

  const fitMapToPoints = useCallback((map: google.maps.Map, pts: MapPoint[]) => {
    if (pts.length === 0) {
      map.setCenter(DEFAULT_MAP_CENTER);
      map.setZoom(2);
      return;
    }
    if (pts.length === 1) {
      map.setCenter({ lat: pts[0].lat, lng: pts[0].lng });
      map.setZoom(6);
      return;
    }
    const bounds = new google.maps.LatLngBounds();
    pts.forEach((p) => bounds.extend({ lat: p.lat, lng: p.lng }));
    map.fitBounds(bounds, 56);
  }, []);

  const onLoad = useCallback((map: google.maps.Map) => {
    mapRef.current = map;
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || geoPhase !== "ready") return;
    fitMapToPoints(map, points);
  }, [points, geoPhase, fitMapToPoints]);

  if (geoPhase === "resolving" && points.length === 0) {
    return (
      <div className="absolute inset-0 flex flex-col items-center justify-center rounded-2xl bg-black/40 z-0 gap-2">
        <p className="text-gray-400 text-sm animate-pulse">
          Geocoding trip orbit…
        </p>
        <p className="text-[11px] text-gray-600">
          Google Geocoding · any destination string
        </p>
      </div>
    );
  }

  return (
    <GoogleMap
      mapContainerStyle={mapContainerStyle}
      center={center}
      zoom={points.length ? 4 : 2}
      onLoad={onLoad}
      options={{
        disableDefaultUI: false,
        zoomControl: true,
        mapTypeControl: false,
        streetViewControl: false,
        fullscreenControl: false,
        styles: [
          { elementType: "geometry", stylers: [{ color: "#242f3e" }] },
          { elementType: "labels.text.stroke", stylers: [{ color: "#242f3e" }] },
          { elementType: "labels.text.fill", stylers: [{ color: "#746855" }] },
          {
            featureType: "water",
            elementType: "geometry",
            stylers: [{ color: "#17263c" }],
          },
        ],
      }}
    >
      {points.map((p) => (
        <Marker
          key={`${p.destination}-${p.title}`}
          position={{ lat: p.lat, lng: p.lng }}
          title={p.title}
        />
      ))}
      {path.length > 1 ? (
        <Polyline
          path={path}
          options={{
            strokeColor: "#6366f1",
            strokeOpacity: 0.85,
            strokeWeight: 2,
            geodesic: true,
          }}
        />
      ) : null}
    </GoogleMap>
  );
}

function LiveMap({ apiKey, trips }: { apiKey: string; trips: Trip[] }) {
  const { isLoaded, loadError } = useJsApiLoader({
    id: "traveloop-google-maps",
    googleMapsApiKey: apiKey,
  });

  if (loadError) {
    return (
      <MapFallback reason="Map failed to load — check API key restrictions in Google Cloud." />
    );
  }

  if (!isLoaded) {
    return (
      <div className="absolute inset-0 flex items-center justify-center rounded-2xl bg-black/40 z-0">
        <p className="text-gray-400 text-sm animate-pulse">Initializing map…</p>
      </div>
    );
  }

  return <GeocodedTripMap trips={trips} />;
}

export function DashboardMap({ trips }: { trips: Trip[] }) {
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

  if (!apiKey) {
    return <MapFallback />;
  }

  return <LiveMap apiKey={apiKey} trips={trips} />;
}

export function DashboardMapSection() {
  const trips = useTraveloopStore((s) => s.trips);
  return (
    <div className="flex-1 min-h-[420px] relative rounded-2xl overflow-hidden border border-white/5">
      <DashboardMap trips={trips} />
    </div>
  );
}
