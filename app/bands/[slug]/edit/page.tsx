import { EmptyState } from "@/components/ui/empty-state";
import { Disc3 } from "lucide-react";

export default function EditBandPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <EmptyState icon={Disc3} title="Band editing is ready for wiring" description="The schema and member permissions are in place for the next implementation pass." />
    </main>
  );
}
