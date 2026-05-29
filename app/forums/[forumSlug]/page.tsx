import Link from "next/link";
import { notFound } from "next/navigation";

import { ThreadList } from "@/components/forums/thread-list";
import { buttonVariants } from "@/components/ui/button";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function ForumDetailPage({ params }: { params: Promise<{ forumSlug: string }> }) {
  const { forumSlug } = await params;
  const forum = await db.forum.findUnique({
    where: { slug: forumSlug },
    include: { threads: { include: { author: true, posts: true }, orderBy: [{ isPinned: "desc" }, { updatedAt: "desc" }] } },
  });

  if (!forum) {
    notFound();
  }

  return (
    <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold">{forum.name}</h1>
          <p className="mt-2 text-muted-foreground">{forum.description}</p>
        </div>
        <Link href={`/forums/new-thread?forum=${forum.slug}`} className={buttonVariants()}>
          New thread
        </Link>
      </div>
      <div className="mt-6">
        <ThreadList
          forumSlug={forum.slug}
          threads={forum.threads.map((thread) => ({
            title: thread.title,
            slug: thread.slug,
            author: thread.author.displayName ?? thread.author.name ?? "Member",
            isPinned: thread.isPinned,
            replies: thread.posts.length,
          }))}
        />
      </div>
    </main>
  );
}
