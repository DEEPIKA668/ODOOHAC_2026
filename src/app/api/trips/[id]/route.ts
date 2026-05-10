import { NextResponse } from "next/server";
import { getTripById } from "@/lib/trips-memory";

export async function GET(
  _request: Request,
  { params }: { params: { id: string } }
) {
  const trip = getTripById(params.id);
  if (!trip) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  return NextResponse.json({ trip });
}
