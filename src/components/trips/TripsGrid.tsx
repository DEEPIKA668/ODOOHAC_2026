"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Calendar, DollarSign, Users, MapPin } from "lucide-react";
import { useTraveloopStore } from "@/store/useTraveloopStore";

export function TripsGrid({ filter }: { filter: "active" | "completed" }) {
  const trips = useTraveloopStore((s) => s.trips);
  const loading = useTraveloopStore((s) => s.tripsLoading);

  const filteredTrips = trips.filter((trip) => {
    if (filter === "active") return trip.status !== "completed";
    return trip.status === "completed";
  });

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {loading && (
        <div className="col-span-full py-12 text-center text-gray-500 animate-pulse">
          Pulling trips from neural store…
        </div>
      )}

      {!loading &&
        filteredTrips.map((trip, index) => (
          <motion.div
            key={trip.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="group"
          >
            <div className="glass-panel rounded-3xl overflow-hidden hover:border-primary/50 transition-all h-full flex flex-col border border-white/10">
              <div
                className={`h-40 ${trip.image} relative overflow-hidden flex items-end p-4`}
              >
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors" />
                <div className="relative z-10">
                  <h3 className="text-xl font-bold text-white">{trip.title}</h3>
                  <p className="text-sm text-gray-200 flex items-center gap-1 mt-2">
                    <MapPin className="w-4 h-4" />
                    {trip.destination}
                  </p>
                </div>

                {trip.aiOptimized && (
                  <div className="absolute top-4 right-4 px-3 py-1 bg-primary rounded-full text-xs font-bold text-white">
                    AI Optimized
                  </div>
                )}
              </div>

              <div className="p-4 flex-1 flex flex-col">
                <div className="space-y-3 mb-4 flex-1">
                  <div className="flex items-center gap-2 text-sm text-gray-300">
                    <Calendar className="w-4 h-4 text-secondary" />
                    <span>
                      {trip.startDate} - {trip.endDate}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 text-sm text-gray-300">
                    <DollarSign className="w-4 h-4 text-green-400" />
                    <span>
                      ${trip.spent} / ${trip.budget}
                    </span>
                    <div className="flex-1 h-1.5 bg-white/10 rounded-full ml-2 overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-primary to-secondary rounded-full"
                        style={{
                          width: `${trip.budget ? Math.min(100, (trip.spent / trip.budget) * 100) : 0}%`,
                        }}
                      />
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-sm text-gray-300">
                    <Users className="w-4 h-4 text-blue-400" />
                    <span>
                      {trip.participants} traveler
                      {trip.participants > 1 ? "s" : ""}
                    </span>
                  </div>
                </div>

                <Link
                  href={`/trip?id=${trip.id}`}
                  className="block w-full py-2 px-4 text-center bg-primary/20 border border-primary/30 rounded-xl text-sm font-medium text-primary hover:bg-primary/30 transition-colors"
                >
                  View Trip
                </Link>
              </div>
            </div>
          </motion.div>
        ))}

      {!loading && filteredTrips.length === 0 && (
        <div className="col-span-full p-12 text-center">
          <p className="text-gray-400 text-lg">
            No {filter} trips yet. Start planning your next adventure!
          </p>
        </div>
      )}
    </div>
  );
}
