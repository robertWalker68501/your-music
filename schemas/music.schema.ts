import { z } from "zod";

export const musicTrackSchema = z.object({
  title: z.string().min(2).max(160),
  description: z.string().max(2000).optional().or(z.literal("")),
  audioUrl: z.url(),
  coverImageUrl: z.url().optional().or(z.literal("")),
  genre: z.string().max(80).optional().or(z.literal("")),
  isPublic: z.coerce.boolean().default(true),
});

export const videoSchema = z.object({
  title: z.string().min(2).max(160),
  description: z.string().max(2000).optional().or(z.literal("")),
  videoUrl: z.url(),
  thumbnailUrl: z.url().optional().or(z.literal("")),
  isPublic: z.coerce.boolean().default(true),
});
