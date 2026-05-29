import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t bg-card">
      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-10 text-sm text-muted-foreground sm:px-6 md:grid-cols-3 lg:px-8">
        <div>
          <p className="font-semibold text-foreground">Your Music</p>
          <p className="mt-2 max-w-sm">A community platform for musicians, bands, venues, and fans.</p>
        </div>
        <div className="flex gap-4 md:justify-center">
          <Link href="/forums" className="hover:text-foreground">
            Forums
          </Link>
          <Link href="/music" className="hover:text-foreground">
            Music
          </Link>
          <Link href="/events" className="hover:text-foreground">
            Events
          </Link>
        </div>
        <p className="md:text-right">Built for discovery, collaboration, and the next show.</p>
      </div>
    </footer>
  );
}
