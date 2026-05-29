import { notFound } from "next/navigation";

import { TrackCard } from "@/components/music/track-card";
import { ProfileHeader } from "@/components/profiles/profile-header";
import { SocialLinks } from "@/components/profiles/social-links";
import { Badge } from "@/components/ui/badge";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function MusicianPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const user = await db.user.findFirst({
    where: { OR: [{ slug }, { username: slug }] },
    include: {
      musicianProfile: true,
      musicTracks: { where: { isPublic: true }, take: 6 },
      videos: { where: { isPublic: true }, take: 6 },
      events: { where: { isPublic: true }, take: 6 },
      bandMemberships: { include: { band: true } },
    },
  });

  if (!user) {
    notFound();
  }

  return (
    <main className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:px-8">
      <ProfileHeader name={user.musicianProfile?.stageName ?? user.displayName ?? user.name ?? "Musician"} bio={user.musicianProfile?.bio ?? user.bio} location={user.location} image={user.avatarUrl ?? user.image} />
      <SocialLinks
        links={{
          websiteUrl: user.websiteUrl,
          youtubeUrl: user.youtubeUrl,
          instagramUrl: user.instagramUrl,
          tiktokUrl: user.tiktokUrl,
          spotifyUrl: user.spotifyUrl,
          soundcloudUrl: user.soundcloudUrl,
        }}
      />
      <section className="flex flex-wrap gap-2">
        {user.musicianProfile?.genres.map((genre) => <Badge key={genre}>{genre}</Badge>)}
        {user.musicianProfile?.instruments.map((instrument) => <Badge key={instrument}>{instrument}</Badge>)}
      </section>
      <section>
        <h2 className="text-2xl font-semibold">Tracks</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {user.musicTracks.map((track) => <TrackCard key={track.id} title={track.title} slug={track.slug} genre={track.genre} artist={user.displayName} />)}
        </div>
      </section>
    </main>
  );
}
