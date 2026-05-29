"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { db } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { roles, type UserRole } from "@/lib/permissions";
import { slugify } from "@/lib/slugify";
import { adminForumSchema } from "@/schemas/forum.schema";

export async function updateUserRole(userId: string, role: UserRole) {
  await requireAdmin();

  if (!roles.includes(role)) {
    throw new Error("Invalid role.");
  }

  await db.user.update({ where: { id: userId }, data: { role } });
  revalidatePath("/admin/users");
}

export async function createForum(formData: FormData) {
  await requireAdmin();

  const input = adminForumSchema.parse(Object.fromEntries(formData));
  const slug = slugify(input.name);

  await db.forum.create({
    data: {
      categoryId: input.categoryId,
      name: input.name,
      slug,
      description: input.description || null,
      sortOrder: input.sortOrder,
    },
  });

  revalidatePath("/admin/forums");
  revalidatePath("/forums");
  redirect("/admin/forums");
}
