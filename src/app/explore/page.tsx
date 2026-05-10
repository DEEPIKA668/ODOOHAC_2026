import { Suspense } from "react";
import { PageTransition } from "@/components/layout/PageTransition";
import { DestinationExplorer } from "@/components/explore/DestinationExplorer";
import { TrendingDestinations } from "@/components/explore/TrendingDestinations";
import { RecommendedTrips } from "@/components/explore/RecommendedTrips";
import { CityAndActivitySearch } from "@/components/explore/CityAndActivitySearch";

export default function ExplorePage() {
  return (
    <PageTransition>
      <div className="flex flex-col gap-8 pb-20">
        <div>
          <h1 className="text-4xl font-bold mb-2">Explore Destinations</h1>
          <p className="text-gray-400">
            Discover your next adventure with AI-powered recommendations
          </p>
        </div>

        <Suspense
          fallback={
            <div className="glass-panel rounded-3xl h-64 animate-pulse border border-white/10" />
          }
        >
          <CityAndActivitySearch />
        </Suspense>
        <DestinationExplorer />
        <TrendingDestinations />
        <RecommendedTrips />
      </div>
    </PageTransition>
  );
}
