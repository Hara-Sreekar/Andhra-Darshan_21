"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-background/90 backdrop-blur-xl border-b border-border"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 border border-primary/20 transition-all duration-300 group-hover:bg-primary/20 group-hover:border-primary/40">
            <span className="text-lg font-bold text-primary font-serif">AP</span>
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-semibold tracking-wide text-foreground">
              Andhra Pradesh
            </span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
              Virtual Tourism
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 md:flex">
          <Link
            href="/"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
          >
            Home
          </Link>
          <Link
            href="/ar"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
          >
            360° Experience
          </Link>
          <Link
            href="/vr"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
          >
            VR Experience
          </Link>
          <Link
            href="#destinations"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
          >
            Destinations
          </Link>
        </div>

        <div className="hidden md:flex items-center gap-4">
          <Link
            href="/ar"
            className="rounded-full border border-primary/30 bg-primary/10 px-5 py-2 text-sm font-medium text-primary transition-all hover:bg-primary hover:text-primary-foreground"
          >
            Explore Now
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="flex md:hidden items-center justify-center h-10 w-10 rounded-lg border border-border text-foreground"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-background/95 backdrop-blur-xl border-b border-border animate-slide-up">
          <div className="flex flex-col gap-4 px-6 py-6">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className="text-sm font-medium text-foreground transition-colors hover:text-primary"
            >
              Home
            </Link>
            <Link
              href="/ar"
              onClick={() => setMobileOpen(false)}
              className="text-sm font-medium text-foreground transition-colors hover:text-primary"
            >
              AR Experience
            </Link>
            <Link
              href="/vr"
              onClick={() => setMobileOpen(false)}
              className="text-sm font-medium text-foreground transition-colors hover:text-primary"
            >
              VR Experience
            </Link>
            <Link
              href="#destinations"
              onClick={() => setMobileOpen(false)}
              className="text-sm font-medium text-foreground transition-colors hover:text-primary"
            >
              Destinations
            </Link>
            <Link
              href="/ar"
              onClick={() => setMobileOpen(false)}
              className="mt-2 rounded-full border border-primary/30 bg-primary/10 px-5 py-2.5 text-center text-sm font-medium text-primary transition-all hover:bg-primary hover:text-primary-foreground"
            >
              Explore Now
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
