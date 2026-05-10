"use client";
import { motion } from "framer-motion";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  Area,
  AreaChart,
} from "recharts";
import {
  Users,
  TrendingUp,
  MapPin,
  AlertTriangle,
  Sparkles,
  BarChart3,
} from "lucide-react";

// Mock Data
const usersData = [
  { month: "Jan", users: 120, active: 85 },
  { month: "Feb", users: 240, active: 160 },
  { month: "Mar", users: 420, active: 290 },
  { month: "Apr", users: 680, active: 520 },
  { month: "May", users: 1050, active: 840 },
];

const destinationsData = [
  { name: "Tokyo", trips: 145, color: "#a855f7" },
  { name: "Paris", trips: 128, color: "#06b6d4" },
  { name: "Bangkok", trips: 102, color: "#f59e0b" },
  { name: "NYC", trips: 98, color: "#10b981" },
  { name: "Others", trips: 207, color: "#ef4444" },
];

const engagementData = [
  { day: "Mon", recommendations: 240, bookings: 180, saves: 140 },
  { day: "Tue", recommendations: 280, bookings: 210, saves: 160 },
  { day: "Wed", recommendations: 320, bookings: 250, saves: 200 },
  { day: "Thu", recommendations: 290, bookings: 220, saves: 180 },
  { day: "Fri", recommendations: 410, bookings: 340, saves: 280 },
  { day: "Sat", recommendations: 520, bookings: 420, saves: 380 },
  { day: "Sun", recommendations: 480, bookings: 390, saves: 340 },
];

const weatherDisruptionsData = [
  { date: "May 1", disruptions: 12 },
  { date: "May 5", disruptions: 8 },
  { date: "May 10", disruptions: 15 },
  { date: "May 15", disruptions: 5 },
  { date: "May 20", disruptions: 18 },
];

export function AnalyticsDashboard() {
  return (
    <div className="flex flex-col gap-8 pb-20">
      <div>
        <h1 className="text-4xl font-bold mb-2">Analytics Dashboard</h1>
        <p className="text-gray-400">Platform-wide insights and metrics</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          {
            label: "Total Users",
            value: "1,050",
            icon: Users,
            trend: "+15.3%",
            color: "text-blue-400",
            bg: "bg-blue-400/10",
          },
          {
            label: "Active Trips",
            value: "342",
            icon: MapPin,
            trend: "+22.5%",
            color: "text-green-400",
            bg: "bg-green-400/10",
          },
          {
            label: "Conversion Rate",
            value: "8.2%",
            icon: TrendingUp,
            trend: "+3.1%",
            color: "text-purple-400",
            bg: "bg-purple-400/10",
          },
          {
            label: "Weather Alerts",
            value: "58",
            icon: AlertTriangle,
            trend: "-5.2%",
            color: "text-yellow-400",
            bg: "bg-yellow-400/10",
          },
        ].map((metric, index) => {
          const Icon = metric.icon;
          return (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="glass-panel p-6 rounded-2xl"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="text-sm text-gray-400 mb-1">{metric.label}</p>
                  <p className="text-3xl font-bold text-white">{metric.value}</p>
                </div>
                <div className={`p-3 rounded-xl ${metric.bg} ${metric.color}`}>
                  <Icon className="w-6 h-6" />
                </div>
              </div>
              <p className={`text-sm ${metric.color}`}>{metric.trend}</p>
            </motion.div>
          );
        })}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* User Growth */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-panel p-6 rounded-3xl"
        >
          <h2 className="text-xl font-bold text-white mb-6">User Growth</h2>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={usersData}>
              <defs>
                <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#a855f7" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#a855f7" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="month" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "rgba(0,0,0,0.8)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: "12px",
                }}
                itemStyle={{ color: "#fff" }}
              />
              <Area
                type="monotone"
                dataKey="users"
                stroke="#a855f7"
                strokeWidth={3}
                fillOpacity={1}
                fill="url(#colorUsers)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Top Destinations */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-panel p-6 rounded-3xl"
        >
          <h2 className="text-xl font-bold text-white mb-6">Top Destinations</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={destinationsData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={2}
                dataKey="trips"
              >
                {destinationsData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: "rgba(0,0,0,0.8)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: "12px",
                }}
                itemStyle={{ color: "#fff" }}
              />
            </PieChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Engagement Metrics */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-panel p-6 rounded-3xl 2-col-span"
        >
          <h2 className="text-xl font-bold text-white mb-6">
            Weekly Engagement
          </h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={engagementData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis dataKey="day" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "rgba(0,0,0,0.8)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: "12px",
                }}
                itemStyle={{ color: "#fff" }}
              />
              <Legend />
              <Bar dataKey="recommendations" fill="#a855f7" radius={[8, 8, 0, 0]} />
              <Bar dataKey="bookings" fill="#06b6d4" radius={[8, 8, 0, 0]} />
              <Bar dataKey="saves" fill="#10b981" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Weather Disruptions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass-panel p-6 rounded-3xl"
        >
          <h2 className="text-xl font-bold text-white mb-6">
            Weather Disruptions
          </h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={weatherDisruptionsData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis dataKey="date" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "rgba(0,0,0,0.8)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: "12px",
                }}
                itemStyle={{ color: "#fff" }}
              />
              <Line
                type="monotone"
                dataKey="disruptions"
                stroke="#ef4444"
                strokeWidth={3}
                dot={{ fill: "#ef4444", r: 5 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* AI Insights */}
      <div className="glass-panel p-6 rounded-3xl">
        <div className="flex items-center gap-2 mb-6">
          <Sparkles className="w-6 h-6 text-primary" />
          <h2 className="text-2xl font-bold text-white">AI Insights</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            {
              title: "Peak Booking Time",
              description: "Users book most actively on Friday evenings (6-8 PM)",
              icon: "🕐",
            },
            {
              title: "Conversion Booster",
              description: "Personalized AI recommendations increase bookings by 35%",
              icon: "✨",
            },
            {
              title: "Weather Impact",
              description: "Rainy forecasts trigger 42% more indoor activity bookings",
              icon: "🌧️",
            },
          ].map((insight) => (
            <div
              key={insight.title}
              className="p-4 rounded-xl bg-white/5 border border-white/5 hover:border-primary/30 transition-all"
            >
              <p className="text-2xl mb-2">{insight.icon}</p>
              <h3 className="font-medium text-white mb-1">{insight.title}</h3>
              <p className="text-sm text-gray-400">{insight.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
