import Link from "next/link";

import { ProfileHeader } from "@/components/profiles/profile-header";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";
export const metadata = { title: "Musicians" };

export default async function MusiciansPage() {
  const musicians = await db.musicianProfile.findMany({
    where: { isPublic: true },
    include: { user: true },
    orderBy: { updatedAt: "desc" },
  });

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-semibold">Musicians</h1>
      <div className="mt-6 grid gap-5">
        {musicians.map((profile) => (
          <Link key={profile.id} href={`/musicians/${profile.user.slug ?? profile.user.username}`}>
            <ProfileHeader name={profile.stageName} bio={profile.bio} location={profile.location} image={profile.user.avatarUrl ?? profile.user.image} />
          </Link>
        ))}
      </div>
    </main>
  );
}
