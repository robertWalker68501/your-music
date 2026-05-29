import { Film } from "lucide-react";

import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { EmptyState } from "@/components/ui/empty-state";

export default function DashboardVideosPage() {
  return (
    <DashboardShell title="Videos">
      <EmptyState icon={Film} title="Video sharing is scaffolded" description="External video links and thumbnail uploads are represented in the schema and actions." />
    </DashboardShell>
  );
}
