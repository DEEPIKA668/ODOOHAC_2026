"use client";

import { useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { PageTransition } from "@/components/layout/PageTransition";
import { TripHeader } from "@/components/trip-details/TripHeader";
import { TripOverview } from "@/components/trip-details/TripOverview";
import { TripItinerary } from "@/components/trip-details/TripItinerary";
import { TripWeather } from "@/components/trip-details/TripWeather";
import { TripBudget } from "@/components/trip-details/TripBudget";
import { TripCollaborators } from "@/components/trip-details/TripCollaborators";
import { useTraveloopStore } from "@/store/useTraveloopStore";

export default function TripDetailsPageContent() {
  const searchParams = useSearchParams();
  const id = searchParams.get("id") ?? "1";
  const trips = useTraveloopStore((s) => s.trips);

  const trip = useMemo(() => trips.find((t) => t.id === id), [trips, id]);

  return (
    <PageTransition>
      <div className="flex flex-col gap-8 pb-20">
        <TripHeader trip={trip} />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <TripOverview />
            <TripItinerary />
            <TripBudget />
          </div>

          <div className="space-y-8">
            <TripWeather />
            <TripCollaborators />
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
