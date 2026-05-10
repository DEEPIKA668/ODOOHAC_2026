import type { WeatherDayDTO } from "@/types/traveloop";

type ForecastDay = {
  date: string;
  mintemp: number;
  maxtemp: number;
  uv_index?: number;
  hourly: Array<{
    weather_descriptions?: string[];
    humidity?: number;
    wind_speed?: number;
    chanceofrain?: number;
    uv_index?: number;
  }>;
};

type ForecastPayload = {
  error?: { code: number; type: string; info: string };
  location?: { name: string; country: string };
  forecast?: Record<string, ForecastDay>;
};

function localDateKey(d: Date) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function aiNoteFrom(condition: string, rain: number, uv: number) {
  const c = condition.toLowerCase();
  if (rain >= 60)
    return "High rain probability — AI suggests indoor alternatives and rain gear.";
  if (uv >= 8)
    return "Strong UV — shift outdoor blocks to morning or golden hour; SPF 50+ required.";
  if (c.includes("snow") || c.includes("sleet"))
    return "Wintry mix — traction-aware routing; buffer extra transfer time.";
  if (c.includes("sun") || c.includes("clear"))
    return "Clear conditions — ideal for walking routes and skyline shots.";
  return "Balanced conditions — good for mixed indoor/outdoor pacing.";
}

function buildAlerts(days: WeatherDayDTO[]) {
  const alerts: { severity: string; message: string }[] = [];
  const rainy = days.find((d) => d.rainfall >= 55);
  if (rainy) {
    alerts.push({
      severity: "moderate",
      message: `Rain expected ${rainy.day} (${rainy.date}). Outdoor activities can be auto-shifted.`,
    });
  }
  const highUv = days.find((d) => d.uvIndex >= 8);
  if (highUv) {
    alerts.push({
      severity: "info",
      message: `Elevated UV on ${highUv.day} — schedule shade breaks and hydration checkpoints.`,
    });
  }
  const bestSunset = days.reduce((a, b) => (a.uvIndex < b.uvIndex ? a : b));
  if (days.length && !rainy) {
    alerts.push({
      severity: "info",
      message: `Best golden-hour visibility likely ${bestSunset.day} — AI recommends rooftop or waterfront blocks.`,
    });
  }
  return alerts.slice(0, 4);
}

function mapForecastToDays(forecast: Record<string, ForecastDay>): WeatherDayDTO[] {
  const sortedKeys = Object.keys(forecast).sort().slice(0, 5);
  const todayKey = localDateKey(new Date());

  return sortedKeys.map((dateKey) => {
    const d = forecast[dateKey];
    const hourly = d.hourly ?? [];
    const mid = hourly[Math.min(Math.floor(hourly.length / 2), hourly.length - 1)] ?? {};
    const rainfall = Math.round(
      hourly.reduce((m, h) => Math.max(m, h.chanceofrain ?? 0), 0)
    );
    const humidity = Math.round(
      hourly.length
        ? hourly.reduce((s, h) => s + (h.humidity ?? 0), 0) / hourly.length
        : 50
    );
    const windSpeed = Math.round(
      hourly.length
        ? hourly.reduce((s, h) => s + (h.wind_speed ?? 0), 0) / hourly.length
        : 10
    );
    const condition = mid.weather_descriptions?.[0] ?? "Partly cloudy";
    const uvRaw = d.uv_index ?? mid.uv_index ?? 5;
    const uvIndex = Math.min(11, Math.max(0, Math.round(uvRaw)));

    const parsed = new Date(`${dateKey}T12:00:00`);
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const tomorrowKey = localDateKey(tomorrow);
    const dayLabel =
      dateKey === todayKey
        ? "Today"
        : dateKey === tomorrowKey
          ? "Tomorrow"
          : parsed.toLocaleDateString("en-US", { weekday: "long" });
    const dateLabel = parsed.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });

    return {
      day: dayLabel,
      date: dateLabel,
      high: Math.round(d.maxtemp),
      low: Math.round(d.mintemp),
      condition,
      rainfall,
      humidity,
      uvIndex,
      windSpeed,
      aiNote: aiNoteFrom(condition, rainfall, uvIndex),
    };
  });
}

export async function fetchWeatherstackForecast(
  city: string,
  accessKey: string
): Promise<{
  city: string;
  days: WeatherDayDTO[];
  alerts: { severity: string; message: string }[];
} | null> {
  const url = new URL("http://api.weatherstack.com/forecast");
  url.searchParams.set("access_key", accessKey);
  url.searchParams.set("query", city);
  url.searchParams.set("forecast_days", "5");

  const res = await fetch(url.toString(), { next: { revalidate: 900 } });
  const data = (await res.json()) as ForecastPayload;

  if (data.error || !data.forecast || !data.location) {
    return null;
  }

  const cityLabel = [data.location.name, data.location.country]
    .filter(Boolean)
    .join(", ");
  const days = mapForecastToDays(data.forecast);
  const alerts = buildAlerts(days);

  return { city: cityLabel, days, alerts };
}
