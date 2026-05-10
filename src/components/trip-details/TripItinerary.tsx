"use client";
import { motion } from "framer-motion";
import { GripVertical, MapPin, Clock, Star } from "lucide-react";

const days = [
  {
    day: "Day 1",
    date: "Oct 12",
    activities: [
      { time: "10:00 AM", title: "Arrive at NRT", icon: "✈️" },
      { time: "2:00 PM", title: "Hotel Check-in", icon: "🏨" },
      { time: "6:00 PM", title: "Shibuya Crossing Sunset", icon: "🌆" },
      { time: "8:00 PM", title: "Dinner in Roppongi", icon: "🍜" },
    ],
  },
  {
    day: "Day 2",
    date: "Oct 13",
    activities: [
      { time: "8:00 AM", title: "Tsukiji Market Tour", icon: "🐟" },
      { time: "11:00 AM", title: "teamLab Planets", icon: "🎨" },
      { time: "3:00 PM", title: "Meiji Shrine Visit", icon: "⛩️" },
      { time: "7:00 PM", title: "Karaoke Night", icon: "🎤" },
    ],
  },
];

export function TripItinerary() {
  return (
    <div className="glass-panel p-6 rounded-3xl">
      <h2 className="text-2xl font-bold text-white mb-6">Itinerary</h2>

      <div className="space-y-8">
        {days.map((day, dayIndex) => (
          <motion.div
            key={day.day}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: dayIndex * 0.1 }}
          >
            <div className="flex items-center gap-4 mb-4">
              <div>
                <h3 className="text-lg font-bold text-white">{day.day}</h3>
                <p className="text-sm text-gray-400">{day.date}</p>
              </div>
            </div>

            <div className="space-y-3 ml-4 border-l-2 border-primary/30 pl-4">
              {day.activities.map((activity, actIndex) => (
                <motion.div
                  key={activity.title}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: dayIndex * 0.1 + actIndex * 0.05 }}
                  className="p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors relative"
                >
                  <div className="absolute -left-[34px] top-5 w-3 h-3 rounded-full bg-primary border-2 border-black" />

                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-400">
                        {activity.time}
                      </p>
                      <p className="text-base font-medium text-white mt-1">
                        {activity.title}
                      </p>
                    </div>
                    <span className="text-lg">{activity.icon}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      <button className="w-full mt-8 py-3 px-4 bg-primary/20 border border-primary/30 rounded-xl text-sm font-medium text-primary hover:bg-primary/30 transition-colors">
        View Full Itinerary
      </button>
    </div>
  );
}
