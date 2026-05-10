"use client";

import { useEffect, useMemo } from "react";
import { motion } from "framer-motion";
import {
  Cloud,
  CloudRain,
  Sun,
  Wind,
  Droplets,
  Eye,
  AlertTriangle,
} from "lucide-react";
import { MOCK_WEATHER_DAYS } from "@/lib/mock-data";
import type { WeatherDayDTO } from "@/types/traveloop";
import { useTraveloopStore } from "@/store/useTraveloopStore";

interface WeatherDay extends WeatherDayDTO {
  icon: React.ReactNode;
}

function iconForCondition(condition: string) {
  const c = condition.toLowerCase();
  if (c.includes("rain"))
    return <CloudRain className="w-12 h-12 text-blue-400" />;
  if (c.includes("sun") || c.includes("clear"))
    return <Sun className="w-12 h-12 text-yellow-400" />;
  return <Cloud className="w-12 h-12 text-gray-400" />;
}

export function WeatherIntelligence() {
  const fetchWeather = useTraveloopStore((s) => s.fetchWeather);
  const weatherBundle = useTraveloopStore((s) => s.weather);
  const weatherLoading = useTraveloopStore((s) => s.weatherLoading);

  useEffect(() => {
    fetchWeather();
  }, [fetchWeather]);

  const weatherData: WeatherDay[] = useMemo(() => {
    const raw = weatherBundle?.days?.length
      ? weatherBundle.days
      : MOCK_WEATHER_DAYS;
    return raw.map((d) => ({
      ...d,
      icon: iconForCondition(d.condition),
    }));
  }, [weatherBundle]);

  return (
    <div className="flex flex-col gap-8">
      {/* Header with Agent Status */}
      <div className="glass-panel p-6 rounded-3xl">
        <div className="flex items-start justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">
              Weather Prediction Agent
            </h1>
            <p className="text-gray-400">
              AI-powered weather intelligence monitoring your trip in real-time
              {weatherBundle?.city ? (
                <span className="text-secondary"> · {weatherBundle.city}</span>
              ) : null}
            </p>
            {weatherBundle?.source ? (
              <p className="text-[11px] text-gray-500 mt-2">
                Data source:{" "}
                <span className="text-primary font-medium">
                  {weatherBundle.source}
                </span>
                {weatherBundle.note ? ` — ${weatherBundle.note}` : ""}
              </p>
            ) : null}
          </div>
          <div className="flex items-center gap-2 bg-green-500/20 border border-green-500/30 px-4 py-2 rounded-full">
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            <span className="text-sm font-medium text-green-400">
              {weatherLoading ? "Syncing sensors…" : "Live Monitoring"}
            </span>
          </div>
        </div>

        {/* AI Recommendations */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {(weatherBundle?.alerts?.length
            ? weatherBundle.alerts.slice(0, 3)
            : [
                {
                  severity: "moderate",
                  message:
                    "Rain expected on Day 3. Itinerary auto-updated.",
                },
              ]
          ).map((alert, i) => (
            <div
              key={`${alert.message}-${i}`}
              className="p-4 bg-white/5 rounded-xl border border-white/5 flex items-start gap-3"
            >
              <AlertTriangle className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="text-sm font-medium text-white">
                  {alert.severity === "info" ? "Insight" : "Weather Alert"}
                </h3>
                <p className="text-xs text-gray-400 mt-1">{alert.message}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 5-Day Forecast */}
      <div className="glass-panel p-6 rounded-3xl">
        <h2 className="text-2xl font-bold text-white mb-6">5-Day Forecast</h2>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-8">
          {weatherData.map((day, index) => (
            <motion.div
              key={day.day}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="p-4 rounded-2xl bg-gradient-to-br from-white/10 to-white/5 border border-white/10 hover:border-primary/30 transition-all group cursor-pointer"
            >
              <div className="text-center">
                <h3 className="text-sm font-bold text-white">{day.day}</h3>
                <p className="text-xs text-gray-400 mb-4">{day.date}</p>

                <div className="flex justify-center mb-4">
                  {day.icon}
                </div>

                <p className="text-xs text-gray-400 mb-3">{day.condition}</p>

                <div className="flex justify-center gap-2 mb-4">
                  <div className="text-center">
                    <p className="text-lg font-bold text-white">{day.high}°</p>
                    <p className="text-xs text-gray-500">High</p>
                  </div>
                  <div className="w-px bg-white/10" />
                  <div className="text-center">
                    <p className="text-lg font-bold text-gray-400">{day.low}°</p>
                    <p className="text-xs text-gray-500">Low</p>
                  </div>
                </div>

                <div className="text-xs text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity">
                  {day.rainfall}% rain
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Detailed Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8 pt-8 border-t border-white/10">
          {weatherData.slice(0, 3).map((day, index) => (
            <motion.div
              key={`details-${day.day}`}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-medium text-white">{day.day} - {day.date}</h3>
                <span className="text-xs px-2 py-1 bg-primary/20 text-primary rounded-full">
                  {day.condition}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center gap-2">
                  <Droplets className="w-4 h-4 text-blue-400" />
                  <div>
                    <p className="text-xs text-gray-400">Humidity</p>
                    <p className="text-sm font-medium text-white">
                      {day.humidity}%
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Wind className="w-4 h-4 text-cyan-400" />
                  <div>
                    <p className="text-xs text-gray-400">Wind</p>
                    <p className="text-sm font-medium text-white">
                      {day.windSpeed} km/h
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Eye className="w-4 h-4 text-yellow-400" />
                  <div>
                    <p className="text-xs text-gray-400">UV Index</p>
                    <p className="text-sm font-medium text-white">
                      {day.uvIndex}/11
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <CloudRain className="w-4 h-4 text-purple-400" />
                  <div>
                    <p className="text-xs text-gray-400">Rainfall</p>
                    <p className="text-sm font-medium text-white">
                      {day.rainfall}%
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-4 p-3 bg-primary/10 rounded-lg border border-primary/20">
                <p className="text-xs text-gray-300 italic">
                  💡 {day.aiNote}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Weather-Based Packing Recommendations */}
      <div className="glass-panel p-6 rounded-3xl">
        <h2 className="text-2xl font-bold text-white mb-6">
          AI Packing Recommendations
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-white/5 border border-white/5">
            <h3 className="font-medium text-white mb-3 flex items-center gap-2">
              <Sun className="w-5 h-5 text-yellow-400" />
              Sunny Days Essential
            </h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-yellow-400" />
                High SPF sunscreen (50+)
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-yellow-400" />
                UV-protective sunglasses
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-yellow-400" />
                Light breathable clothing
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-yellow-400" />
                Wide-brimmed hat or cap
              </li>
            </ul>
          </div>

          <div className="p-4 rounded-xl bg-white/5 border border-white/5">
            <h3 className="font-medium text-white mb-3 flex items-center gap-2">
              <CloudRain className="w-5 h-5 text-blue-400" />
              Rainy Days Essentials
            </h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                Compact waterproof jacket
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                Umbrella or rain poncho
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                Waterproof bag for electronics
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                Water-resistant shoes
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
