"use client";

import { useState } from "react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { VRScene } from "@/components/vr/vr-scene";
import { VRLauncher } from "@/components/vr/vr-launcher";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Headset, MonitorPlay, Compass, Shield } from "lucide-react";

const environments = [
  {
    id: "tirumala",
    name: "Tirumala Tirupati Temple",
    image: "/images/hero-temple.jpg",
    description: "Walk through the sacred halls of one of the world's most visited pilgrimage sites",
    category: "Sacred Heritage",
  },
  {
    id: "araku",
    name: "Araku Valley",
    image: "/images/valley.jpg",
    description: "Soar above the lush Eastern Ghats and explore tribal heritage",
    category: "Natural Wonder",
  },
  {
    id: "undavalli",
    name: "Undavalli Caves",
    image: "/images/monument.jpg",
    description: "Explore 4th century rock-cut cave temples in immersive 3D",
    category: "Ancient Monument",
  },
  {
    id: "rishikonda",
    name: "Rishikonda Beach",
    image: "/images/beach.jpg",
    description: "Stand on the golden sands and watch the turquoise waves",
    category: "Coastal Beauty",
  },
];

const features = [
  {
    icon: Headset,
    title: "Headset Ready",
    description:
      "Full compatibility with Meta Quest, Valve Index, HTC Vive, and other WebXR-supported headsets.",
  },
  {
    icon: MonitorPlay,
    title: "Desktop 3D Mode",
    description:
      "No headset? No problem. Explore all environments in interactive 3D directly in your browser.",
  },
  {
    icon: Compass,
    title: "360 Navigation",
    description:
      "Freely navigate immersive 360-degree environments with smooth transitions and intuitive controls.",
  },
  {
    icon: Shield,
    title: "Comfort Mode",
    description:
      "Built-in comfort settings including vignetting and teleport movement to prevent VR motion sickness.",
  },
];

export default function VRPage() {
  const [selectedEnv, setSelectedEnv] = useState(environments[0]);

  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      {/* Hero banner */}
      <section className="relative pt-24 pb-12 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/vr-experience.jpg"
            alt="VR Experience"
            fill
            className="object-cover opacity-15"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/80 to-background" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-6 pt-12">
          <Link
            href="/"
            className="mb-6 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-accent"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>

          <div className="mb-2">
            <span className="inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/10 px-3 py-1 text-xs font-medium uppercase tracking-[0.15em] text-accent">
              <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
              Virtual Reality
            </span>
          </div>

          <h1 className="mb-4 text-4xl font-bold text-foreground md:text-6xl font-serif text-balance">
            VR Experience
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
            Immerse yourself in the heart of Andhra Pradesh. Put on your headset
            and teleport to ancient temples, lush valleys, and stunning
            coastlines in full 360-degree virtual reality.
          </p>
        </div>
      </section>

      {/* Environment selector */}
      <section className="py-6">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.15em] text-foreground">
            Select Environment
          </h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {environments.map((env) => (
              <button
                key={env.id}
                type="button"
                onClick={() => setSelectedEnv(env)}
                className={`group relative overflow-hidden rounded-xl border p-3 text-left transition-all ${
                  selectedEnv.id === env.id
                    ? "border-accent/40 bg-accent/5 ring-1 ring-accent/20"
                    : "border-border bg-card hover:border-accent/20"
                }`}
              >
                <div className="relative mb-3 h-24 overflow-hidden rounded-lg">
                  <Image
                    src={env.image || "/placeholder.svg"}
                    alt={env.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {selectedEnv.id === env.id && (
                    <div className="absolute inset-0 border-2 border-accent/40 rounded-lg" />
                  )}
                </div>
                <p className="text-sm font-semibold text-foreground">{env.name}</p>
                <p className="text-[10px] text-muted-foreground">{env.category}</p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* VR viewer + launcher */}
      <section className="py-8">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-8 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <h2 className="mb-1 text-xl font-semibold text-foreground">
                {selectedEnv.name}
              </h2>
              <p className="mb-4 text-sm text-muted-foreground">
                {selectedEnv.description}
              </p>
              <VRScene environment={selectedEnv} />
            </div>
            <div>
              <h2 className="mb-1 text-xl font-semibold text-foreground">
                VR Controls
              </h2>
              <p className="mb-4 text-sm text-muted-foreground">
                Connect your headset or explore in desktop mode
              </p>
              <VRLauncher />
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 border-t border-border">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-12 text-center">
            <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-accent">
              VR Capabilities
            </p>
            <h2 className="mb-4 text-3xl font-bold text-foreground md:text-4xl text-balance">
              Virtual Reality Features
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="group rounded-xl border border-border bg-card p-6 transition-all hover:border-accent/30 hover:-translate-y-1"
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-accent/10 border border-accent/20 transition-all group-hover:bg-accent/20">
                  <feature.icon className="h-5 w-5 text-accent" />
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
