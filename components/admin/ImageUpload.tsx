"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { Upload, X, LoaderCircle, ImageOff } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_SIZE = 5 * 1024 * 1024; // 5MB, per Vol 03 §29 / Vol 08 §8

type ImageUploadProps = {
  bucket: "products" | "gallery" | "hero" | "logos";
  value: string;
  onChange: (url: string) => void;
  label?: string;
};

export function ImageUpload({ bucket, value, onChange, label = "Image" }: ImageUploadProps) {
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  async function handleFile(file: File) {
    setError(null);

    if (!ALLOWED_TYPES.includes(file.type)) {
      setError("Only JPG, PNG or WEBP images are allowed.");
      return;
    }
    if (file.size > MAX_SIZE) {
      setError("Image must be 5MB or smaller.");
      return;
    }

    setIsUploading(true);
    try {
      const supabase = createClient();
      const ext = file.name.split(".").pop();
      const path = `${crypto.randomUUID()}.${ext}`;

      const { error: uploadError } = await supabase.storage.from(bucket).upload(path, file, {
        cacheControl: "3600",
        upsert: false,
      });

      if (uploadError) {
        setError(uploadError.message);
        return;
      }

      const { data } = supabase.storage.from(bucket).getPublicUrl(path);
      onChange(data.publicUrl);
    } finally {
      setIsUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  return (
    <div>
      {label && (
        <label className="mb-1.5 block text-sm font-medium text-text-primary">{label}</label>
      )}

      <div className="flex items-center gap-4">
        <div className="relative flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-input border border-border bg-background-secondary">
          {value ? (
            <Image src={value} alt="" fill sizes="96px" className="object-cover" />
          ) : (
            <ImageOff size={24} className="text-text-secondary" />
          )}
        </div>

        <div className="flex-1">
          <input
            ref={inputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            className="hidden"
            id={`upload-${bucket}-${label}`}
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) handleFile(file);
            }}
          />
          <label
            htmlFor={`upload-${bucket}-${label}`}
            className="inline-flex cursor-pointer items-center gap-2 rounded-button border border-border px-4 py-2.5 text-sm font-medium text-text-primary hover:bg-background-secondary"
          >
            {isUploading ? (
              <LoaderCircle size={16} className="animate-spin" />
            ) : (
              <Upload size={16} />
            )}
            {isUploading ? "Uploading..." : value ? "Replace Image" : "Upload Image"}
          </label>
          {value && (
            <button
              type="button"
              onClick={() => onChange("")}
              className="ml-3 inline-flex items-center gap-1 text-sm text-text-secondary hover:text-danger"
            >
              <X size={14} />
              Remove
            </button>
          )}
          <p className="mt-1.5 text-xs text-text-secondary">JPG, PNG or WEBP. Max 5MB.</p>
          {error && <p className="mt-1 text-xs text-danger">{error}</p>}
        </div>
      </div>
    </div>
  );
}
