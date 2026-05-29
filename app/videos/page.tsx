import Link from "next/link";
import { Film } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";
export const metadata = { title: "Videos" };

export default async function VideosPage() {
  const videos = await db.video.findMany({ where: { isPublic: true }, include: { user: true }, orderBy: { updatedAt: "desc" } });

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-semibold">Videos</h1>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {videos.map((video) => (
          <Link key={video.id} href={`/videos/${video.slug}`}>
            <Card className="h-full hover:bg-muted/40">
              <CardHeader>
                <Film className="size-5 text-primary" aria-hidden="true" />
                <CardTitle>{video.title}</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">{video.user.displayName ?? video.user.name}</CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </main>
  );
}
