import { MapPin } from "lucide-react";

export function ProfileHeader({
  name,
  bio,
  location,
  image,
}: {
  name: string;
  bio?: string | null;
  location?: string | null;
  image?: string | null;
}) {
  return (
    <section className="overflow-hidden rounded-lg border bg-card">
      <div className="h-40 bg-[linear-gradient(135deg,var(--secondary),var(--primary),var(--accent))]" />
      <div className="px-5 pb-5">
        <div className="-mt-12 flex flex-col gap-4 sm:flex-row sm:items-end">
          <div className="flex size-24 items-center justify-center overflow-hidden rounded-lg border-4 border-card bg-muted text-2xl font-semibold">
            {image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={image} alt="" className="h-full w-full object-cover" />
            ) : (
              name.slice(0, 1)
            )}
          </div>
          <div className="pb-1">
            <h1 className="text-3xl font-semibold">{name}</h1>
            {location ? (
              <p className="mt-1 flex items-center gap-1 text-sm text-muted-foreground">
                <MapPin className="size-4" aria-hidden="true" />
                {location}
              </p>
            ) : null}
          </div>
        </div>
        {bio ? <p className="mt-4 max-w-3xl text-muted-foreground">{bio}</p> : null}
      </div>
    </section>
  );
}
