import { createUploadthing, type FileRouter } from "uploadthing/next";
import { UploadThingError } from "uploadthing/server";

import { getSession } from "@/lib/auth";

const f = createUploadthing();

async function requireUploadUser() {
  const session = await getSession();

  if (!session?.user?.id) {
    throw new UploadThingError("Authentication required.");
  }

  return { userId: session.user.id };
}

export const uploadRouter = {
  profileImageUploader: f({ image: { maxFileSize: "4MB", maxFileCount: 1 } })
    .middleware(requireUploadUser)
    .onUploadComplete(async ({ metadata, file }) => ({ userId: metadata.userId, url: file.ufsUrl })),
  headerImageUploader: f({ image: { maxFileSize: "8MB", maxFileCount: 1 } })
    .middleware(requireUploadUser)
    .onUploadComplete(async ({ metadata, file }) => ({ userId: metadata.userId, url: file.ufsUrl })),
  forumPostHeaderUploader: f({ image: { maxFileSize: "8MB", maxFileCount: 1 } })
    .middleware(requireUploadUser)
    .onUploadComplete(async ({ metadata, file }) => ({ userId: metadata.userId, url: file.ufsUrl })),
  bandImageUploader: f({ image: { maxFileSize: "8MB", maxFileCount: 1 } })
    .middleware(requireUploadUser)
    .onUploadComplete(async ({ metadata, file }) => ({ userId: metadata.userId, url: file.ufsUrl })),
  musicUploader: f({ audio: { maxFileSize: "64MB", maxFileCount: 1 } })
    .middleware(requireUploadUser)
    .onUploadComplete(async ({ metadata, file }) => ({ userId: metadata.userId, url: file.ufsUrl })),
  musicCoverUploader: f({ image: { maxFileSize: "8MB", maxFileCount: 1 } })
    .middleware(requireUploadUser)
    .onUploadComplete(async ({ metadata, file }) => ({ userId: metadata.userId, url: file.ufsUrl })),
  mediaUploader: f({
    image: { maxFileSize: "8MB", maxFileCount: 6 },
    video: { maxFileSize: "128MB", maxFileCount: 1 },
    audio: { maxFileSize: "64MB", maxFileCount: 3 },
  })
    .middleware(requireUploadUser)
    .onUploadComplete(async ({ metadata, file }) => ({ userId: metadata.userId, url: file.ufsUrl })),
  videoThumbnailUploader: f({ image: { maxFileSize: "4MB", maxFileCount: 1 } })
    .middleware(requireUploadUser)
    .onUploadComplete(async ({ metadata, file }) => ({ userId: metadata.userId, url: file.ufsUrl })),
} satisfies FileRouter;

export type UploadRouter = typeof uploadRouter;
