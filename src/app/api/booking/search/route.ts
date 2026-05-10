import { NextResponse } from "next/server";
import {
  demoAccommodations,
  type BookingAccommodationDTO,
} from "@/lib/booking-demo";

/**
 * Booking.com inventory is exposed through partner programs (Demand API, Connectivity, Metasearch).
 * Register and obtain credentials at https://developers.booking.com/
 *
 * When BOOKING_BEARER_TOKEN and BOOKING_API_BASE_URL are set, this route forwards
 * GET .../accommodations/search (adjust path to your approved contract).
 * Until then, curated demo results keep the UI functional for hackathon demos.
 */
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const destination =
    searchParams.get("destination")?.trim() ||
    searchParams.get("q")?.trim() ||
    "Paris";
  const checkin = searchParams.get("checkin") ?? "";
  const checkout = searchParams.get("checkout") ?? "";

  const base = process.env.BOOKING_API_BASE_URL?.replace(/\/$/, "");
  const token = process.env.BOOKING_BEARER_TOKEN;

  if (base && token) {
    try {
      const u = new URL(`${base}/v1/accommodations/search`);
      u.searchParams.set("dest", destination);
      if (checkin) u.searchParams.set("checkin", checkin);
      if (checkout) u.searchParams.set("checkout", checkout);

      const res = await fetch(u.toString(), {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/json",
        },
        next: { revalidate: 300 },
      });

      if (res.ok) {
        const raw = await res.json();
        // Partner JSON shapes vary by product — until we map `raw` → cards, keep demo strip so UI never breaks.
        const accommodations = demoAccommodations(destination);
        return NextResponse.json({
          source: "booking",
          destination,
          checkin,
          checkout,
          accommodations,
          raw,
          note:
            "Live partner response received; accommodation cards use demo mapping until your contract fields are wired.",
        });
      }

      const errBody = await res.text();
      return NextResponse.json(
        {
          source: "booking_error",
          status: res.status,
          detail: errBody.slice(0, 800),
          destination,
          accommodations: demoAccommodations(destination),
        },
        { status: 200 }
      );
    } catch (e) {
      return NextResponse.json(
        {
          source: "booking_error",
          detail: e instanceof Error ? e.message : "fetch failed",
          accommodations: demoAccommodations(destination),
        },
        { status: 200 }
      );
    }
  }

  const accommodations: BookingAccommodationDTO[] =
    demoAccommodations(destination);

  return NextResponse.json({
    source: "demo",
    message:
      "Partner API not configured. Set BOOKING_API_BASE_URL and BOOKING_BEARER_TOKEN after Booking.com onboarding.",
    destination,
    checkin,
    checkout,
    accommodations,
  });
}
