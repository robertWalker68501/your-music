import "dotenv/config";

import { PrismaClient, Role, VideoSourceType } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";

import { forumCategories } from "../lib/forum-categories";
import { slugify } from "../lib/slugify";

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  const ada = await prisma.user.upsert({
    where: { email: "ada@yourmusic.test" },
    update: {},
    create: {
      email: "ada@yourmusic.test",
      name: "Ada Rivera",
      displayName: "Ada Rivera",
      username: "adarivera",
      slug: "ada-rivera",
      role: Role.MUSICIAN,
      bio: "Guitarist, producer, and community host.",
      location: "Los Angeles, CA",
      image: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?q=80&w=1200&auto=format&fit=crop",
      avatarUrl: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?q=80&w=1200&auto=format&fit=crop",
    },
  });

  await prisma.musicianProfile.upsert({
    where: { userId: ada.id },
    update: {},
    create: {
      userId: ada.id,
      stageName: "Ada Rivera",
      genres: ["Indie Rock", "Soul", "Bedroom Pop"],
      instruments: ["Guitar", "Vocals", "Synth"],
      influences: ["St. Vincent", "Brittany Howard", "The Internet"],
      bio: "Ada writes hook-heavy songs with warm guitars, bright synths, and late-night harmonies.",
      location: "Los Angeles, CA",
      availableForCollaboration: true,
    },
  });

  const band = await prisma.band.upsert({
    where: { slug: "the-signal-chain" },
    update: {},
    create: {
      name: "The Signal Chain",
      slug: "the-signal-chain",
      bio: "A tight live band blending indie rock, groove, and synth textures.",
      genre: "Indie Rock",
      location: "Los Angeles, CA",
      ownerId: ada.id,
      avatarUrl: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?q=80&w=1200&auto=format&fit=crop",
      headerImageUrl: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?q=80&w=1600&auto=format&fit=crop",
    },
  });

  await prisma.bandMember.upsert({
    where: { bandId_userId: { bandId: band.id, userId: ada.id } },
    update: {},
    create: {
      bandId: band.id,
      userId: ada.id,
      roleInBand: "Guitar / Vocals",
      isAdmin: true,
    },
  });

  const categories = await Promise.all(
    forumCategories.map((category, index) =>
      prisma.forumCategory.upsert({
        where: { slug: category.slug },
        update: {
          name: category.name,
          description: category.description ?? null,
          sortOrder: index + 1,
        },
        create: {
          name: category.name,
          slug: category.slug,
          description: category.description ?? null,
          sortOrder: index + 1,
        },
      }),
    ),
  );

  const forum = await prisma.forum.upsert({
    where: { slug: "collaboration-board" },
    update: {},
    create: {
      categoryId: categories[0].id,
      name: "Collaboration Board",
      slug: "collaboration-board",
      description: "Find players, singers, producers, and co-writers.",
      sortOrder: 1,
      threadCount: 1,
      postCount: 1,
    },
  });

  const thread = await prisma.thread.upsert({
    where: { forumId_slug: { forumId: forum.id, slug: "welcome-to-your-music" } },
    update: {},
    create: {
      forumId: forum.id,
      authorId: ada.id,
      title: "Welcome to Your Music",
      slug: "welcome-to-your-music",
      content: "<p>Introduce yourself, share what you play, and say what you are building.</p>",
      isPinned: true,
    },
  });

  await prisma.post.createMany({
    data: [
      {
        threadId: thread.id,
        authorId: ada.id,
        content: "<p>I am looking for drummers who love odd grooves and clean pocket.</p>",
      },
    ],
    skipDuplicates: true,
  });

  await prisma.musicTrack.upsert({
    where: { slug: "north-hollywood-demo" },
    update: {},
    create: {
      userId: ada.id,
      bandId: band.id,
      title: "North Hollywood Demo",
      slug: "north-hollywood-demo",
      description: "A bright demo track for testing the music player UI.",
      audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
      coverImageUrl: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?q=80&w=1200&auto=format&fit=crop",
      genre: "Indie Rock",
      duration: 216,
    },
  });

  await prisma.video.upsert({
    where: { slug: "rehearsal-room-session" },
    update: {},
    create: {
      userId: ada.id,
      bandId: band.id,
      title: "Rehearsal Room Session",
      slug: "rehearsal-room-session",
      description: "A live-room clip embedded from an external source.",
      videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
      thumbnailUrl: "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?q=80&w=1200&auto=format&fit=crop",
      sourceType: VideoSourceType.YOUTUBE,
    },
  });

  await prisma.event.upsert({
    where: { slug: slugify("The Signal Chain at Echo Room") },
    update: {},
    create: {
      userId: ada.id,
      bandId: band.id,
      title: "The Signal Chain at Echo Room",
      slug: "the-signal-chain-at-echo-room",
      description: "A full-band set with new songs and friends on the bill.",
      venueName: "Echo Room",
      address: "123 Sunset Blvd",
      city: "Los Angeles",
      state: "CA",
      startDate: new Date("2026-07-18T20:00:00-07:00"),
      ticketUrl: "https://example.com/tickets",
    },
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
