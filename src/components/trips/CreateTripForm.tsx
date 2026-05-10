"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import {
  MapPin,
  Calendar,
  DollarSign,
  Users,
  Sparkles,
  ArrowRight,
  CloudSun,
  Loader2,
} from "lucide-react";
import { useTraveloopStore } from "@/store/useTraveloopStore";

function fmtShortDate(iso: string) {
  if (!iso) return "";
  const d = new Date(`${iso}T12:00:00`);
  return d.toLocaleDateString(undefined, { month: "short", day: "numeric" });
}

export function CreateTripForm() {
  const router = useRouter();
  const createTrip = useTraveloopStore((s) => s.createTrip);
  const [submitting, setSubmitting] = useState(false);
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    destination: "",
    startDate: "",
    endDate: "",
    budget: "",
    travelers: "1",
    interests: [] as string[],
    pace: "moderate",
    description: "",
  });
  const [weatherHint, setWeatherHint] = useState<{
    city: string;
    line: string;
    source?: string;
  } | null>(null);
  const [weatherLoading, setWeatherLoading] = useState(false);

  const interests = [
    "Adventure",
    "Culture",
    "Food",
    "Nature",
    "Beach",
    "Mountains",
    "History",
    "Nightlife",
    "Shopping",
    "Art",
  ];

  useEffect(() => {
    const raw = formData.destination.trim();
    const city = raw.split(",")[0]?.trim() ?? "";
    if (city.length < 3) {
      setWeatherHint(null);
      setWeatherLoading(false);
      return;
    }
    const t = window.setTimeout(() => {
      void (async () => {
        setWeatherLoading(true);
        try {
          const res = await fetch(
            `/api/weather?city=${encodeURIComponent(city)}`
          );
          const data = (await res.json()) as {
            city?: string;
            days?: { condition: string; high: number; low: number }[];
            source?: string;
          };
          const d0 = data.days?.[0];
          if (d0) {
            setWeatherHint({
              city: data.city ?? city,
              line: `${d0.condition} · ${d0.high}° / ${d0.low}°`,
              source: data.source,
            });
          } else setWeatherHint(null);
        } catch {
          setWeatherHint(null);
        } finally {
          setWeatherLoading(false);
        }
      })();
    }, 450);
    return () => window.clearTimeout(t);
  }, [formData.destination]);

  const handleInterestToggle = (interest: string) => {
    setFormData((prev) => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter((i) => i !== interest)
        : [...prev.interests, interest],
    }));
  };

  const handleNext = () => {
    if (step < 4) setStep(step + 1);
  };

  const handlePrev = () => {
    if (step > 1) setStep(step - 1);
  };

  async function handleConfirm() {
    setSubmitting(true);
    const dest = formData.destination.trim();
    const title = dest
      ? `${dest.split(",")[0].trim()} Pulse`
      : "New orbit";
    const trip = await createTrip({
      title,
      destination: dest || "TBD",
      startDate: fmtShortDate(formData.startDate),
      endDate: fmtShortDate(formData.endDate),
      budget: Number(formData.budget) || 0,
      spent: 0,
      participants: Number(formData.travelers) || 1,
      image: "bg-gradient-to-br from-violet-600 to-cyan-600",
      status: "upcoming",
      aiOptimized: true,
    });
    setSubmitting(false);
    if (trip) {
      router.push(`/trip?id=${trip.id}`);
    }
  }

  return (
    <div className="glass-panel p-8 rounded-3xl">
      {/* Progress Indicator */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold text-white">
            {step === 1 && "Destination & Dates"}
            {step === 2 && "Budget & Travelers"}
            {step === 3 && "Your Interests"}
            {step === 4 && "Review & Confirm"}
          </h2>
          <span className="text-sm text-gray-400">
            Step {step} of 4
          </span>
        </div>
        <div className="h-1 bg-white/10 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: "25%" }}
            animate={{ width: `${(step / 4) * 100}%` }}
            transition={{ type: "spring", stiffness: 100 }}
            className="h-full bg-gradient-to-r from-primary to-secondary"
          />
        </div>
      </div>

      {/* Step 1: Destination & Dates */}
      {step === 1 && (
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          className="space-y-6"
        >
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-3">
              <div className="flex items-center gap-2 mb-2">
                <MapPin className="w-5 h-5 text-secondary" />
                Where do you want to go?
              </div>
            </label>
            <input
              type="text"
              placeholder="e.g., Tokyo, Paris, Bali"
              value={formData.destination}
              onChange={(e) =>
                setFormData({ ...formData, destination: e.target.value })
              }
              className="w-full bg-white/10 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-primary"
            />
            {weatherLoading ? (
              <div className="mt-3 flex items-center gap-2 text-xs text-gray-500">
                <Loader2 className="w-3.5 h-3.5 animate-spin text-primary" />
                Weather agent scanning…
              </div>
            ) : weatherHint ? (
              <div className="mt-3 flex items-start gap-3 rounded-xl border border-primary/25 bg-primary/10 px-4 py-3">
                <CloudSun className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-semibold text-primary uppercase tracking-wider">
                    Live forecast · {weatherHint.city}
                  </p>
                  <p className="text-sm text-gray-200 mt-1">{weatherHint.line}</p>
                  {weatherHint.source ? (
                    <p className="text-[10px] text-gray-500 mt-1">
                      source: {weatherHint.source}
                    </p>
                  ) : null}
                </div>
              </div>
            ) : null}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-3">
                <div className="flex items-center gap-2 mb-2">
                  <Calendar className="w-5 h-5 text-secondary" />
                  Start Date
                </div>
              </label>
              <input
                type="date"
                value={formData.startDate}
                onChange={(e) =>
                  setFormData({ ...formData, startDate: e.target.value })
                }
                className="w-full bg-white/10 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-3">
                End Date
              </label>
              <input
                type="date"
                value={formData.endDate}
                onChange={(e) =>
                  setFormData({ ...formData, endDate: e.target.value })
                }
                className="w-full bg-white/10 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
          </div>
        </motion.div>
      )}

      {/* Step 2: Budget & Travelers */}
      {step === 2 && (
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          className="space-y-6"
        >
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-3">
              <div className="flex items-center gap-2 mb-2">
                <DollarSign className="w-5 h-5 text-secondary" />
                Total Budget
              </div>
            </label>
            <div className="relative">
              <span className="absolute left-4 top-3 text-gray-400">$</span>
              <input
                type="number"
                placeholder="5000"
                value={formData.budget}
                onChange={(e) =>
                  setFormData({ ...formData, budget: e.target.value })
                }
                className="w-full bg-white/10 border border-white/10 rounded-xl pl-8 pr-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-3">
              <div className="flex items-center gap-2 mb-2">
                <Users className="w-5 h-5 text-secondary" />
                Number of Travelers
              </div>
            </label>
            <div className="grid grid-cols-4 gap-3">
              {[1, 2, 3, 4].map((num) => (
                <button
                  key={num}
                  onClick={() =>
                    setFormData({ ...formData, travelers: num.toString() })
                  }
                  className={`py-3 rounded-xl font-medium transition-all ${
                    formData.travelers === num.toString()
                      ? "bg-primary text-white neon-border"
                      : "bg-white/5 text-gray-400 hover:bg-white/10"
                  }`}
                >
                  {num}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-3">
              Travel Pace
            </label>
            <div className="space-y-2">
              {["slow", "moderate", "fast"].map((pace) => (
                <button
                  key={pace}
                  onClick={() =>
                    setFormData({ ...formData, pace })
                  }
                  className={`w-full p-3 rounded-xl text-left transition-all border ${
                    formData.pace === pace
                      ? "bg-primary/20 border-primary text-white"
                      : "bg-white/5 border-white/10 text-gray-400 hover:bg-white/10"
                  }`}
                >
                  <span className="font-medium capitalize">{pace} Pace</span>
                  <p className="text-xs text-gray-400 mt-1">
                    {pace === "slow" && "Relaxed & leisurely exploration"}
                    {pace === "moderate" && "Balanced activities & downtime"}
                    {pace === "fast" && "Maximum experiences & adventure"}
                  </p>
                </button>
              ))}
            </div>
          </div>
        </motion.div>
      )}

      {/* Step 3: Interests */}
      {step === 3 && (
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          className="space-y-6"
        >
          <div>
            <p className="text-sm text-gray-400 mb-4">
              Select your interests (choose as many as you like)
            </p>
            <div className="grid grid-cols-2 gap-3">
              {interests.map((interest) => (
                <button
                  key={interest}
                  onClick={() => handleInterestToggle(interest)}
                  className={`p-4 rounded-xl text-center font-medium transition-all border ${
                    formData.interests.includes(interest)
                      ? "bg-primary/20 border-primary text-white"
                      : "bg-white/5 border-white/10 text-gray-400 hover:bg-white/10"
                  }`}
                >
                  {interest}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-3">
              Additional Notes
            </label>
            <textarea
              placeholder="Tell us more about your vision for this trip..."
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
              className="w-full bg-white/10 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-primary resize-none"
              rows={4}
            />
          </div>
        </motion.div>
      )}

      {/* Step 4: Review */}
      {step === 4 && (
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          className="space-y-4"
        >
          <div className="p-4 bg-white/5 rounded-xl border border-white/10">
            <p className="text-xs text-gray-400 uppercase tracking-wider mb-2">
              Destination
            </p>
            <p className="text-lg font-bold text-white">{formData.destination}</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 bg-white/5 rounded-xl border border-white/10">
              <p className="text-xs text-gray-400 uppercase tracking-wider mb-2">
                Dates
              </p>
              <p className="text-sm font-medium text-white">
                {formData.startDate} to {formData.endDate}
              </p>
            </div>
            <div className="p-4 bg-white/5 rounded-xl border border-white/10">
              <p className="text-xs text-gray-400 uppercase tracking-wider mb-2">
                Budget
              </p>
              <p className="text-sm font-medium text-white">${formData.budget}</p>
            </div>
          </div>

          <div className="p-4 bg-primary/10 rounded-xl border border-primary/20">
            <p className="text-sm text-gray-300">
              <span className="font-bold">✨ AI is ready!</span> We will generate personalized recommendations, optimize your itinerary, and provide real-time weather intelligence once you confirm.
            </p>
          </div>
        </motion.div>
      )}

      {/* Navigation Buttons */}
      <div className="flex gap-4 mt-8">
        {step > 1 && (
          <button
            onClick={handlePrev}
            className="flex-1 py-3 px-6 bg-white/10 hover:bg-white/20 text-white rounded-xl font-medium transition-colors"
          >
            Back
          </button>
        )}
        {step < 4 ? (
          <button
            onClick={handleNext}
            className="flex-1 py-3 px-6 bg-primary hover:bg-primary/90 text-white rounded-xl font-bold neon-border flex items-center justify-center gap-2 transition-all"
          >
            Next
            <ArrowRight className="w-5 h-5" />
          </button>
        ) : (
          <button
            type="button"
            disabled={submitting}
            onClick={handleConfirm}
            className="flex-1 py-3 px-6 bg-gradient-to-r from-primary to-secondary hover:shadow-lg hover:shadow-primary/30 text-white rounded-xl font-bold neon-border flex items-center justify-center gap-2 transition-all disabled:opacity-50"
          >
            <Sparkles className="w-5 h-5" />
            {submitting ? "Spawning orbit…" : "Create Trip & Generate Plan"}
          </button>
        )}
      </div>
    </div>
  );
}
