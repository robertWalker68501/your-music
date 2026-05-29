"use server";

import { revalidatePath } from "next/cache";

import { db } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { slugify } from "@/lib/slugify";
import { bandSchema } from "@/schemas/band.schema";

export async function createBand(formData: FormData) {
  const user = await requireUser();
  const input = bandSchema.parse(Object.fromEntries(formData));
  const slug = slugify(input.name);

  await db.band.create({
    data: {
      ...input,
      slug,
      ownerId: user.id,
      members: {
        create: {
          userId: user.id,
          roleInBand: "Owner",
          isAdmin: true,
        },
      },
    },
  });

  revalidatePath("/dashboard");
  revalidatePath("/dashboard/bands");
  revalidatePath("/bands");
  revalidatePath(`/bands/${slug}`);
}
