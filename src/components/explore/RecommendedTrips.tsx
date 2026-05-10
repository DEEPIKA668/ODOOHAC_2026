"use client";
import { motion } from "framer-motion";
import { Sparkles, MapPin, DollarSign, Calendar } from "lucide-react";

const recommendations = [
  {
    id: 1,
    title: "Tokyo Neon Dreams",
    description: "Experience modern Japan with a foodie twist",
    destination: "Tokyo, Japan",
    duration: "8 Days",
    budget: "$2,800",
    match: "98%",
    image: "bg-gradient-to-br from-purple-600 to-pink-600",
  },
  {
    id: 2,
    title: "Paris Culinary Journey",
    description: "Wine, art, and michelin star dining",
    destination: "Paris, France",
    duration: "7 Days",
    budget: "$3,200",
    match: "96%",
    image: "bg-gradient-to-br from-blue-600 to-purple-600",
  },
  {
    id: 3,
    title: "Bali Wellness Escape",
    description: "Relax, rejuvenate, and reconnect",
    destination: "Bali, Indonesia",
    duration: "10 Days",
    budget: "$1,400",
    match: "94%",
    image: "bg-gradient-to-br from-green-600 to-blue-600",
  },
];

export function RecommendedTrips() {
  return (
    <div>
      <div className="flex items-center gap-3 mb-8">
        <Sparkles className="w-6 h-6 text-primary" />
        <h2 className="text-2xl font-bold text-white">AI-Personalized for You</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {recommendations.map((trip, index) => (
          <motion.div
            key={trip.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="glass-panel rounded-3xl overflow-hidden hover:border-primary/50 transition-all group cursor-pointer"
          >
            <div
              className={`h-40 ${trip.image} relative overflow-hidden flex items-end p-4`}
            >
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors" />
              <div className="relative z-10">
                <h3 className="text-xl font-bold text-white">{trip.title}</h3>
              </div>

              <div className="absolute top-4 right-4 px-3 py-1 bg-primary rounded-full text-xs font-bold text-white">
                {trip.match} Match
              </div>
            </div>

            <div className="p-4 space-y-3">
              <p className="text-sm text-gray-300">{trip.description}</p>

              <div className="space-y-2 pt-3 border-t border-white/10">
                <div className="flex items-center gap-2 text-xs text-gray-400">
                  <MapPin className="w-4 h-4 text-secondary" />
                  {trip.destination}
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-400">
                  <Calendar className="w-4 h-4 text-secondary" />
                  {trip.duration}
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-400">
                  <DollarSign className="w-4 h-4 text-secondary" />
                  {trip.budget}
                </div>
              </div>

              <button className="w-full mt-3 py-2 px-4 bg-primary/20 border border-primary/30 rounded-xl text-sm font-medium text-primary hover:bg-primary/30 transition-colors">
                View Plan
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
