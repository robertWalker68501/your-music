"use client";

import { FileAudio, Loader2, UploadCloud } from "lucide-react";
import { useState } from "react";
import { generateReactHelpers } from "@uploadthing/react";

import { Input } from "@/components/ui/input";
import type { UploadRouter } from "@/lib/uploadthing";

const { useUploadThing } = generateReactHelpers<UploadRouter>();

type AudioPickerProps = {
  name?: string;
  label?: string;
};

export function AudioPicker({ name = "audioUrl", label = "Audio file" }: AudioPickerProps) {
  const [uploadedUrl, setUploadedUrl] = useState("");
  const [fileName, setFileName] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const { startUpload, isUploading } = useUploadThing("musicUploader", {
    onClientUploadComplete: (files) => {
      const url = files[0]?.ufsUrl ?? files[0]?.serverData?.url;

      if (url) {
        setUploadedUrl(url);
        setFileName(files[0]?.name ?? "Uploaded audio");
      }
    },
    onUploadError: (uploadError) => {
      setError(uploadError.message || "Upload failed. Please try again.");
    },
  });

  return (
    <label className="grid gap-2 text-sm font-medium">
      {label}
      <div className="grid gap-3 rounded-lg border border-dashed p-4">
        <input type="hidden" name={name} value={uploadedUrl} />
        <div className="flex min-h-24 items-center justify-center rounded-md bg-muted px-4 text-center">
          {isUploading ? (
            <span className="inline-flex items-center gap-2 text-sm text-muted-foreground">
              <Loader2 className="size-4 animate-spin" aria-hidden="true" />
              Uploading audio...
            </span>
          ) : uploadedUrl ? (
            <span className="inline-flex items-center gap-2 text-sm">
              <FileAudio className="size-4 text-primary" aria-hidden="true" />
              {fileName}
            </span>
          ) : (
            <span className="inline-flex items-center gap-2 text-sm text-muted-foreground">
              <FileAudio className="size-4" aria-hidden="true" />
              Choose an audio file to upload.
            </span>
          )}
        </div>
        <div className="flex items-center gap-3">
          <UploadCloud className="size-4 text-muted-foreground" aria-hidden="true" />
          <Input
            type="file"
            accept="audio/*"
            disabled={isUploading}
            onChange={(event) => {
              const file = event.target.files?.[0];

              setError(null);

              if (!file) {
                setFileName(uploadedUrl ? fileName : null);
                return;
              }

              setFileName(file.name);
              void startUpload([file]);
            }}
          />
        </div>
        {error ? <p className="text-xs text-destructive">{error}</p> : null}
      </div>
    </label>
  );
}
