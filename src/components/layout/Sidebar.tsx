"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Compass,
  LayoutDashboard,
  Map,
  Settings,
  Calendar,
  CreditCard,
  CheckSquare,
  BarChart,
  CloudSun,
  BookOpen,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const menuItems = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/" },
  { icon: Compass, label: "Explore", href: "/explore" },
  { icon: Map, label: "My Trips", href: "/trips" },
  { icon: Calendar, label: "Itinerary", href: "/itinerary" },
  { icon: CloudSun, label: "Weather AI", href: "/weather" },
  { icon: CreditCard, label: "Budget", href: "/budget" },
  { icon: CheckSquare, label: "Packing", href: "/packing" },
  { icon: BookOpen, label: "Journal", href: "/journal" },
  { icon: BarChart, label: "Analytics", href: "/analytics" },
  { icon: Settings, label: "Settings", href: "/settings" },
];

export function Sidebar() {
  const pathname = usePathname();
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      className="h-screen glass-panel border-r border-white/5 flex flex-col items-center py-8 z-50 fixed left-0 top-0"
      initial={{ width: 80 }}
      animate={{ width: isHovered ? 240 : 80 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
    >
      <div className="flex items-center justify-center w-full mb-12">
        <div className="relative flex items-center justify-center w-12 h-12 rounded-2xl bg-gradient-to-tr from-primary to-secondary neon-border shrink-0">
          <Compass className="text-white w-6 h-6" />
        </div>
        {isHovered && (
          <motion.span
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className="ml-4 text-xl font-bold tracking-wider text-gradient whitespace-nowrap"
          >
            TRAVELOOP
          </motion.span>
        )}
      </div>

      <nav className="flex flex-col gap-4 w-full px-4 overflow-y-auto no-scrollbar pb-8">
        {menuItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link key={item.label} href={item.href}>
              <div
                className={cn(
                  "flex items-center p-3 rounded-xl transition-all duration-300 group relative overflow-hidden",
                  isActive ? "bg-white/10 text-white" : "text-gray-400 hover:bg-white/5 hover:text-white"
                )}
              >
                {isActive && (
                  <motion.div
                    layoutId="active-nav"
                    className="absolute inset-0 bg-gradient-to-r from-primary/20 to-transparent border-l-2 border-primary"
                    initial={false}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                <item.icon className="w-6 h-6 shrink-0 relative z-10" />
                {isHovered && (
                  <motion.span
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="ml-4 font-medium whitespace-nowrap relative z-10"
                  >
                    {item.label}
                  </motion.span>
                )}
              </div>
            </Link>
          );
        })}
      </nav>
    </motion.div>
  );
}
