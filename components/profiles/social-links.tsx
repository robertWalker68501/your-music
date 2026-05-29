import Link from "next/link";

const labels: Record<string, string> = {
  websiteUrl: "Website",
  youtubeUrl: "YouTube",
  instagramUrl: "Instagram",
  tiktokUrl: "TikTok",
  spotifyUrl: "Spotify",
  soundcloudUrl: "SoundCloud",
};

export function SocialLinks({ links }: { links: Record<string, string | null | undefined> }) {
  const entries = Object.entries(links).filter(([, value]) => Boolean(value));

  if (!entries.length) {
    return null;
  }

  return (
    <div className="flex flex-wrap gap-2">
      {entries.map(([key, value]) => (
        <Link key={key} href={value as string} className="rounded-md border px-3 py-1 text-sm hover:bg-muted">
          {labels[key] ?? key}
        </Link>
      ))}
    </div>
  );
}
