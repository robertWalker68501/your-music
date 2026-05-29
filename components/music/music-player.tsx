import { Play } from "lucide-react";

export function MusicPlayer({ title, audioUrl }: { title: string; audioUrl: string }) {
  return (
    <div className="grid gap-3 rounded-lg border bg-card p-4">
      <div className="flex items-center gap-3">
        <span className="flex size-10 items-center justify-center rounded-md bg-primary text-primary-foreground">
          <Play className="size-4" aria-hidden="true" />
        </span>
        <p className="font-medium">{title}</p>
      </div>
      <audio controls className="w-full" src={audioUrl}>
        <track kind="captions" />
      </audio>
    </div>
  );
}
