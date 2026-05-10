import { PageTransition } from "@/components/layout/PageTransition";
import { WelcomePanel } from "@/components/dashboard/WelcomePanel";
import { AgentSystem } from "@/components/dashboard/AgentSystem";
import { AIChatAssistant } from "@/components/dashboard/AIChatAssistant";
import { TravelTwinProfile } from "@/components/dashboard/TravelTwinProfile";
import { DashboardQuickStats } from "@/components/dashboard/DashboardQuickStats";
import { RecentActivity } from "@/components/dashboard/RecentActivity";
import { UpcomingTripsPanel } from "@/components/dashboard/UpcomingTripsPanel";
import { DashboardMapSection } from "@/components/dashboard/DashboardMap";
import { DashboardBootstrap } from "@/components/dashboard/DashboardBootstrap";

export default function Home() {
  return (
    <PageTransition>
      <DashboardBootstrap />
      <div className="flex flex-col gap-8 pb-20">
        <WelcomePanel />
        <AgentSystem />
        
        {/* Quick Stats */}
        <DashboardQuickStats />
        
        {/* Main Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-4">
          <div className="lg:col-span-2 min-h-[500px] glass-panel rounded-3xl p-6 relative overflow-hidden flex flex-col">
            <div className="flex items-center justify-between gap-4 mb-4 z-10 relative flex-wrap">
              <h2 className="text-xl font-bold text-white">
                Live Global Intelligence Map
              </h2>
              <span className="text-[10px] uppercase tracking-wider text-gray-500">
                Google Maps · trip orbit
              </span>
            </div>
            <DashboardMapSection />
          </div>
          
          <div className="flex flex-col gap-4">
             <UpcomingTripsPanel />
             
             <TravelTwinProfile />
          </div>
        </div>

        {/* Recent Activity */}
        <RecentActivity />
      </div>
      
      <AIChatAssistant />
    </PageTransition>
  );
}
