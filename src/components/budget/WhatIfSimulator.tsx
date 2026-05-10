"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Sliders, RefreshCw, Zap } from "lucide-react";
import { useTraveloopStore } from "@/store/useTraveloopStore";
import { MOCK_BUDGET_BASELINE_TOTAL } from "@/lib/mock-data";

export function WhatIfSimulator() {
  const [budget, setBudget] = useState(3600);
  const [weather, setWeather] = useState<"sunny" | "rainy" | "snow">("rainy");
  const [isRecalculating, setIsRecalculating] = useState(false);

  const fetchBudget = useTraveloopStore((s) => s.fetchBudget);
  const snapshot = useTraveloopStore((s) => s.budgetSnapshot);

  const handleSimulate = async () => {
    setIsRecalculating(true);
    let mult = budget / MOCK_BUDGET_BASELINE_TOTAL;
    mult *= weather === "rainy" ? 1.04 : weather === "snow" ? 1.08 : 1;
    mult = Math.max(0.35, Math.min(2.75, mult));
    await fetchBudget(undefined, mult);
    setTimeout(() => setIsRecalculating(false), 650);
  };

  const hints = snapshot?.aiOptimization?.slice(0, 3) ?? [];

  return (
    <div className="glass-panel p-6 rounded-3xl relative overflow-hidden">
      <div className="absolute top-[-50%] left-[-50%] w-[200%] h-[200%] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent pointer-events-none" />

      <div className="relative z-10">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-primary/20 rounded-xl">
            <Zap className="w-5 h-5 text-primary" />
          </div>
          <h2 className="text-xl font-bold text-white">AI What If Simulator</h2>
        </div>

        <div className="space-y-6 mb-8">
          <div>
            <div className="flex justify-between text-sm mb-2">
              <span className="text-gray-400">Total Budget</span>
              <span className="text-white font-medium">${budget}</span>
            </div>
            <input
              type="range"
              min={1500}
              max={12000}
              step={100}
              value={budget}
              onChange={(e) => setBudget(Number(e.target.value))}
              className="w-full accent-primary"
            />
          </div>

          <div>
            <div className="flex justify-between text-sm mb-2">
              <span className="text-gray-400">Weather Shift</span>
              <span className="text-white font-medium capitalize">{weather}</span>
            </div>
            <div className="flex gap-2">
              {(
                [
                  { key: "sunny" as const, label: "Sunny" },
                  { key: "rainy" as const, label: "Rainy" },
                  { key: "snow" as const, label: "Snow" },
                ]
              ).map(({ key, label }) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setWeather(key)}
                  className={`flex-1 py-2 rounded-xl text-sm transition-colors ${
                    weather === key
                      ? "bg-white/10 border border-primary/40 text-white"
                      : "glass hover:bg-white/10 text-gray-400"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={handleSimulate}
          disabled={isRecalculating}
          className="w-full bg-primary hover:bg-primary/90 text-white py-3 rounded-xl font-medium transition-colors flex items-center justify-center gap-2 neon-border disabled:opacity-60"
        >
          {isRecalculating ? (
            <>
              <RefreshCw className="w-5 h-5 animate-spin" />
              Recalculating Itinerary...
            </>
          ) : (
            <>
              <Sliders className="w-5 h-5" />
              Run Simulation
            </>
          )}
        </button>

        <div
          className={`mt-6 space-y-3 transition-opacity duration-500 ${
            isRecalculating ? "opacity-30" : "opacity-100"
          }`}
        >
          {hints.length > 0 ? (
            hints.map((line, i) => (
              <motion.div
                key={`${line}-${i}`}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="p-3 bg-white/5 rounded-xl border border-white/5 flex justify-between items-start gap-3"
              >
                <span className="text-sm text-gray-400 shrink-0">Signal {i + 1}</span>
                <span className="text-sm text-gray-100 text-right leading-snug">
                  {line}
                </span>
              </motion.div>
            ))
          ) : (
            <>
              <div className="p-3 bg-white/5 rounded-xl border border-white/5 flex justify-between items-center">
                <span className="text-sm text-gray-400">Stay tier</span>
                <span className="text-sm text-green-400 font-medium">
                  Run sim for live tiering
                </span>
              </div>
              <div className="p-3 bg-white/5 rounded-xl border border-white/5 flex justify-between items-center">
                <span className="text-sm text-gray-400">Activities</span>
                <span className="text-sm text-blue-400 font-medium">
                  Agents idle · tap Run
                </span>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
