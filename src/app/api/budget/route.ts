import { NextResponse } from "next/server";
import { MOCK_BUDGET_DEFAULT } from "@/lib/mock-data";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const tripId = searchParams.get("tripId") ?? "aggregate";
  const multiplier = Number(searchParams.get("multiplier") ?? "1") || 1;

  const breakdown = {
    transport: Math.round(MOCK_BUDGET_DEFAULT.transport * multiplier),
    stay: Math.round(MOCK_BUDGET_DEFAULT.stay * multiplier),
    food: Math.round(MOCK_BUDGET_DEFAULT.food * multiplier),
    activities: Math.round(MOCK_BUDGET_DEFAULT.activities * multiplier),
    emergency: Math.round(MOCK_BUDGET_DEFAULT.emergency * multiplier),
  };

  const total =
    breakdown.transport +
    breakdown.stay +
    breakdown.food +
    breakdown.activities +
    breakdown.emergency;

  return NextResponse.json({
    tripId,
    breakdown,
    total,
    aiOptimization: [
      "Swap Day 4 transit for rail pass bundle (−$120 projected)",
      "Food Agent: prix-fixe slots align with museum windows",
      "Emergency buffer holds at 12% — within safety tolerance",
    ],
    overspendRisk: tripId === "aggregate" ? "low" : "medium",
  });
}
