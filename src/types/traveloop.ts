export type TripStatus = "active" | "upcoming" | "completed";

export interface Trip {
  id: string;
  title: string;
  destination: string;
  startDate: string;
  endDate: string;
  budget: number;
  spent: number;
  participants: number;
  image: string;
  status: TripStatus;
  aiOptimized: boolean;
}

export interface WeatherDayDTO {
  day: string;
  date: string;
  high: number;
  low: number;
  condition: string;
  rainfall: number;
  humidity: number;
  uvIndex: number;
  windSpeed: number;
  aiNote: string;
}

export interface BudgetBreakdownDTO {
  transport: number;
  stay: number;
  food: number;
  activities: number;
  emergency: number;
}

export interface JournalEntry {
  id: string;
  tripId: string | null;
  title: string;
  body: string;
  mood: string;
  createdAt: string;
  aiSummary?: string;
}

export interface SharedTripPayload {
  slug: string;
  title: string;
  destination: string;
  highlights: string[];
  isPublic: boolean;
  tripId: string;
}
