import { PageTransition } from "@/components/layout/PageTransition";
import { TripsGrid } from "@/components/trips/TripsGrid";
import { CreateTripButton } from "@/components/trips/CreateTripButton";
import { TripsStats } from "@/components/trips/TripsStats";

export default function TripsPage() {
  return (
    <PageTransition>
      <div className="flex flex-col gap-8 pb-20">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-4xl font-bold mb-2">My Trips</h1>
            <p className="text-gray-400">
              Manage all your adventures in one place
            </p>
          </div>
          <CreateTripButton />
        </div>

        <TripsStats />

        <div>
          <h2 className="text-2xl font-bold mb-6">Active & Upcoming</h2>
          <TripsGrid filter="active" />
        </div>

        <div>
          <h2 className="text-2xl font-bold mb-6">Completed Trips</h2>
          <TripsGrid filter="completed" />
        </div>
      </div>
    </PageTransition>
  );
}
