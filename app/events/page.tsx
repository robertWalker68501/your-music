import Link from "next/link";
import { CalendarDays } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { db } from "@/lib/db";
import { formatDate } from "@/lib/utils";

export const dynamic = "force-dynamic";
export const metadata = { title: "Events" };

export default async function EventsPage() {
  const events = await db.event.findMany({ where: { isPublic: true }, include: { user: true, band: true }, orderBy: { startDate: "asc" } });

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-semibold">Events</h1>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {events.map((event) => (
          <Link key={event.id} href={`/events/${event.slug}`}>
            <Card className="h-full hover:bg-muted/40">
              <CardHeader>
                <CalendarDays className="size-5 text-primary" aria-hidden="true" />
                <CardTitle>{event.title}</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                {formatDate(event.startDate)} at {event.venueName}
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </main>
  );
}
