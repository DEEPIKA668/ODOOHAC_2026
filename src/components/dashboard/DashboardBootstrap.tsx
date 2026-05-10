"use client";

import { useEffect } from "react";
import { useTraveloopStore } from "@/store/useTraveloopStore";

/** Loads weather for the primary trip (or default city) after trips sync. */
export function DashboardBootstrap() {
  const fetchWeather = useTraveloopStore((s) => s.fetchWeather);
  const tripsLoading = useTraveloopStore((s) => s.tripsLoading);
  const tripSig = useTraveloopStore((s) =>
    s.trips.map((t) => `${t.id}:${t.destination}`).join("|")
  );

  useEffect(() => {
    if (!tripsLoading) fetchWeather();
  }, [tripsLoading, tripSig, fetchWeather]);

  return null;
}
