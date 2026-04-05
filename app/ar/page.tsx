"use client";

import { useState } from "react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { ARUpload } from "@/components/ar/ar-upload";
import { ARPreview } from "@/components/ar/ar-preview";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Scan, Layers, Smartphone, Globe } from "lucide-react";

const features = [
  {
    icon: Scan,
    title: "Scan & Discover",
    description:
      "Point your device at monuments and landmarks to unlock interactive AR overlays with historical information and 3D reconstructions.",
  },
  {
    icon: Layers,
    title: "Multi-Layer AR",
    description:
      "Experience multiple layers of augmented content, from architectural details to cultural stories, all rendered in real-time.",
  },
  {
    icon: Smartphone,
    title: "Mobile Native",
    description:
      "Optimized for mobile AR using WebXR. Works seamlessly on modern smartphones and tablets with no app download required.",
  },
  {
    icon: Globe,
    title: "WebXR Powered",
    description:
      "Built on the WebXR Device API for cross-browser AR compatibility. Experience augmented reality directly in your web browser.",
  },
];

export default function ARPage() {
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null);

  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      {/* Hero banner */}
      <section className="relative pt-24 pb-12 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/ar-experience.jpg"
            alt="AR Experience"
            fill
            className="object-cover opacity-15"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/80 to-background" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-6 pt-12">
          <Link
            href="/"
            className="mb-6 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>

          <div className="mb-2">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-medium uppercase tracking-[0.15em] text-primary">
              <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
              Augmented Reality
            </span>
          </div>

          <h1 className="mb-4 text-4xl font-bold text-foreground md:text-6xl font-serif text-balance">
            360° Experience
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
            Upload your AR video content and experience Andhra Pradesh heritage
            through augmented reality overlays. Point your camera at the world
            and watch history come alive.
          </p>
        </div>
      </section>

      {/* Main content */}
      <section className="py-12">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-8 lg:grid-cols-2">
            {/* Left: Upload */}
            <div>
              <h2 className="mb-1 text-xl font-semibold text-foreground">
                Upload AR Content
              </h2>
              <p className="mb-6 text-sm text-muted-foreground">
                Upload your AR video files to preview and manage them
              </p>
              <ARUpload onVideoSelect={setSelectedVideo} />
            </div>

            {/* Right: Preview */}
            <div>
              <h2 className="mb-1 text-xl font-semibold text-foreground">
                AR Preview
              </h2>
              <p className="mb-6 text-sm text-muted-foreground">
                Interactive preview of your AR content
              </p>
              <ARPreview videoUrl={selectedVideo} />
            </div>
          </div>
        </div>
      </section>

      {/* Features grid */}
      <section className="py-16 border-t border-border">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-12 text-center">
            <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-primary">
              AR Capabilities
            </p>
            <h2 className="mb-4 text-3xl font-bold text-foreground md:text-4xl text-balance">
              Augmented Reality Features
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="group rounded-xl border border-border bg-card p-6 transition-all hover:border-primary/30 hover:-translate-y-1"
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10 border border-primary/20 transition-all group-hover:bg-primary/20">
                  <feature.icon className="h-5 w-5 text-primary" />
                </div>
                <h3 className="mb-2 text-sm font-semibold text-foreground">
                  {feature.title}
                </h3>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
