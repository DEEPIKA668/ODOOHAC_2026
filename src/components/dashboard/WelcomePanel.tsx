"use client";
import { motion } from "framer-motion";
import { MapPin, Sparkles } from "lucide-react";

export function WelcomePanel() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-panel p-8 rounded-3xl relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 blur-[100px] rounded-full" />
      <div className="relative z-10">
        <h1 className="text-4xl font-bold mb-4">
          Good morning, <span className="text-gradient">Alex</span>
        </h1>
        <p className="text-gray-400 text-lg max-w-xl mb-8">
          Your AI Travel Twin has analyzed 1,240 new routes. We found a perfect match for your high-adventure, culinary-focused profile in Tokyo.
        </p>
        <div className="flex gap-4">
          <button className="bg-primary text-white px-6 py-3 rounded-xl font-medium hover:bg-primary/90 transition-colors flex items-center gap-2 neon-border">
            <Sparkles className="w-5 h-5" />
            Explore Tokyo Plan
          </button>
          <button className="glass px-6 py-3 rounded-xl font-medium hover:bg-white/10 transition-colors flex items-center gap-2 text-white">
            <MapPin className="w-5 h-5" />
            View Active Map
          </button>
        </div>
      </div>
    </motion.div>
  );
}
