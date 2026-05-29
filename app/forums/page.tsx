import { ForumCard } from "@/components/forums/forum-card";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";
export const metadata = { title: "Forums" };

export default async function ForumsPage() {
  const categories = await db.forumCategory.findMany({
    include: { forums: { orderBy: { sortOrder: "asc" } } },
    orderBy: { sortOrder: "asc" },
  });
  const forums = categories.flatMap((category) => category.forums);

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-semibold">Community forums</h1>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {forums.map((forum) => (
          <ForumCard key={forum.id} name={forum.name} slug={forum.slug} description={forum.description} count={forum.threadCount} />
        ))}
      </div>
    </main>
  );
}
