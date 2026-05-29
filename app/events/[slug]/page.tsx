import Link from "next/link";
import { notFound } from "next/navigation";

import { buttonVariants } from "@/components/ui/button";
import { db } from "@/lib/db";
import { formatDate } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function EventPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const event = await db.event.findUnique({ where: { slug }, include: { user: true, band: true } });

  if (!event) {
    notFound();
  }

  return (
    <main className="mx-auto grid max-w-4xl gap-5 px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-semibold">{event.title}</h1>
      <p className="text-muted-foreground">
        {formatDate(event.startDate)} at {event.venueName}, {event.city}
        {event.state ? `, ${event.state}` : ""}
      </p>
      {event.description ? <p className="text-muted-foreground">{event.description}</p> : null}
      {event.ticketUrl ? <Link href={event.ticketUrl} className={buttonVariants()}>Tickets</Link> : null}
    </main>
  );
}
