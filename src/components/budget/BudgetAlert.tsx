"use client";
import { motion } from "framer-motion";
import { AlertCircle, TrendingUp, Zap } from "lucide-react";

interface BudgetAlertProps {
  type: "warning" | "success" | "danger";
  message: string;
  icon: "TrendingUp" | "Zap" | "AlertCircle";
}

const iconMap = {
  TrendingUp,
  Zap,
  AlertCircle,
};

export function BudgetAlert({ type, message, icon }: BudgetAlertProps) {
  const bgColors = {
    warning: "bg-yellow-500/10 border-yellow-500/30",
    success: "bg-green-500/10 border-green-500/30",
    danger: "bg-red-500/10 border-red-500/30",
  };

  const textColors = {
    warning: "text-yellow-400",
    success: "text-green-400",
    danger: "text-red-400",
  };

  const Icon = iconMap[icon];

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      className={`p-4 rounded-2xl border flex items-center gap-4 ${bgColors[type]}`}
    >
      <div className={`p-2 rounded-lg bg-black/40 ${textColors[type]}`}>
        <Icon className="w-5 h-5" />
      </div>
      <p className="text-sm text-white flex-1">{message}</p>
    </motion.div>
  );
}
