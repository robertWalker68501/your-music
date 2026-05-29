import Link from "next/link";
import { Plus } from "lucide-react";

import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { buttonVariants } from "@/components/ui/button";
import { db } from "@/lib/db";
import { cn } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function AdminForumsPage() {
  const threads = await db.thread.findMany({ include: { forum: true, author: true }, orderBy: { updatedAt: "desc" }, take: 100 });

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <AdminPageHeader
        title="Forum moderation"
        action={
          <Link href="/admin/forums/new" className={cn(buttonVariants(), "w-fit")}>
            <Plus className="size-4" aria-hidden="true" />
            New forum
          </Link>
        }
      />
      <div className="mt-6 grid gap-3">
        {threads.map((thread) => (
          <article key={thread.id} className="rounded-lg border bg-card p-4">
            <Link href={`/forums/${thread.forum.slug}/${thread.slug}`} className="font-medium text-foreground hover:text-primary hover:underline">
              {thread.title}
            </Link>
            <p className="text-sm text-muted-foreground">
              {thread.forum.name} by {thread.author.displayName ?? thread.author.name ?? "Member"} {thread.isLocked ? "Locked" : ""}
            </p>
          </article>
        ))}
      </div>
    </main>
  );
}
