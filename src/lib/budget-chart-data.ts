import type { BudgetBreakdownDTO } from "@/types/traveloop";

export function pieFromBreakdown(b: BudgetBreakdownDTO) {
  return [
    { name: "Accommodation", value: b.stay, color: "#a855f7" },
    { name: "Food & Dining", value: b.food, color: "#06b6d4" },
    { name: "Activities", value: b.activities, color: "#f59e0b" },
    { name: "Transport", value: b.transport, color: "#10b981" },
    { name: "Emergency buffer", value: b.emergency, color: "#ec4899" },
  ].filter((row) => row.value > 0);
}

/** Seven-day series scaled to trip total — smooths SSR chart sizing issues */
export function buildExpenseTrajectory(total: number) {
  const weights = [0.11, 0.13, 0.17, 0.12, 0.19, 0.14, 0.14];
  const norm = weights.reduce((a, x) => a + x, 0);
  return weights.map((w, i) => {
    const nw = w / norm;
    const expected = Math.max(0, Math.round(total * nw));
    const actual =
      i < 5
        ? Math.max(
            0,
            Math.round(expected * (0.9 + 0.08 * Math.sin(i * 1.4)))
          )
        : null;
    return {
      name: `Day ${i + 1}`,
      expected,
      actual,
    };
  });
}
