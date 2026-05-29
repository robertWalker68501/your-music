import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { FormFieldControl, TextareaField } from "@/components/forms/form-field-control";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/select";
import { db } from "@/lib/db";
import { forumCategories } from "@/lib/forum-categories";
import { createForum } from "@/server/actions/admin.actions";

export const dynamic = "force-dynamic";

export default async function NewForumPage() {
  const categories = await Promise.all(
    forumCategories.map((category, index) =>
      db.forumCategory.upsert({
        where: { slug: category.slug },
        update: {
          name: category.name,
          description: category.description ?? null,
          sortOrder: index + 1,
        },
        create: {
          name: category.name,
          slug: category.slug,
          description: category.description ?? null,
          sortOrder: index + 1,
        },
      }),
    ),
  );

  return (
    <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
      <AdminPageHeader title="New forum" description="Add a forum to an existing category." />
      <form action={createForum} className="mt-6 grid gap-5 rounded-lg border bg-card p-5">
        <label className="grid gap-2 text-sm font-medium">
          Category
          <Select name="categoryId" defaultValue={categories[0]?.id} required>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </Select>
        </label>
        <FormFieldControl label="Name" name="name" required />
        <TextareaField label="Description" name="description" maxLength={240} />
        <FormFieldControl label="Sort order" name="sortOrder" type="number" min={0} max={999} defaultValue={0} />
        <Button className="w-fit">Create forum</Button>
      </form>
    </main>
  );
}
