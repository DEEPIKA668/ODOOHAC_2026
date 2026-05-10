"use client";
import { motion } from "framer-motion";
import {
  Sparkles,
  AlertCircle,
  CheckCircle,
  TrendingDown,
} from "lucide-react";

const activities = [
  {
    type: "ai-suggestion",
    title: "AI Found Hidden Ramen Spot",
    description: "Michelin-approved restaurant near your Tokyo hotel",
    time: "2 hours ago",
    icon: Sparkles,
    color: "text-primary",
  },
  {
    type: "alert",
    title: "Weather Alert: Rain Expected",
    description: "Day 3 of your Paris trip. Indoor activities recommended.",
    time: "4 hours ago",
    icon: AlertCircle,
    color: "text-yellow-400",
  },
  {
    type: "completed",
    title: "Trip Booked Successfully",
    description: "Neo-Tokyo Cyberpunk Tour - all reservations confirmed",
    time: "1 day ago",
    icon: CheckCircle,
    color: "text-green-400",
  },
  {
    type: "savings",
    title: "Budget Optimization",
    description: "Group booking saved you $280 on accommodations",
    time: "2 days ago",
    icon: TrendingDown,
    color: "text-blue-400",
  },
];

export function RecentActivity() {
  return (
    <div className="glass-panel p-6 rounded-3xl">
      <h2 className="text-2xl font-bold text-white mb-6">Recent Activity</h2>

      <div className="space-y-4">
        {activities.map((activity, index) => {
          const Icon = activity.icon;
          return (
            <motion.div
              key={activity.title}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors flex gap-4"
            >
              <div className={`p-3 rounded-lg ${activity.color.replace("text", "bg")}/20 ${activity.color} flex-shrink-0`}>
                <Icon className="w-5 h-5" />
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2 mb-1">
                  <h3 className="font-medium text-white">{activity.title}</h3>
                  <span className="text-xs text-gray-500 flex-shrink-0">
                    {activity.time}
                  </span>
                </div>
                <p className="text-sm text-gray-400">{activity.description}</p>
              </div>
            </motion.div>
          );
        })}
      </div>

      <button className="w-full mt-6 py-2 px-4 bg-primary/20 border border-primary/30 rounded-xl text-sm font-medium text-primary hover:bg-primary/30 transition-colors">
        View All Activity
      </button>
    </div>
  );
}
