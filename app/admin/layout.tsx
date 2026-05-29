import { redirect } from "next/navigation";

import { getSession } from "@/lib/auth";
import { canAdmin, type UserRole } from "@/lib/permissions";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await getSession();
  const role = session?.user?.role as UserRole | undefined;

  if (!session?.user || !canAdmin(role)) {
    redirect("/dashboard");
  }

  return children;
}
