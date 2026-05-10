import { Suspense } from "react";
import TripDetailsPageContent from "@/app/trip/TripDetailsPageContent";

export default function TripDetailsPage() {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center min-h-[40vh] text-gray-500">
          Syncing trip orbit…
        </div>
      }
    >
      <TripDetailsPageContent />
    </Suspense>
  );
}
