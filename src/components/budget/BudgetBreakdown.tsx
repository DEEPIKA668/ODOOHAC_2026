"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import { useTraveloopStore } from "@/store/useTraveloopStore";
import { pieFromBreakdown } from "@/lib/budget-chart-data";
import { MOCK_BUDGET_DEFAULT } from "@/lib/mock-data";

export function BudgetBreakdown() {
  const snapshot = useTraveloopStore((s) => s.budgetSnapshot);
  const loading = useTraveloopStore((s) => s.budgetLoading);

  const data = useMemo(() => {
    const b = snapshot?.breakdown ?? MOCK_BUDGET_DEFAULT;
    return pieFromBreakdown(b);
  }, [snapshot]);

  const total = useMemo(() => {
    if (snapshot?.total != null) return snapshot.total;
    return data.reduce((s, item) => s + item.value, 0);
  }, [snapshot, data]);

  return (
    <div className="glass-panel p-6 rounded-3xl flex flex-col">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-white">Budget Breakdown</h2>
        {loading && (
          <span className="text-xs text-secondary animate-pulse">Live</span>
        )}
      </div>

      <div className="w-full h-[250px] min-h-[200px] min-w-0">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={90}
              paddingAngle={2}
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${entry.name}-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip
              formatter={(value) => [`$${Number(value ?? 0)}`, ""]}
              contentStyle={{
                backgroundColor: "rgba(0,0,0,0.85)",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: "12px",
              }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div className="space-y-3 mt-6">
        {data.map((item) => (
          <motion.div
            key={item.name}
            initial={{ opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center justify-between"
          >
            <div className="flex items-center gap-2">
              <div
                className="w-3 h-3 rounded-full shrink-0"
                style={{ backgroundColor: item.color }}
              />
              <span className="text-sm text-gray-400">{item.name}</span>
            </div>
            <div className="text-right">
              <p className="text-sm font-medium text-white">${item.value}</p>
              <p className="text-xs text-gray-500">
                {total > 0 ? ((item.value / total) * 100).toFixed(0) : 0}%
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-6 p-3 bg-white/5 rounded-xl border border-white/5">
        <div className="flex justify-between items-center">
          <span className="text-sm text-gray-400">Total Budget</span>
          <span className="text-lg font-bold text-white">
            ${total.toLocaleString()}
          </span>
        </div>
      </div>
    </div>
  );
}
