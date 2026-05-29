import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { headers } from "next/headers";
import { cache } from "react";

import { db } from "@/lib/db";
import { canAdmin, canModerate, type UserRole } from "@/lib/permissions";

export const auth = betterAuth({
  secret: process.env.BETTER_AUTH_SECRET ?? "development-only-your-music-secret-change-me",
  baseURL: process.env.BETTER_AUTH_URL ?? "http://localhost:3000",
  database: prismaAdapter(db, {
    provider: "postgresql",
  }),
  emailAndPassword: {
    enabled: true,
  },
  user: {
    additionalFields: {
      username: { type: "string", required: false },
      displayName: { type: "string", required: false },
      slug: { type: "string", required: false },
      bio: { type: "string", required: false },
      role: { type: "string", required: false, defaultValue: "USER" },
      avatarUrl: { type: "string", required: false },
      headerImageUrl: { type: "string", required: false },
      location: { type: "string", required: false },
      websiteUrl: { type: "string", required: false },
      youtubeUrl: { type: "string", required: false },
      instagramUrl: { type: "string", required: false },
      tiktokUrl: { type: "string", required: false },
      spotifyUrl: { type: "string", required: false },
      soundcloudUrl: { type: "string", required: false },
    },
  },
});

export const getSession = cache(async () => {
  try {
    const requestHeaders = await headers();

    return await Promise.race([
      auth.api.getSession({
        headers: requestHeaders,
      }),
      new Promise<null>((resolve) => {
        setTimeout(() => resolve(null), 750);
      }),
    ]);
  } catch {
    return null;
  }
});

export async function requireUser() {
  const session = await getSession();

  if (!session?.user) {
    throw new Error("Authentication required.");
  }

  return session.user;
}

export async function requireAdmin() {
  const user = await requireUser();
  const role = user.role as UserRole | undefined;

  if (!canAdmin(role)) {
    throw new Error("Admin access required.");
  }

  return user;
}

export async function requireModerator() {
  const user = await requireUser();
  const role = user.role as UserRole | undefined;

  if (!canModerate(role)) {
    throw new Error("Moderator access required.");
  }

  return user;
}
