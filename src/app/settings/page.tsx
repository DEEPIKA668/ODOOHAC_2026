import { PageTransition } from "@/components/layout/PageTransition";
import { SettingsPanel } from "@/components/settings/SettingsPanel";

export default function SettingsPage() {
  return (
    <PageTransition>
      <SettingsPanel />
    </PageTransition>
  );
}
