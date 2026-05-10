"use client";
import { motion } from "framer-motion";
import { AlertCircle, CheckCircle, Clock } from "lucide-react";

export function TripOverview() {
  const stats = [
    {
      title: "AI Health Check",
      status: "Excellent",
      icon: CheckCircle,
      color: "text-green-400",
      description: "Everything is optimized and on track",
    },
    {
      title: "Weather Alert",
      status: "Rainy Day 3",
      icon: AlertCircle,
      color: "text-yellow-400",
      description: "Indoor activities recommended. Itinerary auto-adjusted",
    },
    {
      title: "Next Activity",
      status: "In 2 Hours",
      icon: Clock,
      color: "text-blue-400",
      description: "teamLab Planets TOKYO - Museum Experience",
    },
  ];

  return (
    <div className="glass-panel p-6 rounded-3xl">
      <h2 className="text-2xl font-bold text-white mb-6">Trip Overview</h2>

      <div className="space-y-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors flex items-start gap-4"
            >
              <Icon className={`w-6 h-6 ${stat.color} flex-shrink-0 mt-0.5`} />
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <p className="font-medium text-white">{stat.title}</p>
                  <span className={`text-sm font-bold ${stat.color}`}>
                    {stat.status}
                  </span>
                </div>
                <p className="text-xs text-gray-400">{stat.description}</p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
