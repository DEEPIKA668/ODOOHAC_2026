"use client";
import { motion } from "framer-motion";
import { Cloud, CloudRain, Wind, Droplets } from "lucide-react";

const weather = [
  { day: "Today", temp: "28°C", condition: "Sunny", icon: "☀️", rain: "0%" },
  { day: "Tomorrow", temp: "26°C", condition: "Cloudy", icon: "☁️", rain: "20%" },
  { day: "Day 3", temp: "22°C", condition: "Rainy", icon: "🌧️", rain: "80%" },
  { day: "Day 4", temp: "25°C", condition: "Clear", icon: "☀️", rain: "10%" },
];

export function TripWeather() {
  return (
    <div className="glass-panel p-6 rounded-3xl">
      <h2 className="text-2xl font-bold text-white mb-6">Weather Forecast</h2>

      <div className="space-y-3">
        {weather.map((w, index) => (
          <motion.div
            key={w.day}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="font-medium text-white">{w.day}</span>
              <span className="text-lg">{w.icon}</span>
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div>
                <p className="text-gray-400 mb-0.5">Temperature</p>
                <p className="font-bold text-white">{w.temp}</p>
              </div>
              <div>
                <p className="text-gray-400 mb-0.5">Rainfall</p>
                <p className="font-bold text-blue-400">{w.rain}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-4 p-3 bg-blue-500/10 border border-blue-500/20 rounded-lg">
        <p className="text-xs text-blue-200">
          💡 Day 3 looks rainy. AI has suggested indoor museums and restaurants.
        </p>
      </div>
    </div>
  );
}
