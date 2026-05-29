import Link from "next/link";
import { MessageSquare } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function ForumCard({ name, slug, description, count = 0 }: { name: string; slug: string; description?: string | null; count?: number }) {
  return (
    <Link href={`/forums/${slug}`}>
      <Card className="h-full transition-colors hover:bg-muted/40">
        <CardHeader>
          <MessageSquare className="size-5 text-primary" aria-hidden="true" />
          <CardTitle>{name}</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">{description}</p>
          <p className="mt-4 text-xs font-medium text-muted-foreground">{count} threads</p>
        </CardContent>
      </Card>
    </Link>
  );
}
