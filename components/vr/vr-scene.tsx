"use client";

import React from "react"

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import {
  Maximize2,
  Minimize2,
  RotateCcw,
  Move,
  Eye,
} from "lucide-react";

interface VRSceneProps {
  environment: {
    id: string;
    name: string;
    image: string;
    description: string;
  };
}

export function VRScene({ environment }: VRSceneProps) {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [startPos, setStartPos] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setStartPos({ x: e.clientX, y: e.clientY });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    const deltaX = (e.clientX - startPos.x) * 0.3;
    const deltaY = (e.clientY - startPos.y) * 0.3;
    setRotation((prev) => ({
      x: Math.max(-30, Math.min(30, prev.x - deltaY)),
      y: prev.y + deltaX,
    }));
    setStartPos({ x: e.clientX, y: e.clientY });
  };

  const handleMouseUp = () => setIsDragging(false);

  const handleTouchStart = (e: React.TouchEvent) => {
    setIsDragging(true);
    setStartPos({ x: e.touches[0].clientX, y: e.touches[0].clientY });
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging) return;
    const deltaX = (e.touches[0].clientX - startPos.x) * 0.3;
    const deltaY = (e.touches[0].clientY - startPos.y) * 0.3;
    setRotation((prev) => ({
      x: Math.max(-30, Math.min(30, prev.x - deltaY)),
      y: prev.y + deltaX,
    }));
    setStartPos({ x: e.touches[0].clientX, y: e.touches[0].clientY });
  };

  const toggleFullscreen = () => {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  useEffect(() => {
    const onFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener("fullscreenchange", onFullscreenChange);
    return () =>
      document.removeEventListener("fullscreenchange", onFullscreenChange);
  }, []);

  const resetView = () => setRotation({ x: 0, y: 0 });

  return (
    <div
      ref={containerRef}
      className="relative overflow-hidden rounded-xl border border-border bg-card"
    >
      {/* VR viewport */}
      <div
        className="relative aspect-video cursor-grab active:cursor-grabbing select-none overflow-hidden"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleMouseUp}
        role="application"
        aria-label="360 degree VR panoramic viewer"
      >
        {environment.id === "tirumala" ? (
          <iframe
            src="/unity/WebBuild_Tirupati/index.html"
            className="absolute inset-0 h-full w-full border-0"
            allowFullScreen
            loading="lazy"
            title="Tirumala VR Experience"
          />
        ) : (
          <div
            className="absolute inset-[-20%] transition-transform duration-100 ease-out"
            style={{
              transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg) scale(1.3)`,
            }}
          >
            <Image
              src={environment.image || "/placeholder.svg"}
              alt={`360 view of ${environment.name}`}
              fill
              className="object-cover"
            />
          </div>
        )}

        {/* VR overlay UI - Only show for non-Unity environments */}
        {environment.id !== "tirumala" && (
          <div className="absolute inset-0 pointer-events-none">
            {/* Crosshair */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
              <div className="h-6 w-6 rounded-full border border-foreground/20" />
              <div className="absolute top-1/2 left-1/2 h-1 w-1 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary" />
            </div>

            {/* Corner brackets */}
            <div className="absolute top-4 left-4 h-8 w-8 border-t-2 border-l-2 border-primary/40 rounded-tl" />
            <div className="absolute top-4 right-4 h-8 w-8 border-t-2 border-r-2 border-primary/40 rounded-tr" />
            <div className="absolute bottom-4 left-4 h-8 w-8 border-b-2 border-l-2 border-primary/40 rounded-bl" />
            <div className="absolute bottom-4 right-4 h-8 w-8 border-b-2 border-r-2 border-primary/40 rounded-br" />

            {/* Location label */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 rounded-full bg-background/80 border border-border px-4 py-2 backdrop-blur-sm">
              <Eye className="h-3 w-3 text-primary" />
              <span className="text-xs font-medium text-foreground">
                {environment.name}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Controls bar */}
      <div className="flex items-center justify-between border-t border-border bg-card/80 backdrop-blur-sm px-4 py-3">
        <div className="flex items-center gap-2">
          <Move className="h-3.5 w-3.5 text-muted-foreground" />
          <span className="text-xs text-muted-foreground">
            Drag to look around
          </span>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={resetView}
            className="flex h-8 items-center gap-1.5 rounded-lg border border-border bg-secondary/50 px-3 text-xs font-medium text-foreground transition-colors hover:border-primary/30 hover:text-primary"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>
          <button
            type="button"
            onClick={toggleFullscreen}
            className="flex h-8 items-center gap-1.5 rounded-lg border border-border bg-secondary/50 px-3 text-xs font-medium text-foreground transition-colors hover:border-accent/30 hover:text-accent"
          >
            {isFullscreen ? (
              <Minimize2 className="h-3.5 w-3.5" />
            ) : (
              <Maximize2 className="h-3.5 w-3.5" />
            )}
            {isFullscreen ? "Exit" : "Fullscreen"}
          </button>
        </div>
      </div>
    </div>
  );
}
