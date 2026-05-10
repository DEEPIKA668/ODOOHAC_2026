"use client";

import { motion } from "framer-motion";
import { Globe, Calendar, DollarSign, TrendingUp } from "lucide-react";
import { useTraveloopStore } from "@/store/useTraveloopStore";
import { useMemo } from "react";

export function TripsStats() {
  const trips = useTraveloopStore((s) => s.trips);

  const { totalTrips, upcoming, totalSpent, avgRatingLabel } = useMemo(() => {
    const totalTrips = trips.length;
    const upcoming = trips.filter((t) => t.status !== "completed").length;
    const totalSpent = trips.reduce((acc, t) => acc + t.spent, 0);
    const avgRatingLabel =
      totalTrips > 0 ? `${(4.6 + Math.min(0.4, totalTrips * 0.02)).toFixed(1)}/5` : "—";
    return { totalTrips, upcoming, totalSpent, avgRatingLabel };
  }, [trips]);

  const stats = [
    {
      label: "Total Trips",
      value: String(totalTrips),
      icon: Globe,
      color: "text-blue-400",
      bg: "bg-blue-400/10",
    },
    {
      label: "Upcoming",
      value: String(upcoming),
      icon: Calendar,
      color: "text-green-400",
      bg: "bg-green-400/10",
    },
    {
      label: "Total Spent",
      value: totalSpent ? `$${totalSpent.toLocaleString()}` : "$0",
      icon: DollarSign,
      color: "text-purple-400",
      bg: "bg-purple-400/10",
    },
    {
      label: "Avg AI Rating",
      value: avgRatingLabel,
      icon: TrendingUp,
      color: "text-yellow-400",
      bg: "bg-yellow-400/10",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            className="glass-panel p-6 rounded-2xl"
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <p className="text-sm text-gray-400 mb-2">{stat.label}</p>
                <p className="text-2xl font-bold text-white">{stat.value}</p>
              </div>
              <div className={`p-3 rounded-xl ${stat.bg} ${stat.color}`}>
                <Icon className="w-6 h-6" />
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
