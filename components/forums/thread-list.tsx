import Link from "next/link";
import { Pin } from "lucide-react";

export function ThreadList({
  forumSlug,
  threads,
}: {
  forumSlug: string;
  threads: Array<{ title: string; slug: string; author: string; isPinned?: boolean; replies?: number }>;
}) {
  return (
    <ul className="divide-y rounded-lg border bg-card">
      {threads.map((thread) => (
        <li key={thread.slug}>
          <Link href={`/forums/${forumSlug}/${thread.slug}`} className="flex items-center justify-between gap-4 p-4 hover:bg-muted/40">
            <div>
              <p className="flex items-center gap-2 font-medium">
                {thread.isPinned ? <Pin className="size-4 text-primary" aria-hidden="true" /> : null}
                {thread.title}
              </p>
              <p className="text-sm text-muted-foreground">Started by {thread.author}</p>
            </div>
            <span className="text-sm text-muted-foreground">{thread.replies ?? 0} replies</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
