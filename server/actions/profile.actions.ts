"use server";

import { revalidatePath } from "next/cache";

import { db } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { slugify } from "@/lib/slugify";
import { profileSchema } from "@/schemas/profile.schema";

export async function updateProfile(formData: FormData) {
  const user = await requireUser();
  const input = profileSchema.parse(Object.fromEntries(formData));

  await db.user.update({
    where: { id: user.id },
    data: {
      ...input,
      slug: slugify(input.username),
    },
  });

  revalidatePath("/dashboard");
  revalidatePath("/dashboard/profile");
  revalidatePath(`/musicians/${slugify(input.username)}`);
}
