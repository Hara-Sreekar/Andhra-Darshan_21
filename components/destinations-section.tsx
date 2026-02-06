"use client";

import Image from "next/image";
import { useRef, useEffect, useState } from "react";

const destinations = [
  {
    name: "Tirumala Tirupati",
    category: "Sacred Heritage",
    image: "/images/hero-temple.jpg",
    description: "One of the most visited pilgrimage sites in the world",
  },
  {
    name: "Araku Valley",
    category: "Natural Wonder",
    image: "/images/valley.jpg",
    description: "Lush green valleys and tribal heritage in the Eastern Ghats",
  },
  {
    name: "Undavalli Caves",
    category: "Ancient Monument",
    image: "/images/monument.jpg",
    description: "Magnificent rock-cut cave temples from the 4th century",
  },
  {
    name: "Rishikonda Beach",
    category: "Coastal Beauty",
    image: "/images/beach.jpg",
    description: "Golden sands and turquoise waters of Visakhapatnam",
  },
];

export function DestinationsSection() {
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
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="relative py-24 md:py-32" id="destinations">
      <div className="mx-auto max-w-7xl px-6" ref={ref}>
        <div
          className={`mb-16 text-center transition-all duration-700 ${
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-primary">
            Featured Destinations
          </p>
          <h2 className="mb-4 text-3xl font-bold text-foreground md:text-5xl text-balance">
            Explore Iconic Locations
          </h2>
          <p className="mx-auto max-w-xl text-muted-foreground leading-relaxed">
            From sacred temples to pristine beaches, experience the diverse
            beauty of Andhra Pradesh in stunning AR and VR.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {destinations.map((dest, index) => (
            <div
              key={dest.name}
              className={`group relative overflow-hidden rounded-xl border border-border bg-card transition-all duration-700 hover:border-primary/30 hover:-translate-y-1 ${
                isInView
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-12"
              }`}
              style={{ transitionDelay: `${index * 100 + 200}ms` }}
            >
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={dest.image || "/placeholder.svg"}
                  alt={dest.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
                <span className="absolute top-3 left-3 rounded-full bg-primary/20 border border-primary/30 px-2.5 py-0.5 text-[10px] font-medium text-primary backdrop-blur-sm">
                  {dest.category}
                </span>
              </div>
              <div className="p-4">
                <h3 className="mb-1 text-base font-semibold text-foreground">
                  {dest.name}
                </h3>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  {dest.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
