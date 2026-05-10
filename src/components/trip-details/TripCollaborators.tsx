"use client";
import { motion } from "framer-motion";
import { User, Plus, Share2 } from "lucide-react";

const collaborators = [
  { name: "You", role: "Organizer", avatar: "👤" },
  { name: "Sarah", role: "Traveler", avatar: "👩" },
];

export function TripCollaborators() {
  return (
    <div className="glass-panel p-6 rounded-3xl">
      <h2 className="text-2xl font-bold text-white mb-6">Travelers</h2>

      <div className="space-y-3 mb-6">
        {collaborators.map((collab, index) => (
          <motion.div
            key={collab.name}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="p-3 rounded-xl bg-white/5 border border-white/5 flex items-center gap-3"
          >
            <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-lg">
              {collab.avatar}
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-medium text-white text-sm">{collab.name}</p>
              <p className="text-xs text-gray-400">{collab.role}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <button className="w-full py-2 px-4 bg-primary/20 border border-primary/30 rounded-xl text-sm font-medium text-primary hover:bg-primary/30 transition-colors flex items-center justify-center gap-2">
        <Plus className="w-4 h-4" />
        Add Traveler
      </button>

      <button className="w-full mt-3 py-2 px-4 bg-white/10 border border-white/10 rounded-xl text-sm font-medium text-white hover:bg-white/20 transition-colors flex items-center justify-center gap-2">
        <Share2 className="w-4 h-4" />
        Share Trip
      </button>
    </div>
  );
}
