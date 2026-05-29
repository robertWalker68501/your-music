import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function BandCard({ name, slug, genre, location }: { name: string; slug: string; genre?: string | null; location?: string | null }) {
  return (
    <Link href={`/bands/${slug}`}>
      <Card className="h-full transition-colors hover:bg-muted/40">
        <CardHeader>
          <CardTitle>{name}</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-2 text-sm text-muted-foreground">
          {genre ? <Badge>{genre}</Badge> : null}
          {location ? <span>{location}</span> : null}
        </CardContent>
      </Card>
    </Link>
  );
}
