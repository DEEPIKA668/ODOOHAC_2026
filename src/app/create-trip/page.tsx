import { PageTransition } from "@/components/layout/PageTransition";
import { CreateTripForm } from "@/components/trips/CreateTripForm";
import { TravelTwinProfile } from "@/components/dashboard/TravelTwinProfile";

export default function CreateTripPage() {
  return (
    <PageTransition>
      <div className="flex flex-col gap-8 pb-20">
        <div>
          <h1 className="text-4xl font-bold mb-2">Create New Trip</h1>
          <p className="text-gray-400">
            Tell us about your dream adventure
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <CreateTripForm />
          </div>
          <div>
            <TravelTwinProfile />
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
