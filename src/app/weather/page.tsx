import { PageTransition } from "@/components/layout/PageTransition";
import { WeatherIntelligence } from "@/components/dashboard/WeatherIntelligence";

export default function WeatherPage() {
  return (
    <PageTransition>
      <WeatherIntelligence />
    </PageTransition>
  );
}
