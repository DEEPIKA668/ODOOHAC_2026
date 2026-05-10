import { PageTransition } from "@/components/layout/PageTransition";
import { TimelineBuilder } from "@/components/itinerary/TimelineBuilder";

export default function ItineraryPage() {
  return (
    <PageTransition>
      <div className="flex flex-col lg:flex-row gap-8 pb-20">
        <div className="flex-1">
          <h1 className="text-3xl font-bold mb-2">Dynamic Itinerary</h1>
          <p className="text-gray-400 mb-8">Drag and drop to reorder. AI agents are monitoring weather and traffic in real-time.</p>
          <TimelineBuilder />
        </div>
        
        <div className="w-full lg:w-[400px] xl:w-[500px]">
          <div className="glass-panel p-6 rounded-3xl sticky top-24">
            <h2 className="text-xl font-bold text-white mb-4">Map View</h2>
            <div className="h-[500px] bg-[#0a0a0a]/50 rounded-2xl flex items-center justify-center relative overflow-hidden">
               <p className="text-gray-500 font-medium z-10">Route Visualization Placeholder</p>
               {/* Map overlay elements */}
               <svg className="absolute inset-0 w-full h-full stroke-primary/30 stroke-2" fill="none">
                 <path d="M 50 50 Q 150 150 200 50 T 350 150" className="animate-[dash_3s_linear_infinite]" strokeDasharray="5,5" />
               </svg>
            </div>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
