"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Building2,
  MapPinned,
  Ticket,
  Waves,
  Sparkles,
  ArrowRight,
  Hotel,
  Loader2,
} from "lucide-react";

const cities = [
  { name: "Chennai", tagline: "Marina circuits · filter coffee AI mesh", score: 94 },
  { name: "Reykjavik", tagline: "Aurora windows · geothermal pacing", score: 91 },
  { name: "Lisbon", tagline: "Hills & trams · sunset routing", score: 89 },
  { name: "Seoul", tagline: "Night markets · hyper-local food graph", score: 96 },
];

const activities = [
  {
    title: "Hidden cafés near Marina Beach",
    agent: "Food Discovery Agent",
    eta: "18 min insert",
    vibe: "Rain-aware patio pivot",
  },
  {
    title: "Ridge hike with wind shear guard",
    agent: "Safety Agent",
    eta: "Morning slot",
    vibe: "Weather Prediction Agent cleared",
  },
  {
    title: "Night gallery sprint",
    agent: "Time Optimization Agent",
    eta: "90 min",
    vibe: "Crowd heatmap: low density",
  },
  {
    title: "Budget-flex omakase upgrade",
    agent: "Budget Agent",
    eta: "+$120 scenario",
    vibe: "What-If Simulator approved",
  },
];

type BookingStay = {
  id: string;
  name: string;
  city: string;
  rating: number;
  priceFrom: number;
  currency: string;
};

type BookingResponse = {
  source: string;
  destination?: string;
  accommodations?: BookingStay[];
  message?: string;
  note?: string;
};

export function CityAndActivitySearch() {
  const searchParams = useSearchParams();
  const [cityQuery, setCityQuery] = useState("");
  const [activityQuery, setActivityQuery] = useState("");
  const [liveDestination, setLiveDestination] = useState<string | null>(null);
  const [booking, setBooking] = useState<BookingResponse | null>(null);
  const [bookingLoading, setBookingLoading] = useState(false);

  const urlDestination =
    searchParams.get("destination")?.trim() ||
    searchParams.get("q")?.trim() ||
    "";

  const loadBooking = useCallback(async (destination: string) => {
    setLiveDestination(destination);
    setBookingLoading(true);
    try {
      const res = await fetch(
        `/api/booking/search?destination=${encodeURIComponent(destination)}`
      );
      const data = (await res.json()) as BookingResponse;
      if (!res.ok) {
        setBooking({
          source: "error",
          message: `Request failed (${res.status}).`,
          accommodations: [],
        });
        return;
      }
      setBooking(data);
    } catch {
      setBooking({
        source: "error",
        message: "Could not reach booking API. Check your connection.",
        accommodations: [],
      });
    } finally {
      setBookingLoading(false);
    }
  }, []);

  const autoSeeded = useRef(false);

  useEffect(() => {
    if (!urlDestination) return;
    setCityQuery(urlDestination);
    void loadBooking(urlDestination);
  }, [urlDestination, loadBooking]);

  /** First visit to Explore (no ?destination=) — show demo cards immediately. */
  useEffect(() => {
    if (urlDestination || autoSeeded.current) return;
    autoSeeded.current = true;
    const defaultCity = cities[0]?.name ?? "Chennai";
    void loadBooking(defaultCity);
  }, [urlDestination, loadBooking]);

  const cityHits = useMemo(() => {
    const q = cityQuery.trim().toLowerCase();
    if (!q) return cities;
    return cities.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.tagline.toLowerCase().includes(q)
    );
  }, [cityQuery]);

  const activityHits = useMemo(() => {
    const q = activityQuery.trim().toLowerCase();
    if (!q) return activities;
    return activities.filter(
      (a) =>
        a.title.toLowerCase().includes(q) ||
        a.agent.toLowerCase().includes(q)
    );
  }, [activityQuery]);

  return (
    <div className="flex flex-col gap-8">
    <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
      <div className="glass-panel rounded-3xl p-6 md:p-8 border border-white/10">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 rounded-2xl bg-primary/15 border border-primary/25">
            <Building2 className="w-6 h-6 text-primary" />
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-gray-500">
              City intelligence
            </p>
            <h2 className="text-xl font-bold text-white">City search</h2>
          </div>
        </div>

        <div className="relative mb-6">
          <MapPinned className="absolute left-4 top-3.5 w-5 h-5 text-gray-500" />
          <input
            value={cityQuery}
            onChange={(e) => setCityQuery(e.target.value)}
            placeholder='Try "Chennai" or "sunset rails"'
            className="w-full pl-12 pr-4 py-3 rounded-2xl bg-white/5 border border-white/10 text-white placeholder:text-gray-600 focus:outline-none focus:ring-2 focus:ring-primary/40"
          />
        </div>

        <div className="space-y-3">
          <AnimatePresence mode="popLayout">
            {cityHits.map((c, i) => (
              <motion.button
                key={c.name}
                layout
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ delay: i * 0.05 }}
                type="button"
                onClick={() => loadBooking(c.name)}
                className="w-full text-left glass rounded-2xl p-4 border border-white/10 hover:border-primary/40 transition-colors group"
              >
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-white font-semibold">{c.name}</p>
                    <p className="text-sm text-gray-400 mt-1">{c.tagline}</p>
                  </div>
                  <span className="text-xs font-bold px-3 py-1 rounded-full bg-secondary/15 text-secondary border border-secondary/30">
                    AI {c.score}
                  </span>
                </div>
                <div className="mt-3 flex items-center gap-2 text-xs text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                  <Sparkles className="w-4 h-4" />
                  Drop into itinerary canvas
                  <ArrowRight className="w-4 h-4" />
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </div>
      </div>

      <div className="glass-panel rounded-3xl p-6 md:p-8 border border-white/10">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 rounded-2xl bg-secondary/15 border border-secondary/25">
            <Ticket className="w-6 h-6 text-secondary" />
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-gray-500">
              Experience graph
            </p>
            <h2 className="text-xl font-bold text-white">Activity search</h2>
          </div>
        </div>

        <div className="relative mb-6">
          <Waves className="absolute left-4 top-3.5 w-5 h-5 text-gray-500" />
          <input
            value={activityQuery}
            onChange={(e) => setActivityQuery(e.target.value)}
            placeholder='Try "hidden cafes" or "What If budget"'
            className="w-full pl-12 pr-4 py-3 rounded-2xl bg-white/5 border border-white/10 text-white placeholder:text-gray-600 focus:outline-none focus:ring-2 focus:ring-secondary/40"
          />
        </div>

        <div className="space-y-3">
          {activityHits.map((a, i) => (
            <motion.div
              key={a.title}
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.06 }}
              className="rounded-2xl p-4 bg-gradient-to-br from-white/[0.06] to-transparent border border-white/10"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-white font-medium">{a.title}</p>
                  <p className="text-xs text-secondary mt-2">{a.agent}</p>
                </div>
                <span className="text-[10px] uppercase tracking-wider px-2 py-1 rounded-lg bg-white/5 border border-white/10 text-gray-300 whitespace-nowrap">
                  {a.eta}
                </span>
              </div>
              <p className="text-xs text-gray-400 mt-3">{a.vibe}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>

      <div className="glass-panel rounded-3xl p-6 md:p-8 border border-white/10">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-3 rounded-2xl bg-emerald-500/15 border border-emerald-400/25">
            <Hotel className="w-6 h-6 text-emerald-400" />
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-gray-500">
              Booking.com connectivity
            </p>
            <h2 className="text-xl font-bold text-white">
              Live stays &amp; rates
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Tap a city above or load a sample — uses partner API when{" "}
              <code className="text-gray-400">BOOKING_*</code> env vars are set;{" "}
              <a
                className="text-primary hover:underline"
                href="https://developers.booking.com/"
                target="_blank"
                rel="noreferrer"
              >
                developers.booking.com
              </a>
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-3 mb-6">
          {cities.map((c) => (
            <button
              key={`bk-${c.name}`}
              type="button"
              onClick={() => loadBooking(c.name)}
              className={`text-xs px-4 py-2 rounded-full border transition-colors ${
                liveDestination === c.name
                  ? "border-primary bg-primary/20 text-white"
                  : "border-white/10 text-gray-400 hover:border-white/30"
              }`}
            >
              {c.name}
            </button>
          ))}
        </div>

        {bookingLoading ? (
          <div className="flex items-center gap-2 text-gray-400 text-sm py-8 justify-center">
            <Loader2 className="w-5 h-5 animate-spin text-primary" />
            Pulling inventory for {liveDestination ?? "…"}
          </div>
        ) : booking?.source === "error" ? (
          <p className="text-sm text-red-300/90 py-6 text-center">
            {booking.message ?? "Something went wrong loading stays."}
          </p>
        ) : booking?.accommodations?.length ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {booking.accommodations.map((h, i) => (
              <motion.div
                key={h.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
                className="rounded-2xl p-4 bg-gradient-to-br from-white/[0.07] to-transparent border border-white/10"
              >
                <p className="text-white font-semibold">{h.name}</p>
                <p className="text-xs text-gray-500 mt-1">{h.city}</p>
                <div className="flex items-center justify-between mt-4">
                  <span className="text-xs text-secondary">
                    ★ {h.rating.toFixed(1)}
                  </span>
                  <span className="text-sm font-bold text-white">
                    from {h.currency} {h.priceFrom}
                    <span className="text-gray-500 font-normal text-xs">
                      / night
                    </span>
                  </span>
                </div>
                <p className="text-[10px] uppercase tracking-wider text-gray-600 mt-3">
                  {booking.source === "demo" || booking.source === "booking_error"
                    ? "Demo rates"
                    : "Partner feed"}
                </p>
              </motion.div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-gray-500 py-6 text-center">
            Select a city chip to preview accommodation cards.
          </p>
        )}

        {booking?.message && booking.source === "demo" ? (
          <p className="text-xs text-amber-200/80 mt-4 bg-amber-500/10 border border-amber-500/20 rounded-xl px-3 py-2">
            {booking.message}
          </p>
        ) : null}
        {booking?.note ? (
          <p className="text-xs text-cyan-200/80 mt-3 bg-cyan-500/10 border border-cyan-500/20 rounded-xl px-3 py-2">
            {booking.note}
          </p>
        ) : null}
      </div>
    </div>
  );
}
