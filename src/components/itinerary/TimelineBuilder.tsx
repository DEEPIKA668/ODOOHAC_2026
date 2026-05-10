"use client";
import { useState } from "react";
import { motion, Reorder } from "framer-motion";
import { GripVertical, MapPin, Coffee, Camera, Utensils, Sparkles, CloudRain } from "lucide-react";

const initialItems = [
  { id: "1", type: "activity", title: "Tsukiji Outer Market", time: "08:00 AM", duration: "2h", icon: Utensils },
  { id: "2", type: "activity", title: "teamLab Planets TOKYO", time: "11:00 AM", duration: "3h", icon: Camera },
  { id: "3", type: "ai-suggestion", title: "Hidden Matcha Cafe", time: "02:30 PM", duration: "1h", icon: Coffee, isAI: true },
  { id: "4", type: "activity", title: "Shibuya Crossing", time: "04:00 PM", duration: "2h", icon: MapPin },
];

export function TimelineBuilder() {
  const [items, setItems] = useState(initialItems);

  return (
    <div className="glass-panel p-6 rounded-3xl w-full max-w-3xl">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-white">Day 1: Tokyo Core</h2>
        <div className="flex items-center gap-2 text-sm">
          <span className="text-gray-400">AI Weather Agent:</span>
          <span className="bg-blue-500/20 text-blue-400 px-2 py-1 rounded-full flex items-center gap-1">
            <CloudRain className="w-4 h-4" /> Clear until 5PM
          </span>
        </div>
      </div>

      <Reorder.Group axis="y" values={items} onReorder={setItems} className="flex flex-col gap-4">
        {items.map((item) => (
          <Reorder.Item key={item.id} value={item} className="relative z-10">
            <div className={`p-4 rounded-2xl flex items-center gap-4 transition-colors ${item.isAI ? 'bg-primary/10 border border-primary/30 neon-border' : 'glass hover:bg-white/10 border border-white/5'}`}>
              <div className="cursor-grab active:cursor-grabbing text-gray-500 hover:text-white transition-colors">
                <GripVertical className="w-5 h-5" />
              </div>
              
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${item.isAI ? 'bg-primary/20 text-primary' : 'bg-white/5 text-gray-400'}`}>
                <item.icon className="w-6 h-6" />
              </div>
              
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <h3 className="font-medium text-white">{item.title}</h3>
                  {item.isAI && (
                    <span className="bg-primary px-2 py-0.5 rounded text-[10px] font-bold text-white flex items-center gap-1">
                      <Sparkles className="w-3 h-3" /> AI Added
                    </span>
                  )}
                </div>
                <p className="text-sm text-gray-400">{item.time} • {item.duration}</p>
              </div>

              {item.isAI ? (
                <button className="text-xs bg-primary text-white px-3 py-1.5 rounded-lg hover:bg-primary/80 transition-colors">
                  Keep
                </button>
              ) : (
                <div className="w-8 h-8 rounded-full border border-dashed border-gray-600 flex items-center justify-center text-gray-500 hover:border-primary hover:text-primary transition-colors cursor-pointer">
                  +
                </div>
              )}
            </div>
            
            {/* Timeline connector line */}
            <div className="absolute left-10 top-16 bottom-[-16px] w-[2px] bg-white/10 z-[-1]" />
          </Reorder.Item>
        ))}
      </Reorder.Group>
      
      <button className="w-full mt-8 py-4 border-2 border-dashed border-white/10 rounded-2xl text-gray-400 hover:border-primary/50 hover:text-primary transition-colors flex items-center justify-center gap-2">
        <Sparkles className="w-5 h-5" />
        Generate AI Suggestions for Evening
      </button>
    </div>
  );
}
