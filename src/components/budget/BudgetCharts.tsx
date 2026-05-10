"use client";

import { useMemo } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { useTraveloopStore } from "@/store/useTraveloopStore";
import { buildExpenseTrajectory } from "@/lib/budget-chart-data";
import { MOCK_BUDGET_BASELINE_TOTAL } from "@/lib/mock-data";

export function BudgetCharts() {
  const snapshot = useTraveloopStore((s) => s.budgetSnapshot);
  const loading = useTraveloopStore((s) => s.budgetLoading);

  const total = snapshot?.total ?? MOCK_BUDGET_BASELINE_TOTAL;

  const data = useMemo(() => buildExpenseTrajectory(total), [total]);

  return (
    <div className="glass-panel p-6 rounded-3xl w-full flex flex-col h-[400px] min-h-[320px]">
      <div className="flex items-center justify-between mb-4 shrink-0">
        <h2 className="text-xl font-bold text-white">Expense Trajectory</h2>
        {loading && (
          <span className="text-xs text-secondary animate-pulse">Syncing API…</span>
        )}
      </div>
      <div className="flex-1 w-full min-h-0 min-w-0">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={data}
            margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
          >
            <defs>
              <linearGradient id="colorExpected" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#a855f7" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#a855f7" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="colorActual" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis dataKey="name" stroke="#6b7280" />
            <YAxis stroke="#6b7280" />
            <Tooltip
              contentStyle={{
                backgroundColor: "rgba(0,0,0,0.85)",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: "12px",
              }}
              itemStyle={{ color: "#fff" }}
            />
            <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" />
            <Area
              type="monotone"
              dataKey="expected"
              stroke="#a855f7"
              strokeWidth={3}
              fillOpacity={1}
              fill="url(#colorExpected)"
            />
            <Area
              type="monotone"
              dataKey="actual"
              stroke="#06b6d4"
              strokeWidth={3}
              fillOpacity={1}
              fill="url(#colorActual)"
              connectNulls={false}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      <p className="text-xs text-gray-500 mt-2 shrink-0">
        Model scaled to active budget total (${total.toLocaleString()})
      </p>
    </div>
  );
}
