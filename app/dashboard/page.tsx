import Link from "next/link";
import { redirect } from "next/navigation";
import { Calendar, Disc3, Film, MessageSquare, Music2, UserRound } from "lucide-react";

import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

const dateFormatter = new Intl.DateTimeFormat("en", {
  month: "short",
  day: "numeric",
  year: "numeric",
});

function pluralize(count: number, singular: string, plural = `${singular}s`) {
  return `${count} ${count === 1 ? singular : plural}`;
}

function formatDate(date: Date) {
  return dateFormatter.format(date);
}

export default async function DashboardPage() {
  const session = await getSession();

  if (!session?.user?.id) {
    redirect("/sign-in");
  }

  const userId = session.user.id;
  const now = new Date();

  const [user, trackCount, latestTrack, videoCount, latestVideo, eventCount, nextEvent, ownedBandCount, latestBand, threadCount, replyCount, latestThread] =
    await Promise.all([
      db.user.findUnique({
        where: { id: userId },
        select: {
          displayName: true,
          name: true,
          username: true,
          bio: true,
          avatarUrl: true,
          image: true,
          location: true,
        },
      }),
      db.musicTrack.count({ where: { userId } }),
      db.musicTrack.findFirst({
        where: { userId },
        orderBy: { createdAt: "desc" },
        select: { title: true, createdAt: true },
      }),
      db.video.count({ where: { userId } }),
      db.video.findFirst({
        where: { userId },
        orderBy: { createdAt: "desc" },
        select: { title: true, createdAt: true },
      }),
      db.event.count({ where: { userId } }),
      db.event.findFirst({
        where: { userId, startDate: { gte: now } },
        orderBy: { startDate: "asc" },
        select: { title: true, startDate: true, city: true, state: true },
      }),
      db.band.count({ where: { ownerId: userId } }),
      db.band.findFirst({
        where: { ownerId: userId },
        orderBy: { createdAt: "desc" },
        select: { name: true, createdAt: true },
      }),
      db.thread.count({ where: { authorId: userId } }),
      db.post.count({ where: { authorId: userId } }),
      db.thread.findFirst({
        where: { authorId: userId },
        orderBy: { createdAt: "desc" },
        select: { title: true, createdAt: true },
      }),
    ]);

  const completedProfileFields = [user?.displayName || user?.name, user?.username, user?.bio, user?.avatarUrl || user?.image, user?.location].filter(Boolean).length;
  const profilePercent = Math.round((completedProfileFields / 5) * 100);

  const cards = [
    {
      title: "Profile",
      icon: UserRound,
      href: "/dashboard/profile",
      metric: `${profilePercent}% complete`,
      text: user?.username ? `Public handle: @${user.username}` : "Add a username so listeners can find you.",
      detail: user?.displayName || user?.name || "Profile details need attention",
    },
    {
      title: "Music",
      icon: Music2,
      href: "/dashboard/music",
      metric: pluralize(trackCount, "track"),
      text: latestTrack ? `Latest upload: ${latestTrack.title}` : "Upload your first track.",
      detail: latestTrack ? `Added ${formatDate(latestTrack.createdAt)}` : "No track uploads yet",
    },
    {
      title: "Videos",
      icon: Film,
      href: "/dashboard/videos",
      metric: pluralize(videoCount, "video"),
      text: latestVideo ? `Latest video: ${latestVideo.title}` : "Share a session, clip, or music video.",
      detail: latestVideo ? `Added ${formatDate(latestVideo.createdAt)}` : "No video posts yet",
    },
    {
      title: "Events",
      icon: Calendar,
      href: "/dashboard/events",
      metric: pluralize(eventCount, "event"),
      text: nextEvent ? `Next show: ${nextEvent.title}` : "Publish an upcoming show or ticket link.",
      detail: nextEvent ? `${formatDate(nextEvent.startDate)}${nextEvent.city ? ` in ${nextEvent.city}${nextEvent.state ? `, ${nextEvent.state}` : ""}` : ""}` : "No upcoming events",
    },
    {
      title: "Bands",
      icon: Disc3,
      href: "/dashboard/bands",
      metric: pluralize(ownedBandCount, "band"),
      text: latestBand ? `Newest band page: ${latestBand.name}` : "Create a band page and invite members.",
      detail: latestBand ? `Created ${formatDate(latestBand.createdAt)}` : "No band pages yet",
    },
    {
      title: "Forums",
      icon: MessageSquare,
      href: "/forums",
      metric: `${pluralize(threadCount, "thread")} / ${pluralize(replyCount, "reply", "replies")}`,
      text: latestThread ? `Latest thread: ${latestThread.title}` : "Start or join a community conversation.",
      detail: latestThread ? `Posted ${formatDate(latestThread.createdAt)}` : "No forum activity yet",
    },
  ];

  return (
    <DashboardShell title="Overview">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {cards.map((card) => (
          <Link key={card.title} href={card.href} className="group block h-full">
            <Card className="flex h-full flex-col transition-colors group-hover:border-primary/60 group-hover:bg-muted/30">
              <CardHeader className="flex flex-row items-start justify-between gap-3 space-y-0">
                <div>
                  <CardTitle>{card.title}</CardTitle>
                  <p className="mt-1 text-sm text-muted-foreground">{card.detail}</p>
                </div>
                <span className="flex size-10 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
                  <card.icon className="size-5" aria-hidden="true" />
                </span>
              </CardHeader>
              <CardContent className="mt-auto">
                <p className="text-2xl font-semibold tracking-tight">{card.metric}</p>
                <p className="mt-2 text-sm text-muted-foreground">{card.text}</p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </DashboardShell>
  );
}
