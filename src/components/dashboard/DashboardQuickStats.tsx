"use client";
import { motion } from "framer-motion";
import { Calendar, MapPin, Zap, TrendingUp } from "lucide-react";

const stats = [
  {
    label: "Days Until Next Trip",
    value: "45",
    icon: Calendar,
    color: "text-blue-400",
    bg: "bg-blue-400/10",
  },
  {
    label: "Destinations Explored",
    value: "12",
    icon: MapPin,
    color: "text-green-400",
    bg: "bg-green-400/10",
  },
  {
    label: "AI Optimizations Done",
    value: "8",
    icon: Zap,
    color: "text-purple-400",
    bg: "bg-purple-400/10",
  },
  {
    label: "Savings This Year",
    value: "$2,450",
    icon: TrendingUp,
    color: "text-yellow-400",
    bg: "bg-yellow-400/10",
  },
];

export function DashboardQuickStats() {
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
            className="glass-panel p-5 rounded-2xl hover:border-primary/50 transition-all group cursor-pointer"
          >
            <div className="flex items-start justify-between mb-3">
              <div className={`p-2.5 rounded-lg ${stat.bg} ${stat.color} group-hover:scale-110 transition-transform`}>
                <Icon className="w-5 h-5" />
              </div>
            </div>
            <p className="text-sm text-gray-400 mb-1">{stat.label}</p>
            <p className="text-2xl font-bold text-white">{stat.value}</p>
          </motion.div>
        );
      })}
    </div>
  );
}
