"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  Search,
  MapPin,
  Sliders,
  Globe,
  Cloud,
  DollarSign,
  Users,
  TrendingUp,
} from "lucide-react";

const destinations = [
  {
    id: 1,
    name: "Tokyo",
    country: "Japan",
    image: "bg-gradient-to-br from-purple-600 to-pink-600",
    rating: 4.8,
    reviews: 2420,
    aiScore: 95,
    avgBudget: "$2500-3500",
    weather: "Sunny",
    trend: "+28%",
  },
  {
    id: 2,
    name: "Paris",
    country: "France",
    image: "bg-gradient-to-br from-blue-600 to-purple-600",
    rating: 4.9,
    reviews: 3150,
    aiScore: 92,
    avgBudget: "$2000-3000",
    weather: "Clear",
    trend: "+15%",
  },
  {
    id: 3,
    name: "Bali",
    country: "Indonesia",
    image: "bg-gradient-to-br from-green-600 to-blue-600",
    rating: 4.7,
    reviews: 1980,
    aiScore: 88,
    avgBudget: "$1000-1500",
    weather: "Tropical",
    trend: "+32%",
  },
  {
    id: 4,
    name: "New York",
    country: "USA",
    image: "bg-gradient-to-br from-red-600 to-yellow-600",
    rating: 4.6,
    reviews: 2890,
    aiScore: 85,
    avgBudget: "$2800-4200",
    weather: "Rainy",
    trend: "+8%",
  },
];

export function DestinationExplorer() {
  const [search, setSearch] = useState("");
  const [showFilters, setShowFilters] = useState(false);

  return (
    <div className="space-y-6">
      {/* Search & Filters */}
      <div className="flex gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-4 top-3 w-5 h-5 text-gray-400 pointer-events-none" />
          <input
            type="text"
            placeholder="Search destinations..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-2xl text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="px-6 py-3 bg-primary/20 border border-primary/30 rounded-2xl text-primary font-medium hover:bg-primary/30 transition-colors flex items-center gap-2"
        >
          <Sliders className="w-5 h-5" />
          Filters
        </button>
      </div>

      {/* Destination Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {destinations.map((destination, index) => (
          <motion.div
            key={destination.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="group cursor-pointer"
          >
            <div className="glass-panel rounded-3xl overflow-hidden hover:border-primary/50 transition-all h-full flex flex-col">
              <div
                className={`h-48 ${destination.image} relative overflow-hidden flex items-end p-4 flex-shrink-0`}
              >
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors" />
                <div className="relative z-10">
                  <h3 className="text-2xl font-bold text-white">
                    {destination.name}
                  </h3>
                  <p className="text-sm text-gray-200 flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    {destination.country}
                  </p>
                </div>

                <div className="absolute top-4 right-4 px-3 py-1 bg-primary rounded-full text-xs font-bold text-white">
                  AI: {destination.aiScore}
                </div>
              </div>

              <div className="p-4 flex-1 flex flex-col">
                {/* Rating */}
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-sm font-bold text-yellow-400">
                    {destination.rating}★
                  </span>
                  <span className="text-xs text-gray-400">
                    ({destination.reviews} reviews)
                  </span>
                </div>

                <div className="space-y-2 mb-4 flex-1">
                  {/* Budget */}
                  <div className="flex items-center gap-2 text-xs text-gray-300">
                    <DollarSign className="w-4 h-4 text-green-400" />
                    {destination.avgBudget}
                  </div>

                  {/* Weather */}
                  <div className="flex items-center gap-2 text-xs text-gray-300">
                    <Cloud className="w-4 h-4 text-blue-400" />
                    {destination.weather}
                  </div>

                  {/* Trend */}
                  <div className="flex items-center gap-2 text-xs text-gray-300">
                    <TrendingUp className="w-4 h-4 text-purple-400" />
                    Trending {destination.trend}
                  </div>
                </div>

                <button className="w-full py-2 px-4 bg-primary/20 border border-primary/30 rounded-xl text-sm font-medium text-primary hover:bg-primary/30 transition-colors">
                  Explore
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
