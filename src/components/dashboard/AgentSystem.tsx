"use client";
import { motion } from "framer-motion";
import { Shield, DollarSign, Compass, CloudRain, Clock, Utensils } from "lucide-react";

const agents = [
  { name: "Budget Agent", icon: DollarSign, status: "Optimizing", color: "text-green-400", bg: "bg-green-400/10" },
  { name: "Weather Agent", icon: CloudRain, status: "Monitoring", color: "text-blue-400", bg: "bg-blue-400/10" },
  { name: "Safety Agent", icon: Shield, status: "Active", color: "text-emerald-400", bg: "bg-emerald-400/10" },
  { name: "Time Agent", icon: Clock, status: "Syncing", color: "text-purple-400", bg: "bg-purple-400/10" },
  { name: "Adventure Agent", icon: Compass, status: "Hunting", color: "text-orange-400", bg: "bg-orange-400/10" },
  { name: "Food Agent", icon: Utensils, status: "Curating", color: "text-pink-400", bg: "bg-pink-400/10" },
];

export function AgentSystem() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mt-8">
      {agents.map((agent, index) => (
        <motion.div
          key={agent.name}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: index * 0.1 }}
          whileHover={{ scale: 1.05 }}
          className="glass p-4 rounded-2xl flex flex-col items-center justify-center text-center cursor-pointer group"
        >
          <div className={`w-12 h-12 rounded-xl ${agent.bg} ${agent.color} flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
            <agent.icon className="w-6 h-6" />
          </div>
          <h3 className="text-sm font-medium text-white mb-1">{agent.name}</h3>
          <div className="flex items-center gap-2">
            <span className={`w-1.5 h-1.5 rounded-full bg-current ${agent.color} animate-pulse`} />
            <span className="text-xs text-gray-400">{agent.status}</span>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
