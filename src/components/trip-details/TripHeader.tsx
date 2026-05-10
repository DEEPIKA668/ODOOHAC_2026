"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { MapPin, Edit2, Share2, Download } from "lucide-react";
import type { Trip } from "@/types/traveloop";

interface TripHeaderProps {
  trip?: Trip | null;
}

export function TripHeader({ trip }: TripHeaderProps) {
  const budgetPct =
    trip && trip.budget > 0
      ? Math.round(Math.min(100, (trip.spent / trip.budget) * 100))
      : null;

  const title = trip?.title ?? "Neo-Tokyo Cyberpunk Tour";
  const destination = trip?.destination ?? "Tokyo, Japan";
  const dates =
    trip?.startDate && trip?.endDate
      ? `${trip.startDate} – ${trip.endDate}`
      : "October 12 - 20, 2024 • 8 Days";

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-panel p-8 rounded-3xl relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 blur-[100px] rounded-full" />

      <div className="relative z-10">
        <div className="flex items-start justify-between mb-6 flex-wrap gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <MapPin className="w-6 h-6 text-secondary" />
              <span className="text-sm text-gray-400">{destination}</span>
            </div>
            <h1 className="text-4xl font-bold text-white mb-2">{title}</h1>
            <p className="text-gray-400">{dates}</p>
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              className="p-3 rounded-xl hover:bg-white/10 transition-colors text-gray-400 hover:text-white"
              aria-label="Edit trip"
            >
              <Edit2 className="w-5 h-5" />
            </button>
            <Link
              href="/share/neo-tokyo-preview"
              className="p-3 rounded-xl hover:bg-white/10 transition-colors text-gray-400 hover:text-white inline-flex"
              aria-label="Share trip"
            >
              <Share2 className="w-5 h-5" />
            </Link>
            <button
              type="button"
              className="p-3 rounded-xl hover:bg-white/10 transition-colors text-gray-400 hover:text-white"
              aria-label="Download"
            >
              <Download className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-6 border-t border-white/10">
          <div>
            <p className="text-xs text-gray-400 mb-1">Budget Status</p>
            <p className="text-lg font-bold text-white">
              {budgetPct != null ? `${budgetPct}% utilized` : "88% Spent"}
            </p>
          </div>
          <div>
            <p className="text-xs text-gray-400 mb-1">Travelers</p>
            <p className="text-lg font-bold text-white">
              {trip?.participants ?? 2} People
            </p>
          </div>
          <div>
            <p className="text-xs text-gray-400 mb-1">Activities</p>
            <p className="text-lg font-bold text-white">24 Planned</p>
          </div>
          <div>
            <p className="text-xs text-gray-400 mb-1">AI orbit</p>
            <p className="text-lg font-bold text-white">
              {trip?.aiOptimized ? "Optimized" : "Manual"}
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
