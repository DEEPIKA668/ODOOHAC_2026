"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useTraveloopStore } from "@/store/useTraveloopStore";

export function UpcomingTripsPanel() {
  const trips = useTraveloopStore((s) => s.trips);
  const loading = useTraveloopStore((s) => s.tripsLoading);
  const upcoming = trips.filter((t) => t.status !== "completed").slice(0, 4);

  return (
    <div className="h-[240px] glass-panel rounded-3xl p-6 overflow-hidden flex flex-col">
      <div className="flex items-center justify-between mb-4 shrink-0">
        <h2 className="text-xl font-bold text-white">Upcoming Trips</h2>
        <Link
          href="/trips"
          className="text-xs text-secondary hover:text-secondary/80 font-medium"
        >
          View all
        </Link>
      </div>
      <div className="space-y-2 overflow-y-auto no-scrollbar max-h-[180px] flex-1">
        {loading && (
          <p className="text-sm text-gray-500 animate-pulse">Syncing orbit…</p>
        )}
        {!loading && upcoming.length === 0 && (
          <p className="text-sm text-gray-500">
            No upcoming trips — spawn one from Create Trip.
          </p>
        )}
        {upcoming.map((trip, i) => (
          <motion.div
            key={trip.id}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <Link href={`/trip?id=${trip.id}`}>
              <div
                className={`glass p-3 rounded-2xl border-l-2 hover:bg-white/10 transition-colors cursor-pointer ${
                  trip.aiOptimized ? "border-primary" : "border-white/10"
                }`}
              >
                <div className="flex justify-between items-start mb-1">
                  <h3 className="font-medium text-white text-sm">{trip.title}</h3>
                  {trip.aiOptimized && (
                    <span className="text-xs bg-primary/20 text-primary px-2 py-1 rounded-full shrink-0 ml-2">
                      AI
                    </span>
                  )}
                </div>
                <p className="text-xs text-gray-400">
                  {trip.startDate} - {trip.endDate}
                </p>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
