import { Calendar } from "lucide-react";

import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { EmptyState } from "@/components/ui/empty-state";

export default function DashboardEventsPage() {
  return (
    <DashboardShell title="Events">
      <EmptyState icon={Calendar} title="Event management is scaffolded" description="The event schema, route pages, and server action are ready for form wiring." />
    </DashboardShell>
  );
}
