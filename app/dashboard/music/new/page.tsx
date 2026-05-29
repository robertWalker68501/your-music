import { ArrowLeft } from "lucide-react";
import Link from "next/link";

import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { AudioPicker } from "@/components/forms/audio-picker";
import { FormFieldControl, TextareaField } from "@/components/forms/form-field-control";
import { ImagePicker } from "@/components/forms/image-picker";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { createTrack } from "@/server/actions/music.actions";

export const dynamic = "force-dynamic";

export default function NewTrackPage() {
  return (
    <DashboardShell
      title="Add track"
      action={
        <Link href="/dashboard/music" className={cn(buttonVariants({ variant: "outline" }), "w-fit")}>
          <ArrowLeft className="size-4" aria-hidden="true" />
          Music
        </Link>
      }
    >
      <Card>
        <CardHeader>
          <CardTitle>Track details</CardTitle>
        </CardHeader>
        <CardContent>
          <form action={createTrack} className="grid gap-5">
            <div className="grid gap-5 md:grid-cols-2">
              <FormFieldControl label="Title" name="title" required />
              <FormFieldControl label="Genre" name="genre" placeholder="Indie rock, jazz, hip-hop..." />
            </div>
            <TextareaField label="Description" name="description" rows={5} />
            <div className="grid gap-5 lg:grid-cols-[minmax(0,1.2fr)_minmax(280px,0.8fr)]">
              <AudioPicker name="audioUrl" label="Track audio" />
              <ImagePicker endpoint="musicCoverUploader" name="coverImageUrl" label="Cover image" />
            </div>
            <label className="flex items-center gap-3 text-sm font-medium">
              <input type="hidden" name="isPublic" value="false" />
              <input type="checkbox" name="isPublic" value="true" defaultChecked className="size-4 accent-primary" />
              Publish this track publicly
            </label>
            <Button className="w-fit">Create track</Button>
          </form>
        </CardContent>
      </Card>
    </DashboardShell>
  );
}
