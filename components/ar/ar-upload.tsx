"use client";

import React from "react"

import { useState, useCallback, useRef } from "react";
import { Upload, X, Play, Film } from "lucide-react";

interface UploadedVideo {
  id: string;
  name: string;
  size: string;
  url: string;
  thumbnail: string;
}

export function ARUpload({
  onVideoSelect,
}: {
  onVideoSelect: (url: string) => void;
}) {
  const [videos, setVideos] = useState<UploadedVideo[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const formatSize = (bytes: number) => {
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  const handleFiles = useCallback(
    (files: FileList | null) => {
      if (!files) return;
      const newVideos: UploadedVideo[] = [];

      Array.from(files).forEach((file) => {
        if (file.type.startsWith("video/")) {
          const url = URL.createObjectURL(file);
          newVideos.push({
            id: crypto.randomUUID(),
            name: file.name,
            size: formatSize(file.size),
            url,
            thumbnail: "/images/ar-experience.jpg",
          });
        }
      });

      if (newVideos.length > 0) {
        setVideos((prev) => [...prev, ...newVideos]);
        onVideoSelect(newVideos[0].url);
      }
    },
    [onVideoSelect]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
      handleFiles(e.dataTransfer.files);
    },
    [handleFiles]
  );

  const removeVideo = (id: string) => {
    setVideos((prev) => {
      const video = prev.find((v) => v.id === id);
      if (video) URL.revokeObjectURL(video.url);
      return prev.filter((v) => v.id !== id);
    });
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Upload zone */}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        onClick={() => inputRef.current?.click()}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") inputRef.current?.click();
        }}
        role="button"
        tabIndex={0}
        className={`relative flex cursor-pointer flex-col items-center justify-center gap-4 rounded-xl border-2 border-dashed p-10 transition-all duration-300 ${
          isDragging
            ? "border-primary bg-primary/5 scale-[1.01]"
            : "border-border bg-secondary/30 hover:border-primary/40 hover:bg-secondary/50"
        }`}
      >
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 border border-primary/20">
          <Upload className="h-6 w-6 text-primary" />
        </div>
        <div className="text-center">
          <p className="mb-1 text-sm font-semibold text-foreground">
            Upload AR Video Content
          </p>
          <p className="text-xs text-muted-foreground">
            Drag and drop video files here, or click to browse
          </p>
          <p className="mt-1 text-[10px] text-muted-foreground">
            Supports MP4, WebM, MOV up to 100MB
          </p>
        </div>
        <input
          ref={inputRef}
          type="file"
          accept="video/*"
          multiple
          onChange={(e) => handleFiles(e.target.files)}
          className="sr-only"
        />
      </div>

      {/* Uploaded videos gallery */}
      {videos.length > 0 && (
        <div>
          <h3 className="mb-3 text-xs font-semibold uppercase tracking-[0.15em] text-foreground">
            Uploaded Videos ({videos.length})
          </h3>
          <div className="grid gap-3 sm:grid-cols-2">
            {videos.map((video) => (
              <div
                key={video.id}
                className="group relative flex items-center gap-3 rounded-lg border border-border bg-card p-3 transition-all hover:border-primary/30"
              >
                <div className="relative flex h-16 w-20 shrink-0 items-center justify-center overflow-hidden rounded-md bg-secondary">
                  <Film className="h-6 w-6 text-muted-foreground" />
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onVideoSelect(video.url);
                    }}
                    className="absolute inset-0 flex items-center justify-center bg-background/60 opacity-0 transition-opacity group-hover:opacity-100"
                  >
                    <Play className="h-5 w-5 text-primary" />
                  </button>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="truncate text-sm font-medium text-foreground">
                    {video.name}
                  </p>
                  <p className="text-xs text-muted-foreground">{video.size}</p>
                </div>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    removeVideo(video.id);
                  }}
                  className="shrink-0 rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
                  aria-label={`Remove ${video.name}`}
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
