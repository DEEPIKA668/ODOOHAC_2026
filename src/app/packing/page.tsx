import { PageTransition } from "@/components/layout/PageTransition";
import { PackingChecklist } from "@/components/packing/PackingChecklist";
import { AIPackingAssistant } from "@/components/packing/AIPackingAssistant";

export default function PackingPage() {
  return (
    <PageTransition>
      <div className="flex flex-col gap-8 pb-20">
        <div>
          <h1 className="text-4xl font-bold mb-2">Packing Checklist</h1>
          <p className="text-gray-400">
            AI-powered packing recommendations for your trip
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <PackingChecklist />
          </div>
          <div>
            <AIPackingAssistant />
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
