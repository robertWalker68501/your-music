import { TrackCard } from "@/components/music/track-card";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";
export const metadata = { title: "Music" };

export default async function MusicPage() {
  const tracks = await db.musicTrack.findMany({ where: { isPublic: true }, include: { user: true }, orderBy: { updatedAt: "desc" } });

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-semibold">Music</h1>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {tracks.map((track) => <TrackCard key={track.id} title={track.title} slug={track.slug} genre={track.genre} artist={track.user.displayName ?? track.user.name} />)}
      </div>
    </main>
  );
}
