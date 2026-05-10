"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  Circle,
  Plus,
  Trash2,
  Luggage,
  Shirt,
  Zap,
} from "lucide-react";

interface PackingItem {
  id: string;
  category: string;
  item: string;
  packed: boolean;
  isAI: boolean;
  weight?: string;
}

const initialItems: PackingItem[] = [
  // Essentials
  { id: "1", category: "Documents", item: "Passport", packed: true, isAI: false },
  { id: "2", category: "Documents", item: "Travel Insurance", packed: true, isAI: false },
  { id: "3", category: "Documents", item: "Hotel Confirmations", packed: true, isAI: false },

  // Clothing
  { id: "4", category: "Clothing", item: "Light Shirts (3-4)", packed: false, isAI: false },
  { id: "5", category: "Clothing", item: "Shorts", packed: false, isAI: false },
  { id: "6", category: "Clothing", item: "Comfortable Shoes", packed: false, isAI: false },
  { id: "7", category: "Clothing", item: "Formal Outfit", packed: false, isAI: false, weight: "500g" },

  // Toiletries
  { id: "8", category: "Toiletries", item: "Sunscreen (SPF 50+)", packed: false, isAI: true, weight: "100g" },
  { id: "9", category: "Toiletries", item: "Toothbrush & Paste", packed: false, isAI: false },
  { id: "10", category: "Toiletries", item: "Deodorant", packed: false, isAI: false },

  // Electronics
  { id: "11", category: "Electronics", item: "Phone Charger", packed: false, isAI: false },
  { id: "12", category: "Electronics", item: "Power Bank", packed: false, isAI: false },
  { id: "13", category: "Electronics", item: "Camera", packed: false, isAI: false },

  // AI Recommendations
  { id: "14", category: "Weather-Specific", item: "Rain Jacket", packed: false, isAI: true, weight: "250g" },
  { id: "15", category: "Weather-Specific", item: "Compact Umbrella", packed: false, isAI: true, weight: "150g" },
  { id: "16", category: "Activites", item: "Hiking Shoes", packed: false, isAI: true, weight: "600g" },
];

export function PackingChecklist() {
  const [items, setItems] = useState(initialItems);
  const [newItem, setNewItem] = useState("");

  const toggleItem = (id: string) => {
    setItems(items.map((item) => (item.id === id ? { ...item, packed: !item.packed } : item)));
  };

  const deleteItem = (id: string) => {
    setItems(items.filter((item) => item.id !== id));
  };

  const addItem = () => {
    if (newItem.trim()) {
      setItems([
        ...items,
        {
          id: Date.now().toString(),
          category: "Custom",
          item: newItem,
          packed: false,
          isAI: false,
        },
      ]);
      setNewItem("");
    }
  };

  const categories = ["Documents", "Clothing", "Toiletries", "Electronics", "Weather-Specific", "Activites", "Custom"];
  const packedCount = items.filter((item) => item.packed).length;
  const progress = (packedCount / items.length) * 100;

  return (
    <div className="glass-panel p-6 rounded-3xl">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-white">My Packing List</h2>
        <span className="text-sm text-gray-400">
          {packedCount} of {items.length} packed
        </span>
      </div>

      {/* Progress Bar */}
      <div className="mb-6">
        <div className="h-2 bg-white/10 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ type: "spring", stiffness: 100 }}
            className="h-full bg-gradient-to-r from-primary to-secondary"
          />
        </div>
        <p className="text-xs text-gray-400 mt-2">{Math.round(progress)}% complete</p>
      </div>

      {/* Add New Item */}
      <div className="mb-6 flex gap-2">
        <input
          type="text"
          value={newItem}
          onChange={(e) => setNewItem(e.target.value)}
          onKeyPress={(e) => e.key === "Enter" && addItem()}
          placeholder="Add new item..."
          className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-primary"
        />
        <button
          onClick={addItem}
          className="bg-primary text-white px-4 py-2 rounded-xl font-medium hover:bg-primary/90 transition-colors flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Add
        </button>
      </div>

      {/* Items by Category */}
      <div className="space-y-6">
        {categories.map((category) => {
          const categoryItems = items.filter((item) => item.category === category);
          if (categoryItems.length === 0) return null;

          return (
            <div key={category}>
              <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-3">
                {category}
              </h3>

              <div className="space-y-2">
                {categoryItems.map((item, index) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className={`p-3 rounded-xl border flex items-center gap-3 group transition-colors ${
                      item.packed
                        ? "bg-white/5 border-white/5"
                        : "bg-white/5 border-white/10 hover:bg-white/10"
                    }`}
                  >
                    <button
                      onClick={() => toggleItem(item.id)}
                      className={`flex-shrink-0 ${
                        item.packed ? "text-primary" : "text-gray-600 group-hover:text-primary"
                      } transition-colors`}
                    >
                      {item.packed ? (
                        <CheckCircle2 className="w-5 h-5" />
                      ) : (
                        <Circle className="w-5 h-5" />
                      )}
                    </button>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <p
                          className={`text-sm transition-all ${
                            item.packed
                              ? "text-gray-500 line-through"
                              : "text-white"
                          }`}
                        >
                          {item.item}
                        </p>
                        {item.isAI && (
                          <span className="flex-shrink-0 px-2 py-0.5 bg-primary/20 text-primary text-[10px] font-bold rounded flex items-center gap-1">
                            <Zap className="w-2.5 h-2.5" /> AI
                          </span>
                        )}
                        {item.weight && (
                          <span className="flex-shrink-0 text-xs text-gray-500">
                            {item.weight}
                          </span>
                        )}
                      </div>
                    </div>

                    <button
                      onClick={() => deleteItem(item.id)}
                      className="flex-shrink-0 text-gray-600 hover:text-red-400 transition-colors opacity-0 group-hover:opacity-100"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </motion.div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Total Weight Estimate */}
      <div className="mt-8 p-4 bg-white/5 rounded-xl border border-white/5">
        <div className="flex items-center gap-2 text-sm">
          <Luggage className="w-4 h-4 text-secondary" />
          <span className="text-gray-400">Estimated Total Weight:</span>
          <span className="font-bold text-white">
            {items.reduce((sum, item) => {
              if (item.weight) {
                const value = parseInt(item.weight);
                return sum + value;
              }
              return sum;
            }, 0) / 1000}
            kg
          </span>
        </div>
      </div>
    </div>
  );
}
