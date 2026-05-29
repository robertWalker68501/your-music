import { BandCard } from "@/components/bands/band-card";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";
export const metadata = { title: "Bands" };

export default async function BandsPage() {
  const bands = await db.band.findMany({ orderBy: { updatedAt: "desc" } });

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-semibold">Bands</h1>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {bands.map((band) => <BandCard key={band.id} name={band.name} slug={band.slug} genre={band.genre} location={band.location} />)}
      </div>
    </main>
  );
}
