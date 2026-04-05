"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useEffect, useState } from "react";

const experiences = [
  {
    title: "360° Experience",
    description:
      "Point your camera at the world and watch Andhra Pradesh's heritage come alive. Upload AR content, explore interactive overlays, and discover hidden stories behind every monument.",
    image: "/images/ar-experience.jpg",
    href: "/ar",
    features: [
      "Upload AR video content",
      "Interactive AR preview",
      "Mobile AR compatible",
      "WebXR powered",
    ],
    accent: "primary",
  },
  {
    title: "VR Experience",
    description:
      "Put on your headset and teleport to the heart of Andhra Pradesh. Walk through ancient temples, soar over Araku Valley, and experience the culture in full immersive 360.",
    image: "/images/vr-experience.jpg",
    href: "/vr",
    features: [
      "Immersive VR environments",
      "WebXR VR mode",
      "Fullscreen support",
      "Headset compatible",
    ],
    accent: "accent",
  },
];

function useInView(threshold = 0.2) {
  const ref = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.disconnect();
        }
      },
      { threshold }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, isInView };
}

export function ExperienceCards() {
  const { ref, isInView } = useInView();

  return (
    <section className="relative py-24 md:py-32" id="experiences">
      <div className="mx-auto max-w-7xl px-6">
        <div
          ref={ref}
          className={`mb-16 text-center transition-all duration-700 ${
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-primary">
            Choose Your Journey
          </p>
          <h2 className="mb-4 text-3xl font-bold text-foreground md:text-5xl text-balance">
            Two Ways to Explore
          </h2>
          <p className="mx-auto max-w-xl text-muted-foreground leading-relaxed">
            Whether you prefer augmented reality overlays on the real world or
            full virtual immersion, we have the perfect experience for you.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {experiences.map((exp, index) => (
            <ExperienceCard key={exp.title} experience={exp} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ExperienceCard({
  experience,
  index,
}: {
  experience: (typeof experiences)[number];
  index: number;
}) {
  const { ref, isInView } = useInView(0.15);
  const isAR = experience.accent === "primary";

  return (
    <div
      ref={ref}
      className={`group relative overflow-hidden rounded-2xl border border-border bg-card transition-all duration-700 hover:border-${isAR ? "primary" : "accent"}/30 ${
        isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
      }`}
      style={{ transitionDelay: `${index * 150}ms` }}
    >
      {/* Card image */}
      <div className="relative h-64 overflow-hidden md:h-72">
        <Image
          src={experience.image || "/placeholder.svg"}
          alt={experience.title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-card via-card/30 to-transparent" />
        <div
          className={`absolute top-4 left-4 rounded-full border px-3 py-1 text-xs font-medium backdrop-blur-sm ${
            isAR
              ? "border-primary/30 bg-primary/20 text-primary"
              : "border-accent/30 bg-accent/20 text-accent"
          }`}
        >
          {isAR ? "Augmented Reality" : "Virtual Reality"}
        </div>
      </div>

      {/* Card content */}
      <div className="p-6 md:p-8">
        <h3 className="mb-3 text-2xl font-bold text-foreground">
          {experience.title}
        </h3>
        <p className="mb-6 text-sm leading-relaxed text-muted-foreground">
          {experience.description}
        </p>

        {/* Features */}
        <ul className="mb-6 grid grid-cols-2 gap-2">
          {experience.features.map((feature) => (
            <li
              key={feature}
              className="flex items-center gap-2 text-xs text-muted-foreground"
            >
              <span
                className={`h-1 w-1 rounded-full ${
                  isAR ? "bg-primary" : "bg-accent"
                }`}
              />
              {feature}
            </li>
          ))}
        </ul>

        <Link
          href={experience.href}
          className={`inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all ${
            isAR
              ? "bg-primary text-primary-foreground hover:shadow-lg hover:shadow-primary/20"
              : "border border-accent/30 bg-accent/10 text-accent hover:bg-accent hover:text-accent-foreground"
          }`}
        >
          {isAR ? "Launch AR" : "Enter VR"}
          <svg
            className="h-4 w-4 transition-transform group-hover:translate-x-1"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M17 8l4 4m0 0l-4 4m4-4H3"
            />
          </svg>
        </Link>
      </div>
    </div>
  );
}
