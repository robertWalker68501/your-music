"use client";

import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { Bold, Italic, List } from "lucide-react";

import { Button } from "@/components/ui/button";

export function TiptapField({
  name,
  initialContent = "",
  label = "Content",
}: {
  name: string;
  initialContent?: string;
  label?: string;
}) {
  const editor = useEditor({
    extensions: [StarterKit],
    content: initialContent,
    immediatelyRender: false,
  });

  return (
    <div className="grid gap-2">
      <label className="text-sm font-medium">{label}</label>
      <div className="rounded-lg border bg-background">
        <div className="flex gap-1 border-b p-2">
          <Button type="button" variant="ghost" size="icon" aria-label="Bold" onClick={() => editor?.chain().focus().toggleBold().run()}>
            <Bold className="size-4" aria-hidden="true" />
          </Button>
          <Button type="button" variant="ghost" size="icon" aria-label="Italic" onClick={() => editor?.chain().focus().toggleItalic().run()}>
            <Italic className="size-4" aria-hidden="true" />
          </Button>
          <Button type="button" variant="ghost" size="icon" aria-label="Bullet list" onClick={() => editor?.chain().focus().toggleBulletList().run()}>
            <List className="size-4" aria-hidden="true" />
          </Button>
        </div>
        <EditorContent editor={editor} className="min-h-36 px-4 py-3 text-sm" />
      </div>
      <input type="hidden" name={name} value={editor?.getHTML() ?? initialContent} readOnly />
    </div>
  );
}
