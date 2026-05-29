import { DashboardSidebar } from "@/components/dashboard/dashboard-sidebar";

export function DashboardShell({ title, action, children }: { title: string; action?: React.ReactNode; children: React.ReactNode }) {
  return (
    <main className="mx-auto grid w-full max-w-7xl gap-6 px-4 py-8 sm:px-6 lg:grid-cols-[260px_1fr] lg:px-8">
      <DashboardSidebar />
      <section className="min-w-0 space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="text-sm font-medium text-primary">Dashboard</p>
            <h1 className="mt-1 text-3xl font-semibold">{title}</h1>
          </div>
          {action ? <div className="shrink-0">{action}</div> : null}
        </div>
        {children}
      </section>
    </main>
  );
}
