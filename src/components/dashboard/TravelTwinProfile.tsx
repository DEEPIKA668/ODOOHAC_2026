"use client";
import { motion } from "framer-motion";
import {
  Zap,
  Gauge,
  Heart,
  Utensils,
  Activity,
  TrendingUp,
} from "lucide-react";

export function TravelTwinProfile() {
  const profiles = [
    {
      label: "Adventure Score",
      icon: Activity,
      value: 78,
      color: "text-orange-400",
      bg: "bg-orange-400/10",
    },
    {
      label: "Relaxation Score",
      icon: Heart,
      value: 62,
      color: "text-pink-400",
      bg: "bg-pink-400/10",
    },
    {
      label: "Food Enthusiasm",
      icon: Utensils,
      value: 85,
      color: "text-green-400",
      bg: "bg-green-400/10",
    },
    {
      label: "Budget Consciousness",
      icon: TrendingUp,
      value: 45,
      color: "text-purple-400",
      bg: "bg-purple-400/10",
    },
  ];

  return (
    <div className="glass-panel p-6 rounded-3xl sticky top-24 h-fit">
      <div className="flex items-center gap-2 mb-6">
        <div className="p-2 bg-primary/20 rounded-lg">
          <Zap className="w-5 h-5 text-primary" />
        </div>
        <h2 className="text-xl font-bold text-white">Your Travel Twin</h2>
      </div>

      <p className="text-sm text-gray-400 mb-6">
        AI is learning your travel style to personalize recommendations
      </p>

      <div className="space-y-4">
        {profiles.map((profile, index) => {
          const Icon = profile.icon;
          return (
            <motion.div
              key={profile.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`p-3 rounded-xl ${profile.bg} border border-current/20`}
            >
              <div className="flex items-center gap-2 mb-2">
                <Icon className={`w-4 h-4 ${profile.color}`} />
                <span className="text-xs font-medium text-gray-300">
                  {profile.label}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <div className="flex-1 h-1.5 bg-white/10 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${profile.value}%` }}
                    transition={{ delay: index * 0.1 + 0.2, duration: 0.8 }}
                    className={`h-full ${profile.color.replace("text", "bg")}`}
                  />
                </div>
                <span className={`${profile.color} font-bold text-sm`}>
                  {profile.value}%
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>

      <div className="mt-6 p-4 bg-primary/10 rounded-xl border border-primary/20 space-y-2">
        <p className="text-xs font-bold text-primary uppercase tracking-wider">
          AI Insights
        </p>
        <p className="text-xs text-gray-300 leading-relaxed">
          Based on your profile, we recommend adventure-focused itineraries with quality dining experiences and moderate relaxation time.
        </p>
      </div>

      <div className="mt-4 p-3 rounded-xl bg-white/5 border border-white/5 text-center">
        <p className="text-xs text-gray-400">
          This profile improves as you create more trips
        </p>
      </div>
    </div>
  );
}
