import { FileWarning } from "lucide-react";

import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { EmptyState } from "@/components/ui/empty-state";

export default function AdminReportsPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <AdminPageHeader title="Reports" />
      <div className="mt-6">
        <EmptyState icon={FileWarning} title="Reports are reserved for the next moderation pass" description="The admin area is protected and ready for report models or third-party reporting hooks." />
      </div>
    </main>
  );
}
