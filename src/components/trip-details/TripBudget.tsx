"use client";
import { motion } from "framer-motion";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { AlertTriangle, TrendingDown } from "lucide-react";

const budgetData = [
  { day: "Day 1", spent: 280, budget: 350 },
  { day: "Day 2", spent: 320, budget: 350 },
  { day: "Day 3", spent: 290, budget: 350 },
  { day: "Day 4", spent: 380, budget: 350 },
  { day: "Day 5", spent: 340, budget: 350 },
  { day: "Day 6", spent: null, budget: 350 },
  { day: "Day 7", spent: null, budget: 350 },
  { day: "Day 8", spent: null, budget: 350 },
];

export function TripBudget() {
  return (
    <div className="glass-panel p-6 rounded-3xl">
      <h2 className="text-2xl font-bold text-white mb-6">Budget Analysis</h2>

      <ResponsiveContainer width="100%" height={250}>
        <BarChart data={budgetData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
          <XAxis dataKey="day" stroke="#6b7280" />
          <YAxis stroke="#6b7280" />
          <Tooltip
            contentStyle={{
              backgroundColor: "rgba(0,0,0,0.8)",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: "12px",
            }}
            itemStyle={{ color: "#fff" }}
          />
          <Bar dataKey="budget" fill="#a855f7" radius={[8, 8, 0, 0]} />
          <Bar dataKey="spent" fill="#06b6d4" radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>

      <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-white/10">
        <div>
          <p className="text-xs text-gray-400 mb-1">Total Budget</p>
          <p className="text-2xl font-bold text-white">$2,800</p>
        </div>
        <div>
          <p className="text-xs text-gray-400 mb-1">Spent</p>
          <p className="text-2xl font-bold text-white">$2,460</p>
        </div>
        <div>
          <p className="text-xs text-gray-400 mb-1">Remaining</p>
          <p className="text-2xl font-bold text-green-400">$340</p>
        </div>
      </div>

      <div className="mt-4 p-3 bg-yellow-500/10 border border-yellow-500/20 rounded-lg flex items-start gap-3">
        <AlertTriangle className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-0.5" />
        <p className="text-xs text-yellow-200">
          You are on pace to overspend by $160. AI is finding budget-friendly alternatives.
        </p>
      </div>
    </div>
  );
}
