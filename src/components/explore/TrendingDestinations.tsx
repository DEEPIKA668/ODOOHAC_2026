"use client";
import { motion } from "framer-motion";
import { TrendingUp, Flame, Crown } from "lucide-react";

const trending = [
  {
    rank: 1,
    name: "Kyoto, Japan",
    category: "Cultural Heritage",
    growth: "+52%",
    icon: "👘",
  },
  {
    rank: 2,
    name: "Barcelona, Spain",
    category: "Urban Exploration",
    growth: "+38%",
    icon: "🏛️",
  },
  {
    rank: 3,
    name: "Banff, Canada",
    category: "Mountain Adventure",
    growth: "+45%",
    icon: "⛰️",
  },
  {
    rank: 4,
    name: "Marrakech, Morocco",
    category: "Exotic Culture",
    growth: "+29%",
    icon: "🕌",
  },
];

export function TrendingDestinations() {
  return (
    <div className="glass-panel p-8 rounded-3xl">
      <div className="flex items-center gap-3 mb-8">
        <Flame className="w-6 h-6 text-orange-400" />
        <h2 className="text-2xl font-bold text-white">Trending Now</h2>
      </div>

      <div className="space-y-3">
        {trending.map((item, index) => (
          <motion.div
            key={item.name}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors flex items-center gap-4 group cursor-pointer"
          >
            <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary/20 text-lg group-hover:scale-110 transition-transform">
              {item.rank === 1 && (
                <Crown className="w-5 h-5 text-yellow-400" />
              )}
              {item.rank > 1 && <span className="font-bold text-primary">{item.rank}</span>}
            </div>

            <div className="flex-1">
              <h3 className="font-medium text-white">{item.name}</h3>
              <p className="text-xs text-gray-400">{item.category}</p>
            </div>

            <div className="text-right">
              <div className="flex items-center gap-1 text-green-400 font-bold text-sm">
                <TrendingUp className="w-4 h-4" />
                {item.growth}
              </div>
              <p className="text-xs text-gray-500 mt-0.5">Growth</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
