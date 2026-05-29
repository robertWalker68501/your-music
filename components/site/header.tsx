import Link from "next/link";
import { Headphones, Menu } from "lucide-react";

import { Button, buttonVariants } from "@/components/ui/button";
import { ThemeToggle } from "@/components/site/theme-toggle";
import { UserMenu } from "@/components/site/user-menu";
import { getSession } from "@/lib/auth";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/musicians", label: "Musicians" },
  { href: "/bands", label: "Bands" },
  { href: "/forums", label: "Forums" },
  { href: "/music", label: "Music" },
  { href: "/events", label: "Events" },
];

export async function Header() {
  const session = await getSession();

  return (
    <header className="sticky top-0 z-40 border-b bg-background/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2 font-semibold">
          <span className="flex size-9 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <Headphones className="size-5" aria-hidden="true" />
          </span>
          <span>Your Music</span>
        </Link>
        <nav className="hidden items-center gap-6 text-sm font-medium text-muted-foreground md:flex">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="hover:text-foreground">
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          {session?.user ? (
            <UserMenu user={session.user} />
          ) : (
            <Link href="/sign-in" className={cn(buttonVariants(), "hidden sm:inline-flex")}>
              Sign in
            </Link>
          )}
          <ThemeToggle />
          <Button variant="ghost" size="icon" className="md:hidden" aria-label="Open navigation">
            <Menu className="size-5" aria-hidden="true" />
          </Button>
        </div>
      </div>
    </header>
  );
}
