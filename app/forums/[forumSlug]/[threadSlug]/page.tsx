import { notFound } from "next/navigation";

import { PostCard } from "@/components/forums/post-card";
import { TiptapField } from "@/components/forms/tiptap-field";
import { Button } from "@/components/ui/button";
import { db } from "@/lib/db";
import { sanitizeHtml } from "@/lib/sanitize-html";
import { createReply } from "@/server/actions/forum.actions";

export const dynamic = "force-dynamic";

export default async function ThreadPage({ params }: { params: Promise<{ forumSlug: string; threadSlug: string }> }) {
  const { forumSlug, threadSlug } = await params;
  const thread = await db.thread.findFirst({
    where: { slug: threadSlug, forum: { slug: forumSlug } },
    include: { author: true, posts: { include: { author: true }, orderBy: { createdAt: "asc" } } },
  });

  if (!thread) {
    notFound();
  }

  return (
    <main className="mx-auto grid max-w-4xl gap-6 px-4 py-10 sm:px-6 lg:px-8">
      <article className="rounded-lg border bg-card p-5">
        {thread.headerImageUrl ? (
          <div className="-mx-5 -mt-5 mb-5 overflow-hidden rounded-t-lg bg-muted">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={thread.headerImageUrl} alt="" className="aspect-[3/1] w-full object-cover" />
          </div>
        ) : null}
        <div className="flex flex-wrap items-center gap-2">
          {thread.isPinned ? <span className="rounded-md bg-accent px-2 py-1 text-xs font-medium text-accent-foreground">Pinned</span> : null}
          {thread.isLocked ? <span className="rounded-md bg-muted px-2 py-1 text-xs font-medium text-muted-foreground">Locked</span> : null}
        </div>
        <h1 className="mt-3 text-3xl font-semibold">{thread.title}</h1>
        <p className="mt-1 text-sm text-muted-foreground">Started by {thread.author.displayName ?? thread.author.name ?? "Member"}</p>
        <div className="prose mt-5 max-w-none" dangerouslySetInnerHTML={{ __html: sanitizeHtml(thread.content) }} />
      </article>
      {thread.posts.map((post) => (
        <PostCard key={post.id} author={post.author.displayName ?? post.author.name ?? "Member"} content={post.content} />
      ))}
      {!thread.isLocked ? (
        <form action={createReply} className="grid gap-4 rounded-lg border bg-card p-5">
          <input type="hidden" name="threadId" value={thread.id} />
          <TiptapField name="content" label="Reply" />
          <Button className="w-fit">Post reply</Button>
        </form>
      ) : null}
    </main>
  );
}
