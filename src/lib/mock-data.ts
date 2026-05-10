import type {
  BudgetBreakdownDTO,
  JournalEntry,
  SharedTripPayload,
  Trip,
  WeatherDayDTO,
} from "@/types/traveloop";

export const MOCK_TRIPS: Trip[] = [
  {
    id: "1",
    title: "Neo-Tokyo Cyberpunk Tour",
    destination: "Tokyo, Japan",
    startDate: "Oct 12",
    endDate: "Oct 20",
    budget: 3200,
    spent: 2840,
    participants: 2,
    image: "bg-gradient-to-br from-purple-600 to-pink-600",
    status: "upcoming",
    aiOptimized: true,
  },
  {
    id: "2",
    title: "Paris Art & Culinary",
    destination: "Paris, France",
    startDate: "Dec 05",
    endDate: "Dec 12",
    budget: 2800,
    spent: 0,
    participants: 3,
    image: "bg-gradient-to-br from-blue-600 to-purple-600",
    status: "upcoming",
    aiOptimized: true,
  },
  {
    id: "3",
    title: "Bali Beach Retreat",
    destination: "Bali, Indonesia",
    startDate: "Jul 01",
    endDate: "Jul 08",
    budget: 1500,
    spent: 1450,
    participants: 1,
    image: "bg-gradient-to-br from-green-600 to-blue-600",
    status: "completed",
    aiOptimized: false,
  },
];

export const MOCK_WEATHER_DAYS: WeatherDayDTO[] = [
  {
    day: "Today",
    date: "May 10",
    high: 28,
    low: 22,
    condition: "Sunny",
    rainfall: 0,
    humidity: 45,
    uvIndex: 7,
    windSpeed: 12,
    aiNote: "Perfect for outdoor activities. Grab the sunscreen!",
  },
  {
    day: "Tomorrow",
    date: "May 11",
    high: 26,
    low: 20,
    condition: "Partly Cloudy",
    rainfall: 5,
    humidity: 55,
    uvIndex: 6,
    windSpeed: 15,
    aiNote: "Ideal for sightseeing. Bring a light jacket.",
  },
  {
    day: "Thursday",
    date: "May 12",
    high: 22,
    low: 18,
    condition: "Rainy",
    rainfall: 45,
    humidity: 80,
    uvIndex: 2,
    windSpeed: 25,
    aiNote: "Moving outdoor activities indoors. Museums recommended.",
  },
  {
    day: "Friday",
    date: "May 13",
    high: 25,
    low: 19,
    condition: "Cloudy",
    rainfall: 10,
    humidity: 65,
    uvIndex: 4,
    windSpeed: 14,
    aiNote: "Good recovery day. Perfect sunset timing at 7:45 PM.",
  },
  {
    day: "Saturday",
    date: "May 14",
    high: 29,
    low: 23,
    condition: "Sunny",
    rainfall: 0,
    humidity: 40,
    uvIndex: 8,
    windSpeed: 10,
    aiNote: "Best day for beach and water activities!",
  },
];

export const MOCK_BUDGET_DEFAULT: BudgetBreakdownDTO = {
  transport: 780,
  stay: 1420,
  food: 640,
  activities: 520,
  emergency: 240,
};

export function sumBudgetBreakdown(b: BudgetBreakdownDTO): number {
  return (
    b.transport + b.stay + b.food + b.activities + b.emergency
  );
}

/** Baseline total used by What-If multiplier → `/api/budget` */
export const MOCK_BUDGET_BASELINE_TOTAL =
  sumBudgetBreakdown(MOCK_BUDGET_DEFAULT);

export const MOCK_JOURNAL_SEED: JournalEntry[] = [
  {
    id: "j1",
    tripId: "1",
    title: "First orbit over Shibuya",
    body: "Neon density hit different tonight. AI rerouted us past the crowds.",
    mood: "Electric",
    createdAt: new Date().toISOString(),
    aiSummary: "High-energy urban exploration · sentiment: thrilled",
  },
  {
    id: "j2",
    tripId: null,
    title: "Planning pulse",
    body: "Budget Agent tightened flights; Weather Agent flagged drizzle — swapped Day 2 to galleries.",
    mood: "Focused",
    createdAt: new Date().toISOString(),
    aiSummary: "Systems-aligned planning session",
  },
];

export const MOCK_SHARED_TRIPS: SharedTripPayload[] = [
  {
    slug: "neo-tokyo-preview",
    tripId: "1",
    title: "Neo-Tokyo Cyberpunk Tour",
    destination: "Tokyo, Japan",
    highlights: [
      "AI Updated Plan: Day 3 indoor pivot",
      "Food Discovery Agent: 6 omakase matches",
      "Safety Agent: low-risk night corridors",
    ],
    isPublic: true,
  },
];
