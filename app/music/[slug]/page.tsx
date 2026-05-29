import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { MusicPlayer } from "@/components/music/music-player";
import { db } from "@/lib/db";
import { cn } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function TrackPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const track = await db.musicTrack.findUnique({ where: { slug }, include: { user: true, band: true } });

  if (!track) {
    notFound();
  }

  return (
    <main className="mx-auto grid max-w-4xl gap-6 px-4 py-10 sm:px-6 lg:px-8">
      <div>
        <Link href="/dashboard/music" className={cn(buttonVariants({ variant: "outline", size: "sm" }), "mb-4 w-fit")}>
          <ArrowLeft className="size-4" aria-hidden="true" />
          Dashboard music
        </Link>
        <h1 className="text-3xl font-semibold">{track.title}</h1>
        <p className="mt-2 text-muted-foreground">By {track.band?.name ?? track.user.displayName ?? track.user.name}</p>
      </div>
      <MusicPlayer title={track.title} audioUrl={track.audioUrl} />
      {track.description ? <p className="text-muted-foreground">{track.description}</p> : null}
    </main>
  );
}
