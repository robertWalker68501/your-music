"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { db } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { slugify } from "@/lib/slugify";
import { musicTrackSchema, videoSchema } from "@/schemas/music.schema";

export async function createTrack(formData: FormData) {
  const user = await requireUser();
  const input = musicTrackSchema.parse(Object.fromEntries(formData));
  const slug = slugify(input.title);

  await db.musicTrack.create({
    data: {
      ...input,
      coverImageUrl: input.coverImageUrl || null,
      genre: input.genre || null,
      slug,
      userId: user.id,
    },
  });

  revalidatePath("/dashboard/music");
  revalidatePath("/dashboard");
  revalidatePath("/music");
  revalidatePath(`/music/${slug}`);
  redirect("/dashboard/music");
}

export async function createVideo(formData: FormData) {
  const user = await requireUser();
  const input = videoSchema.parse(Object.fromEntries(formData));
  const slug = slugify(input.title);

  await db.video.create({
    data: {
      ...input,
      thumbnailUrl: input.thumbnailUrl || null,
      slug,
      userId: user.id,
    },
  });

  revalidatePath("/dashboard");
  revalidatePath("/dashboard/videos");
  revalidatePath("/videos");
  revalidatePath(`/videos/${slug}`);
}
