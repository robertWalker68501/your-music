import Link from "next/link";

const links = [
  { href: "/musicians", label: "Musicians" },
  { href: "/bands", label: "Bands" },
  { href: "/forums", label: "Forums" },
  { href: "/music", label: "Music" },
  { href: "/events", label: "Events" },
];

export function MobileNav() {
  return (
    <nav className="grid gap-2 md:hidden">
      {links.map((link) => (
        <Link key={link.href} href={link.href} className="rounded-md px-3 py-2 text-sm font-medium hover:bg-muted">
          {link.label}
        </Link>
      ))}
    </nav>
  );
}
