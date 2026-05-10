import { PageTransition } from "@/components/layout/PageTransition";
import { AnalyticsDashboard } from "@/components/analytics/AnalyticsDashboard";

export default function AnalyticsPage() {
  return (
    <PageTransition>
      <AnalyticsDashboard />
    </PageTransition>
  );
}
