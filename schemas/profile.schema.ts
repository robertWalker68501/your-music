import { z } from "zod";

export const profileSchema = z.object({
  displayName: z.string().min(2).max(80),
  username: z.string().min(3).max(32).regex(/^[a-zA-Z0-9_]+$/),
  bio: z.string().max(1200).optional().or(z.literal("")),
  location: z.string().max(120).optional().or(z.literal("")),
  websiteUrl: z.url().optional().or(z.literal("")),
  youtubeUrl: z.url().optional().or(z.literal("")),
  instagramUrl: z.url().optional().or(z.literal("")),
  tiktokUrl: z.url().optional().or(z.literal("")),
  spotifyUrl: z.url().optional().or(z.literal("")),
  soundcloudUrl: z.url().optional().or(z.literal("")),
  avatarUrl: z.url().optional().or(z.literal("")),
});

export type ProfileInput = z.infer<typeof profileSchema>;
