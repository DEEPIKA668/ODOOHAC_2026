import { NextResponse } from "next/server";
import { appendTrip, tripsMemory } from "@/lib/trips-memory";
import type { Trip } from "@/types/traveloop";

export async function GET() {
  return NextResponse.json({ trips: tripsMemory });
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<Trip>;
    const trip: Trip = {
      id: `trip_${Date.now()}`,
      title: body.title ?? "Untitled trip",
      destination: body.destination ?? "",
      startDate: body.startDate ?? "",
      endDate: body.endDate ?? "",
      budget: Number(body.budget) || 0,
      spent: Number(body.spent) || 0,
      participants: Number(body.participants) || 1,
      image:
        body.image ?? "bg-gradient-to-br from-fuchsia-600 to-cyan-600",
      status: (body.status as Trip["status"]) ?? "upcoming",
      aiOptimized: body.aiOptimized ?? true,
    };
    appendTrip(trip);
    return NextResponse.json({ trip });
  } catch {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }
}
