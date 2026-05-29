"use server";

import { revalidatePath } from "next/cache";

import { db } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { slugify } from "@/lib/slugify";
import { eventSchema } from "@/schemas/event.schema";

export async function createEvent(formData: FormData) {
  const user = await requireUser();
  const input = eventSchema.parse(Object.fromEntries(formData));
  const slug = slugify(input.title);

  await db.event.create({
    data: {
      ...input,
      slug,
      userId: user.id,
    },
  });

  revalidatePath("/dashboard");
  revalidatePath("/dashboard/events");
  revalidatePath("/events");
  revalidatePath(`/events/${slug}`);
}
