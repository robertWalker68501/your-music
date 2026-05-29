import { Disc3 } from "lucide-react";

import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { EmptyState } from "@/components/ui/empty-state";

export default function DashboardBandsPage() {
  return (
    <DashboardShell title="Bands">
      <EmptyState icon={Disc3} title="Band management is scaffolded" description="Band creation, membership, and admin roles are modeled for implementation." />
    </DashboardShell>
  );
}
