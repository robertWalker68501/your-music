import Link from "next/link";
import { Music2 } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type TrackCardProps = {
  title: string;
  slug: string;
  genre?: string | null;
  artist?: string | null;
};

export function TrackCard({ title, slug, genre, artist }: TrackCardProps) {
  return (
    <Link href={`/music/${slug}`}>
      <Card className="h-full transition-colors hover:bg-muted/40">
        <CardHeader>
          <Music2 className="size-5 text-primary" aria-hidden="true" />
          <CardTitle>{title}</CardTitle>
        </CardHeader>
        <CardContent className="flex items-center justify-between gap-3 text-sm text-muted-foreground">
          <span>{artist ?? "Independent artist"}</span>
          {genre ? <Badge>{genre}</Badge> : null}
        </CardContent>
      </Card>
    </Link>
  );
}
