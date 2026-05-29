import { z } from "zod";

export const bandSchema = z.object({
  name: z.string().min(2).max(120),
  bio: z.string().max(3000).optional().or(z.literal("")),
  genre: z.string().max(80).optional().or(z.literal("")),
  location: z.string().max(120).optional().or(z.literal("")),
  websiteUrl: z.url().optional().or(z.literal("")),
});

export type BandInput = z.infer<typeof bandSchema>;
