import Link from "next/link";
import { notFound } from "next/navigation";

import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function VideoPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const video = await db.video.findUnique({ where: { slug }, include: { user: true, band: true } });

  if (!video) {
    notFound();
  }

  return (
    <main className="mx-auto grid max-w-4xl gap-5 px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-semibold">{video.title}</h1>
      <p className="text-muted-foreground">By {video.band?.name ?? video.user.displayName ?? video.user.name}</p>
      <Link href={video.videoUrl} className="rounded-lg border bg-card p-6 text-primary hover:bg-muted/40">
        Open video source
      </Link>
      {video.description ? <p className="text-muted-foreground">{video.description}</p> : null}
    </main>
  );
}
