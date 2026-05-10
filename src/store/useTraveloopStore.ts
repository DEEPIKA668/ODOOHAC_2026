import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type {
  BudgetBreakdownDTO,
  JournalEntry,
  Trip,
  WeatherDayDTO,
} from "@/types/traveloop";
import { MOCK_JOURNAL_SEED } from "@/lib/mock-data";

interface BudgetApiShape {
  breakdown: BudgetBreakdownDTO;
  total: number;
  aiOptimization: string[];
  overspendRisk: string;
}

interface WeatherApiShape {
  city: string;
  days: WeatherDayDTO[];
  alerts: { severity: string; message: string }[];
  source?: string;
  note?: string;
}

interface TraveloopState {
  trips: Trip[];
  tripsLoading: boolean;
  tripsError: string | null;
  weather: WeatherApiShape | null;
  weatherLoading: boolean;
  budgetSnapshot: BudgetApiShape | null;
  budgetLoading: boolean;
  journal: JournalEntry[];

  fetchTrips: () => Promise<void>;
  createTrip: (payload: Partial<Trip>) => Promise<Trip | null>;
  fetchWeather: (city?: string) => Promise<void>;
  fetchBudget: (tripId?: string, multiplier?: number) => Promise<void>;

  addJournalEntry: (entry: Omit<JournalEntry, "id" | "createdAt">) => void;
}

export const useTraveloopStore = create<TraveloopState>()(
  persist(
    (set, get) => ({
      trips: [],
      tripsLoading: false,
      tripsError: null,
      weather: null,
      weatherLoading: false,
      budgetSnapshot: null,
      budgetLoading: false,
      journal: MOCK_JOURNAL_SEED,

      fetchTrips: async () => {
        set({ tripsLoading: true, tripsError: null });
        try {
          const res = await fetch("/api/trips");
          if (!res.ok) throw new Error("Failed to load trips");
          const data = (await res.json()) as { trips: Trip[] };
          set({ trips: data.trips, tripsLoading: false });
        } catch (e) {
          set({
            tripsError: e instanceof Error ? e.message : "Unknown error",
            tripsLoading: false,
          });
        }
      },

      createTrip: async (payload) => {
        try {
          const res = await fetch("/api/trips", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          });
          if (!res.ok) throw new Error("Create failed");
          const data = (await res.json()) as { trip: Trip };
          const trip = data.trip;
          set({ trips: [...get().trips, trip] });
          return trip;
        } catch {
          return null;
        }
      },

      fetchWeather: async (city) => {
        set({ weatherLoading: true });
        try {
          let qCity = city?.trim();
          if (!qCity) {
            const trips = get().trips;
            const pick =
              trips.find((t) => t.status === "upcoming") ?? trips[0];
            qCity = pick?.destination?.split(",")[0]?.trim();
          }
          const q = qCity
            ? `?city=${encodeURIComponent(qCity)}`
            : "?city=London";
          const res = await fetch(`/api/weather${q}`);
          const data = (await res.json()) as WeatherApiShape;
          set({ weather: data, weatherLoading: false });
        } catch {
          set({ weatherLoading: false });
        }
      },

      fetchBudget: async (tripId, multiplier) => {
        set({ budgetLoading: true });
        try {
          const params = new URLSearchParams();
          if (tripId) params.set("tripId", tripId);
          if (multiplier != null) params.set("multiplier", String(multiplier));
          const qs = params.toString();
          const res = await fetch(`/api/budget${qs ? `?${qs}` : ""}`);
          const data = (await res.json()) as BudgetApiShape;
          set({ budgetSnapshot: data, budgetLoading: false });
        } catch {
          set({ budgetLoading: false });
        }
      },

      addJournalEntry: (entry) => {
        const full: JournalEntry = {
          ...entry,
          id: `je_${Date.now()}`,
          createdAt: new Date().toISOString(),
        };
        set({ journal: [full, ...get().journal] });
      },
    }),
    {
      name: "traveloop-journal",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ journal: state.journal }),
    }
  )
);
