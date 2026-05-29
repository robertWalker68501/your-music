"use server";

import { revalidatePath } from "next/cache";

import { db } from "@/lib/db";
import { requireModerator, requireUser } from "@/lib/auth";
import { sanitizeHtml } from "@/lib/sanitize-html";
import { slugify } from "@/lib/slugify";
import { replySchema, threadSchema } from "@/schemas/forum.schema";

export async function createThread(formData: FormData) {
  const user = await requireUser();
  const input = threadSchema.parse(Object.fromEntries(formData));
  const forum = await db.forum.findUniqueOrThrow({ where: { slug: input.forumSlug } });
  const slug = slugify(input.title);

  await db.thread.create({
    data: {
      forumId: forum.id,
      authorId: user.id,
      title: input.title,
      slug,
      headerImageUrl: input.headerImageUrl || null,
      content: sanitizeHtml(input.content),
    },
  });

  await db.forum.update({
    where: { id: forum.id },
    data: { threadCount: { increment: 1 } },
  });

  revalidatePath("/dashboard");
  revalidatePath(`/forums/${input.forumSlug}`);
  revalidatePath(`/forums/${input.forumSlug}/${slug}`);
}

export async function createReply(formData: FormData) {
  const user = await requireUser();
  const input = replySchema.parse(Object.fromEntries(formData));

  const post = await db.post.create({
    data: {
      threadId: input.threadId,
      authorId: user.id,
      content: sanitizeHtml(input.content),
    },
    include: { thread: { include: { forum: true } } },
  });

  await db.forum.update({
    where: { id: post.thread.forumId },
    data: { postCount: { increment: 1 } },
  });

  revalidatePath("/dashboard");
  revalidatePath(`/forums/${post.thread.forum.slug}/${post.thread.slug}`);
}

export async function toggleThreadLock(threadId: string) {
  await requireModerator();
  const thread = await db.thread.findUniqueOrThrow({ where: { id: threadId } });
  await db.thread.update({ where: { id: threadId }, data: { isLocked: !thread.isLocked } });
  revalidatePath("/forums");
}
