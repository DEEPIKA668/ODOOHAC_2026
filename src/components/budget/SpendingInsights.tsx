"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
import { TrendingDown, AlertTriangle, Zap, Target } from "lucide-react";
import { useTraveloopStore } from "@/store/useTraveloopStore";

const fallbackInsights = [
  {
    title: "Smart Savings",
    description: "Group dining discounts found",
    value: "+$145",
    icon: TrendingDown,
    color: "text-green-400",
    bg: "bg-green-400/10",
  },
  {
    title: "Budget Risk",
    description: "Day 5 might exceed limit",
    value: "watch",
    icon: AlertTriangle,
    color: "text-yellow-400",
    bg: "bg-yellow-400/10",
  },
  {
    title: "AI Optimization",
    description: "Route saved transport costs",
    value: "+$52",
    icon: Zap,
    color: "text-blue-400",
    bg: "bg-blue-400/10",
  },
  {
    title: "On Target",
    description: "Overall spending aligned",
    value: "98%",
    icon: Target,
    color: "text-purple-400",
    bg: "bg-purple-400/10",
  },
];

export function SpendingInsights() {
  const snapshot = useTraveloopStore((s) => s.budgetSnapshot);
  const loading = useTraveloopStore((s) => s.budgetLoading);

  const insights = useMemo(() => {
    const lines = snapshot?.aiOptimization ?? [];
    if (lines.length === 0) return fallbackInsights;

    const icons = [Zap, TrendingDown, Target, AlertTriangle];
    const palettes = [
      { color: "text-blue-400", bg: "bg-blue-400/10" },
      { color: "text-green-400", bg: "bg-green-400/10" },
      { color: "text-purple-400", bg: "bg-purple-400/10" },
      { color: "text-yellow-400", bg: "bg-yellow-400/10" },
    ];

    return lines.slice(0, 4).map((desc, index) => ({
      title: `Agent signal ${index + 1}`,
      description: desc,
      value: "AI",
      icon: icons[index % icons.length],
      color: palettes[index % palettes.length].color,
      bg: palettes[index % palettes.length].bg,
    }));
  }, [snapshot]);

  return (
    <div className="glass-panel p-6 rounded-3xl">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-white">AI Insights</h2>
        {loading && (
          <span className="text-xs text-secondary animate-pulse">Updating</span>
        )}
      </div>

      <div className="space-y-4">
        {insights.map((insight, index) => (
          <motion.div
            key={`${insight.title}-${index}`}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors group cursor-pointer"
          >
            <div className="flex items-start gap-3">
              <div
                className={`p-2 rounded-lg ${insight.bg} ${insight.color} group-hover:scale-110 transition-transform shrink-0`}
              >
                <insight.icon className="w-4 h-4" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-sm font-medium text-white">{insight.title}</h3>
                <p className="text-xs text-gray-400 mt-0.5 leading-relaxed">
                  {insight.description}
                </p>
              </div>
              <span
                className={`${insight.color} font-bold text-sm whitespace-nowrap ml-2`}
              >
                {insight.value}
              </span>
            </div>
          </motion.div>
        ))}
      </div>

      <button
        type="button"
        className="w-full mt-6 py-2 px-4 bg-primary/20 border border-primary/30 rounded-xl text-sm font-medium text-primary hover:bg-primary/30 transition-colors"
      >
        View Detailed Analysis
      </button>
    </div>
  );
}
