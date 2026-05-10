import { MOCK_TRIPS } from "@/lib/mock-data";
import type { Trip } from "@/types/traveloop";

export let tripsMemory: Trip[] = [...MOCK_TRIPS];

export function appendTrip(trip: Trip) {
  tripsMemory = [...tripsMemory, trip];
}

export function getTripById(id: string) {
  return tripsMemory.find((t) => t.id === id);
}
