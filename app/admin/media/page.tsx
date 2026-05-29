import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function AdminMediaPage() {
  const assets = await db.mediaAsset.findMany({ include: { user: true, band: true }, orderBy: { createdAt: "desc" }, take: 100 });

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <AdminPageHeader title="Media" />
      <div className="mt-6 grid gap-3">
        {assets.map((asset) => (
          <article key={asset.id} className="rounded-lg border bg-card p-4">
            <p className="font-medium">{asset.title ?? asset.fileKey}</p>
            <p className="text-sm text-muted-foreground">
              {asset.type} by {asset.band?.name ?? asset.user.displayName ?? asset.user.name ?? "Member"}
            </p>
          </article>
        ))}
      </div>
    </main>
  );
}
