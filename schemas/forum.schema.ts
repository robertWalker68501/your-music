import { z } from "zod";

export const threadSchema = z.object({
  forumSlug: z.string().min(1),
  title: z.string().min(4).max(160),
  headerImageUrl: z.url().optional().or(z.literal("")),
  content: z.string().min(8),
});

export const replySchema = z.object({
  threadId: z.string().min(1),
  content: z.string().min(2),
});

export const adminForumSchema = z.object({
  categoryId: z.string().min(1),
  name: z.string().min(2).max(80),
  description: z.string().max(240).optional().or(z.literal("")),
  sortOrder: z.coerce.number().int().min(0).max(999).default(0),
});
