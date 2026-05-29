import Link from "next/link";
import { CalendarDays, Disc3, MessageSquare, Music2, Radio, Users } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const features = [
  { title: "Musician profiles", icon: Users, text: "Show your sound, instruments, influences, links, tracks, videos, and shows." },
  { title: "Band pages", icon: Disc3, text: "Create a shared home for members, media, events, and collaboration." },
  { title: "Community forums", icon: MessageSquare, text: "Start threads, answer questions, find collaborators, and moderate conversations." },
  { title: "Music sharing", icon: Music2, text: "Upload tracks, add cover art, and let people hear what you are building." },
  { title: "Video sharing", icon: Radio, text: "Post sessions, clips, interviews, and external video links." },
  { title: "Show dates", icon: CalendarDays, text: "Publish public event pages fans can browse and share." },
];

export default function Home() {
  return (
    <main>
      <section className="relative overflow-hidden border-b">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1501386761578-eac5c94b800a?q=80&w=1800&auto=format&fit=crop')] bg-cover bg-center opacity-20" />
        <div className="absolute inset-0 bg-[linear-gradient(135deg,var(--background)_5%,transparent_50%,var(--accent)_140%)]" />
        <div className="relative mx-auto grid min-h-[78vh] max-w-7xl content-center gap-10 px-4 py-20 sm:px-6 lg:grid-cols-[1fr_420px] lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-wider text-primary">Musicians, bands, fans, one community</p>
            <h1 className="mt-4 text-5xl font-semibold leading-tight sm:text-6xl">Your Music</h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">
              Build a profile, form a band, share songs and videos, announce shows, and find people who want to make something with you.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/sign-up" className={cn(buttonVariants(), "h-11")}>
                Join the community
              </Link>
              <Link href="/forums" className={cn(buttonVariants({ variant: "outline" }), "h-11")}>
                Browse forums
              </Link>
            </div>
          </div>
          <div className="rounded-lg border bg-card/90 p-5 shadow-xl backdrop-blur">
            <p className="text-sm font-medium text-muted-foreground">Live platform preview</p>
            <div className="mt-4 grid gap-3">
              {["Profiles", "Bands", "Forum threads", "Tracks", "Videos", "Events"].map((item) => (
                <div key={item} className="flex items-center justify-between rounded-md border bg-background/80 px-4 py-3">
                  <span>{item}</span>
                  <span className="rounded-md bg-muted px-2 py-1 text-xs text-muted-foreground">Ready</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-primary">Everything in the first build</p>
          <h2 className="mt-2 text-3xl font-semibold">Profiles, pages, posts, tracks, clips, and shows.</h2>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <Card key={feature.title}>
              <CardHeader>
                <feature.icon className="size-6 text-primary" aria-hidden="true" />
                <CardTitle>{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-6 text-muted-foreground">{feature.text}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </main>
  );
}
