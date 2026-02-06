"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Maximize2, RotateCcw, Camera, Smartphone } from "lucide-react";

export function ARPreview({ videoUrl }: { videoUrl: string | null }) {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [webXRSupported, setWebXRSupported] = useState(false);

  useEffect(() => {
    if (typeof navigator !== "undefined" && "xr" in navigator) {
      (navigator as Navigator & { xr: { isSessionSupported: (mode: string) => Promise<boolean> } })
        .xr.isSessionSupported("immersive-ar")
        .then((supported) => setWebXRSupported(supported))
        .catch(() => setWebXRSupported(false));
    }
  }, []);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  return (
    <div className="flex flex-col gap-4">
      {/* AR Preview Container */}
      <div className="relative overflow-hidden rounded-xl border border-border bg-card aspect-video">
        {videoUrl ? (
          <video
            src={videoUrl}
            controls
            autoPlay
            loop
            muted
            playsInline
            className="h-full w-full object-contain"
          >
            <track kind="captions" />
          </video>
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-4 p-8">
            <Image
              src="/images/ar-experience.jpg"
              alt="AR Experience preview"
              fill
              className="object-cover opacity-20"
            />
            <div className="relative z-10 flex flex-col items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 border border-primary/20 animate-pulse-glow">
                <Camera className="h-7 w-7 text-primary" />
              </div>
              <div className="text-center">
                <p className="mb-1 text-sm font-semibold text-foreground">
                  AR Preview Container
                </p>
                <p className="text-xs text-muted-foreground max-w-xs">
                  Upload AR video content to preview it here, or launch the AR
                  camera to experience augmented reality overlays
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Overlay controls */}
        <div className="absolute bottom-3 right-3 flex gap-2">
          <button
            type="button"
            onClick={toggleFullscreen}
            className="flex h-8 w-8 items-center justify-center rounded-lg bg-background/80 border border-border backdrop-blur-sm text-foreground transition-colors hover:bg-primary/20 hover:text-primary"
            aria-label="Toggle fullscreen"
          >
            <Maximize2 className="h-4 w-4" />
          </button>
          <button
            type="button"
            className="flex h-8 w-8 items-center justify-center rounded-lg bg-background/80 border border-border backdrop-blur-sm text-foreground transition-colors hover:bg-primary/20 hover:text-primary"
            aria-label="Reset view"
          >
            <RotateCcw className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Status bar */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5">
          <span
            className={`h-2 w-2 rounded-full ${
              webXRSupported ? "bg-green-500" : "bg-primary"
            }`}
          />
          <span className="text-xs text-muted-foreground">
            {webXRSupported
              ? "WebXR AR Supported"
              : "WebXR AR (Requires compatible device)"}
          </span>
        </div>
        <div className="flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5">
          <Smartphone className="h-3 w-3 text-muted-foreground" />
          <span className="text-xs text-muted-foreground">
            Mobile AR Ready
          </span>
        </div>
      </div>
    </div>
  );
}
