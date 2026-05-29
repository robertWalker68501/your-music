import { sanitizeHtml } from "@/lib/sanitize-html";

export function PostCard({ author, content }: { author: string; content: string }) {
  return (
    <article className="rounded-lg border bg-card p-5">
      <p className="font-medium">{author}</p>
      <div className="prose mt-3 max-w-none text-sm" dangerouslySetInnerHTML={{ __html: sanitizeHtml(content) }} />
    </article>
  );
}
