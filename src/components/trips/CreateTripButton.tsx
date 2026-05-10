"use client";
import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import Link from "next/link";

export function CreateTripButton() {
  return (
    <Link href="/create-trip">
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="flex items-center gap-2 bg-gradient-to-r from-primary to-secondary text-white px-6 py-3 rounded-xl font-medium neon-border hover:shadow-lg hover:shadow-primary/30 transition-all"
      >
        <Plus className="w-5 h-5" />
        New Trip
      </motion.button>
    </Link>
  );
}
