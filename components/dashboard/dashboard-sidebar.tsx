import Link from "next/link";
import { Calendar, Disc3, Film, LayoutDashboard, Music2, Users } from "lucide-react";

const dashboardLinks = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/profile", label: "Profile", icon: Users },
  { href: "/dashboard/music", label: "Music", icon: Music2 },
  { href: "/dashboard/videos", label: "Videos", icon: Film },
  { href: "/dashboard/events", label: "Events", icon: Calendar },
  { href: "/dashboard/bands", label: "Bands", icon: Disc3 },
];

export function DashboardSidebar() {
  return (
    <aside className="rounded-lg border bg-card p-3">
      <nav className="grid gap-1">
        {dashboardLinks.map((link) => (
          <Link key={link.href} href={link.href} className="flex items-center gap-2 rounded-md px-3 py-2 text-sm hover:bg-muted">
            <link.icon className="size-4" aria-hidden="true" />
            {link.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
