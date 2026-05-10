"use client";

import { useEffect } from "react";
import { PageTransition } from "@/components/layout/PageTransition";
import { BudgetCharts } from "@/components/budget/BudgetCharts";
import { WhatIfSimulator } from "@/components/budget/WhatIfSimulator";
import { BudgetBreakdown } from "@/components/budget/BudgetBreakdown";
import { BudgetAlert } from "@/components/budget/BudgetAlert";
import { SpendingInsights } from "@/components/budget/SpendingInsights";
import { useTraveloopStore } from "@/store/useTraveloopStore";

export default function BudgetPage() {
  const fetchBudget = useTraveloopStore((s) => s.fetchBudget);
  const snapshot = useTraveloopStore((s) => s.budgetSnapshot);

  useEffect(() => {
    fetchBudget();
  }, [fetchBudget]);

  const risk = snapshot?.overspendRisk ?? "low";
  const totalLabel = snapshot?.total
    ? `$${snapshot.total.toLocaleString()}`
    : null;

  return (
    <PageTransition>
      <div className="flex flex-col gap-8 pb-20">
        <div>
          <h1 className="text-4xl font-bold mb-2">Budget & Cost Analysis</h1>
          <p className="text-gray-400">
            AI-powered financial intelligence — wired to live mock endpoints and
            multipliers from What If.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <BudgetAlert
            type={risk === "medium" ? "warning" : "success"}
            message={
              risk === "medium"
                ? "Medium overspend risk detected — agents reallocating activities."
                : totalLabel
                  ? `Trajectory stable on ${totalLabel} planned envelope.`
                  : "Loading budget envelope from Traveloop API…"
            }
            icon={risk === "medium" ? "AlertCircle" : "TrendingUp"}
          />
          <BudgetAlert
            type="success"
            message={
              snapshot?.aiOptimization?.[0] ??
              "Run What If to pull fresh optimization strings from the Budget Agent."
            }
            icon="Zap"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <BudgetCharts />
          </div>
          <div>
            <BudgetBreakdown />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <WhatIfSimulator />
          <SpendingInsights />
        </div>
      </div>
    </PageTransition>
  );
}
