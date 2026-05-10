"use client";
import { motion } from "framer-motion";
import { Sparkles, Cloud, Thermometer, AlertCircle } from "lucide-react";

const recommendations = [
  {
    title: "Weather Alert",
    description: "Rain expected. Waterproof jacket added to essentials.",
    icon: Cloud,
    color: "text-blue-400",
    bg: "bg-blue-400/10",
  },
  {
    title: "Temperature",
    description: "High of 28°C. Light, breathable clothing recommended.",
    icon: Thermometer,
    color: "text-orange-400",
    bg: "bg-orange-400/10",
  },
  {
    title: "Activity-Based",
    description: "Hiking added to itinerary. Include trail shoes.",
    icon: AlertCircle,
    color: "text-green-400",
    bg: "bg-green-400/10",
  },
];

export function AIPackingAssistant() {
  return (
    <div className="glass-panel p-6 rounded-3xl sticky top-24 h-fit">
      <div className="flex items-center gap-2 mb-6">
        <div className="p-2 bg-primary/20 rounded-lg">
          <Sparkles className="w-5 h-5 text-primary" />
        </div>
        <h2 className="text-xl font-bold text-white">AI Packing Assistant</h2>
      </div>

      <div className="space-y-4">
        {recommendations.map((rec, index) => {
          const Icon = rec.icon;
          return (
            <motion.div
              key={rec.title}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`p-4 rounded-xl border ${rec.bg} border-current/30 group hover:border-current/50 transition-all cursor-pointer`}
            >
              <div className="flex gap-3">
                <Icon className={`w-5 h-5 ${rec.color} flex-shrink-0 mt-0.5`} />
                <div>
                  <h3 className={`font-medium ${rec.color} text-sm`}>
                    {rec.title}
                  </h3>
                  <p className="text-xs text-gray-400 mt-1">
                    {rec.description}
                  </p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      <button className="w-full mt-6 py-2 px-4 bg-primary/20 border border-primary/30 rounded-xl text-sm font-medium text-primary hover:bg-primary/30 transition-colors">
        Generate Full Recommendations
      </button>

      <div className="mt-6 p-3 bg-primary/10 border border-primary/20 rounded-xl">
        <p className="text-xs text-gray-300 italic">
          💡 Tip: Check the weather forecast for updated recommendations as your trip date approaches.
        </p>
      </div>
    </div>
  );
}
