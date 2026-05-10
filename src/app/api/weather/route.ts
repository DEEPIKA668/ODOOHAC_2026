import { NextResponse } from "next/server";
import { MOCK_WEATHER_DAYS } from "@/lib/mock-data";
import { fetchWeatherstackForecast } from "@/lib/weatherstack";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const city = searchParams.get("city")?.trim() || "London";
  const key = process.env.WEATHERSTACK_ACCESS_KEY?.trim();

  if (key) {
    const live = await fetchWeatherstackForecast(city, key);
    if (live) {
      return NextResponse.json({
        city: live.city,
        agent: "Weather Prediction Agent",
        generatedAt: new Date().toISOString(),
        source: "weatherstack",
        days: live.days,
        alerts: live.alerts.length
          ? live.alerts
          : [
              {
                severity: "info",
                message: "Forecast synced — agents are monitoring swings.",
              },
            ],
      });
    }
  }

  return NextResponse.json({
    city,
    agent: "Weather Prediction Agent",
    generatedAt: new Date().toISOString(),
    source: key ? "mock_fallback" : "mock",
    note: key
      ? "Weatherstack forecast unavailable for this query or plan; showing simulated blend."
      : "Set WEATHERSTACK_ACCESS_KEY in .env.local for live forecasts.",
    days: MOCK_WEATHER_DAYS,
    alerts: [
      {
        severity: "moderate",
        message: "Rain expected on Day 3 — outdoor blocks shifted indoors.",
      },
      {
        severity: "info",
        message: "Best sunset visibility: Friday 7:45 PM local.",
      },
    ],
  });
}
