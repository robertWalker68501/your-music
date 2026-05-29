import Link from "next/link";
import { FileWarning, Image, MessageSquare, Shield, Users } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const adminLinks = [
  { href: "/admin/users", label: "Users", icon: Users, text: "Review accounts and update roles." },
  { href: "/admin/forums", label: "Forums", icon: MessageSquare, text: "Pin, lock, and moderate discussions." },
  { href: "/admin/media", label: "Media", icon: Image, text: "Review uploaded assets and metadata." },
  { href: "/admin/reports", label: "Reports", icon: FileWarning, text: "Triage moderation reports." },
];

export default function AdminPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex items-center gap-3">
        <Shield className="size-8 text-primary" aria-hidden="true" />
        <h1 className="text-3xl font-semibold">Admin</h1>
      </div>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {adminLinks.map((item) => (
          <Link key={item.href} href={item.href}>
            <Card className="h-full hover:bg-muted/40">
              <CardHeader>
                <item.icon className="size-5 text-primary" aria-hidden="true" />
                <CardTitle>{item.label}</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">{item.text}</CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </main>
  );
}
