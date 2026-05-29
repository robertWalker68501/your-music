import { notFound } from "next/navigation";

import { BandMemberList } from "@/components/bands/band-member-list";
import { TrackCard } from "@/components/music/track-card";
import { ProfileHeader } from "@/components/profiles/profile-header";
import { SocialLinks } from "@/components/profiles/social-links";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function BandPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const band = await db.band.findUnique({
    where: { slug },
    include: {
      members: { include: { user: true } },
      musicTracks: { where: { isPublic: true } },
      events: { where: { isPublic: true } },
    },
  });

  if (!band) {
    notFound();
  }

  return (
    <main className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:px-8">
      <ProfileHeader name={band.name} bio={band.bio} location={band.location} image={band.avatarUrl} />
      <SocialLinks
        links={{
          websiteUrl: band.websiteUrl,
          youtubeUrl: band.youtubeUrl,
          instagramUrl: band.instagramUrl,
          tiktokUrl: band.tiktokUrl,
          spotifyUrl: band.spotifyUrl,
          soundcloudUrl: band.soundcloudUrl,
        }}
      />
      <section>
        <h2 className="text-2xl font-semibold">Members</h2>
        <div className="mt-4">
          <BandMemberList members={band.members.map((member) => ({ name: member.user.displayName ?? member.user.name ?? "Member", role: member.roleInBand, isAdmin: member.isAdmin }))} />
        </div>
      </section>
      <section>
        <h2 className="text-2xl font-semibold">Music</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {band.musicTracks.map((track) => <TrackCard key={track.id} title={track.title} slug={track.slug} genre={track.genre} artist={band.name} />)}
        </div>
      </section>
    </main>
  );
}
