import { FormFieldControl } from "@/components/forms/form-field-control";
import { ImagePicker } from "@/components/forms/image-picker";
import { TiptapField } from "@/components/forms/tiptap-field";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/select";
import { db } from "@/lib/db";
import { createThread } from "@/server/actions/forum.actions";

export const dynamic = "force-dynamic";

export default async function NewThreadPage({ searchParams }: { searchParams: Promise<{ forum?: string }> }) {
  const { forum: selectedForum } = await searchParams;
  const forums = await db.forum.findMany({ orderBy: { name: "asc" } });

  return (
    <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-semibold">New thread</h1>
      <form action={createThread} className="mt-6 grid gap-5 rounded-lg border bg-card p-5">
        <label className="grid gap-2 text-sm font-medium">
          Forum
          <Select name="forumSlug" defaultValue={selectedForum ?? forums[0]?.slug}>
            {forums.map((forum) => <option key={forum.id} value={forum.slug}>{forum.name}</option>)}
          </Select>
        </label>
        <FormFieldControl label="Title" name="title" />
        <ImagePicker endpoint="forumPostHeaderUploader" name="headerImageUrl" label="Header image" />
        <TiptapField name="content" label="Post" />
        <Button className="w-fit">Create thread</Button>
      </form>
    </main>
  );
}
