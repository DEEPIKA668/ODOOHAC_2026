"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  User,
  Bell,
  Lock,
  Globe,
  Palette,
  Zap,
  ChevronRight,
} from "lucide-react";

const settingsSections = [
  {
    title: "Profile",
    icon: User,
    items: [
      { label: "Full Name", value: "Alex Traveler", type: "text" },
      { label: "Email", value: "alex@traveloop.com", type: "email" },
      { label: "Phone", value: "+1 (555) 123-4567", type: "tel" },
      { label: "Bio", value: "Adventure seeker and foodie", type: "textarea" },
    ],
  },
  {
    title: "Preferences",
    icon: Palette,
    items: [
      { label: "Theme", value: "Dark", type: "select", options: ["Dark", "Light", "Auto"] },
      { label: "Language", value: "English", type: "select", options: ["English", "Spanish", "French"] },
      { label: "Currency", value: "USD", type: "select", options: ["USD", "EUR", "GBP"] },
    ],
  },
  {
    title: "Notifications",
    icon: Bell,
    items: [
      { label: "Weather Alerts", value: true, type: "toggle" },
      { label: "Trip Reminders", value: true, type: "toggle" },
      { label: "AI Recommendations", value: false, type: "toggle" },
      { label: "Budget Warnings", value: true, type: "toggle" },
    ],
  },
  {
    title: "AI Settings",
    icon: Zap,
    items: [
      { label: "AI Assistant", value: true, type: "toggle" },
      { label: "Auto-Planning", value: false, type: "toggle" },
      { label: "Predictive Analytics", value: true, type: "toggle" },
      { label: "Share Anonymous Data", value: false, type: "toggle" },
    ],
  },
  {
    title: "Privacy & Security",
    icon: Lock,
    items: [
      { label: "Two-Factor Auth", value: false, type: "toggle" },
      { label: "Profile Visibility", value: "Private", type: "select", options: ["Public", "Friends", "Private"] },
      { label: "Data Sharing", value: false, type: "toggle" },
    ],
  },
];

export function SettingsPanel() {
  const [settings, setSettings] = useState<Record<string, any>>({
    "Full Name": "Alex Traveler",
    Email: "alex@traveloop.com",
    Phone: "+1 (555) 123-4567",
    Bio: "Adventure seeker and foodie",
    Theme: "Dark",
    Language: "English",
    Currency: "USD",
    "Weather Alerts": true,
    "Trip Reminders": true,
    "AI Recommendations": false,
    "Budget Warnings": true,
    "AI Assistant": true,
    "Auto-Planning": false,
    "Predictive Analytics": true,
    "Share Anonymous Data": false,
    "Two-Factor Auth": false,
    "Profile Visibility": "Private",
    "Data Sharing": false,
  });

  const toggleSetting = (key: string) => {
    setSettings((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const updateSetting = (key: string, value: any) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <div className="flex flex-col gap-8 pb-20">
      <div>
        <h1 className="text-4xl font-bold mb-2">Settings</h1>
        <p className="text-gray-400">Manage your profile and preferences</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Sidebar Navigation */}
        <div className="lg:col-span-1">
          <div className="glass-panel p-6 rounded-3xl sticky top-24 h-fit">
            <div className="space-y-2">
              {settingsSections.map((section) => {
                const Icon = section.icon;
                return (
                  <button
                    key={section.title}
                    className="w-full flex items-center gap-3 p-3 rounded-xl text-gray-400 hover:text-white hover:bg-white/10 transition-colors group"
                  >
                    <Icon className="w-5 h-5 flex-shrink-0" />
                    <span className="text-sm font-medium">{section.title}</span>
                    <ChevronRight className="w-4 h-4 ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Settings Sections */}
        <div className="lg:col-span-2 space-y-8">
          {settingsSections.map((section, sectionIndex) => {
            const Icon = section.icon;
            return (
              <motion.div
                key={section.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: sectionIndex * 0.1 }}
                className="glass-panel p-6 rounded-3xl"
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 bg-primary/20 rounded-lg">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <h2 className="text-2xl font-bold text-white">
                    {section.title}
                  </h2>
                </div>

                <div className="space-y-4">
                  {section.items.map((item, index) => (
                    <motion.div
                      key={item.label}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors"
                    >
                      <label className="text-sm font-medium text-gray-300 cursor-pointer">
                        {item.label}
                      </label>

                      {item.type === "toggle" ? (
                        <button
                          onClick={() => toggleSetting(item.label)}
                          className={`relative w-12 h-6 rounded-full transition-colors ${
                            settings[item.label]
                              ? "bg-primary"
                              : "bg-white/10"
                          }`}
                        >
                          <motion.div
                            layoutId={`toggle-${item.label}`}
                            className="absolute top-1 left-1 w-4 h-4 bg-white rounded-full"
                            animate={{
                              x: settings[item.label] ? 24 : 0,
                            }}
                            transition={{
                              type: "spring",
                              stiffness: 300,
                              damping: 30,
                            }}
                          />
                        </button>
                      ) : item.type === "select" &&
                        "options" in item &&
                        item.options ? (
                        <select
                          value={settings[item.label]}
                          onChange={(e) =>
                            updateSetting(item.label, e.target.value)
                          }
                          className="bg-white/10 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:ring-1 focus:ring-primary"
                        >
                          {item.options.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      ) : item.type === "textarea" ? (
                        <textarea
                          value={settings[item.label]}
                          onChange={(e) =>
                            updateSetting(item.label, e.target.value)
                          }
                          className="w-full md:w-64 bg-white/10 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:ring-1 focus:ring-primary resize-none"
                          rows={3}
                        />
                      ) : (
                        <input
                          type={item.type}
                          value={settings[item.label]}
                          onChange={(e) =>
                            updateSetting(item.label, e.target.value)
                          }
                          className="w-full md:w-64 bg-white/10 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:ring-1 focus:ring-primary"
                        />
                      )}
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            );
          })}

          {/* Save Button */}
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full py-3 px-6 bg-gradient-to-r from-primary to-secondary text-white rounded-xl font-bold neon-border hover:shadow-lg hover:shadow-primary/30 transition-all"
          >
            Save Changes
          </motion.button>
        </div>
      </div>
    </div>
  );
}
