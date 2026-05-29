"use client";

import { ImageIcon, Loader2, UploadCloud } from "lucide-react";
import { useState } from "react";

import { Input } from "@/components/ui/input";
import { generateReactHelpers } from "@uploadthing/react";
import type { UploadRouter } from "@/lib/uploadthing";

const { useUploadThing } = generateReactHelpers<UploadRouter>();

type ImagePickerProps = {
  endpoint:
    | "profileImageUploader"
    | "headerImageUploader"
    | "forumPostHeaderUploader"
    | "bandImageUploader"
    | "musicCoverUploader"
    | "videoThumbnailUploader";
  name?: string;
  label?: string;
  defaultValue?: string | null;
};

export function ImagePicker({ endpoint, name = "image", label = "Image", defaultValue }: ImagePickerProps) {
  const [preview, setPreview] = useState<string | null>(defaultValue ?? null);
  const [uploadedUrl, setUploadedUrl] = useState(defaultValue ?? "");
  const [error, setError] = useState<string | null>(null);

  const { startUpload, isUploading } = useUploadThing(endpoint, {
    onClientUploadComplete: (files) => {
      const url = files[0]?.ufsUrl ?? files[0]?.serverData?.url;

      if (url) {
        setUploadedUrl(url);
        setPreview(url);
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
        <div className="flex aspect-video items-center justify-center overflow-hidden rounded-md bg-muted">
          {preview ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={preview} alt="" className="h-full w-full object-cover" />
          ) : isUploading ? (
            <Loader2 className="size-8 animate-spin text-muted-foreground" aria-hidden="true" />
          ) : (
            <ImageIcon className="size-8 text-muted-foreground" aria-hidden="true" />
          )}
        </div>
        <div className="flex items-center gap-3">
          <UploadCloud className="size-4 text-muted-foreground" aria-hidden="true" />
          <Input
            type="file"
            accept="image/*"
            disabled={isUploading}
            onChange={(event) => {
              const file = event.target.files?.[0];

              setError(null);

              if (!file) {
                setPreview(uploadedUrl || null);
                return;
              }

              setPreview(URL.createObjectURL(file));
              void startUpload([file]);
            }}
          />
        </div>
        {isUploading ? <p className="text-xs text-muted-foreground">Uploading...</p> : null}
        {error ? <p className="text-xs text-destructive">{error}</p> : null}
      </div>
    </label>
  );
}
