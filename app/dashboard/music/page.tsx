import Link from "next/link";
import { ExternalLink, Music2, Plus } from "lucide-react";

import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { cn } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function DashboardMusicPage() {
  const session = await getSession();
  const tracks = session?.user?.id
    ? await db.musicTrack.findMany({
        where: { userId: session.user.id },
        orderBy: { updatedAt: "desc" },
      })
    : [];

  return (
    <DashboardShell
      title="Music"
      action={
        <Link href="/dashboard/music/new" className={cn(buttonVariants(), "w-fit")}>
          <Plus className="size-4" aria-hidden="true" />
          Add track
        </Link>
      }
    >
      {tracks.length ? (
        <div className="overflow-hidden rounded-lg border bg-card">
          <div className="divide-y">
            {tracks.map((track) => (
              <div key={track.id} className="flex flex-wrap items-center justify-between gap-3 p-4">
                <div className="flex min-w-0 items-center gap-3">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-md bg-muted">
                    <Music2 className="size-5 text-primary" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <Link href={`/music/${track.slug}`} className="truncate font-medium hover:text-primary hover:underline">
                      {track.title}
                    </Link>
                    <p className="text-sm text-muted-foreground">{track.genre || "No genre set"}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge className={track.isPublic ? "bg-primary text-primary-foreground" : undefined}>{track.isPublic ? "Public" : "Draft"}</Badge>
                  <Link href={`/music/${track.slug}`} className="inline-flex size-9 items-center justify-center rounded-md hover:bg-muted" aria-label={`View ${track.title}`}>
                    <ExternalLink className="size-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <EmptyState icon={Music2} title="No tracks yet" description="Add your first track to start building your music catalog." />
      )}
    </DashboardShell>
  );
}
