import { z } from "zod";

export const eventSchema = z.object({
  title: z.string().min(2).max(160),
  description: z.string().max(3000).optional().or(z.literal("")),
  venueName: z.string().min(2).max(160),
  address: z.string().max(200).optional().or(z.literal("")),
  city: z.string().min(2).max(120),
  state: z.string().max(80).optional().or(z.literal("")),
  startDate: z.coerce.date(),
  endDate: z.coerce.date().optional(),
  ticketUrl: z.url().optional().or(z.literal("")),
  isPublic: z.coerce.boolean().default(true),
});
