import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-border bg-card/50">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-4">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 border border-primary/20">
                <span className="text-lg font-bold text-primary font-serif">
                  AP
                </span>
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-semibold text-foreground">
                  AP Tourism
                </span>
                <span className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                  Virtual Portal
                </span>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Experience the timeless beauty and rich culture of Andhra Pradesh
              through immersive AR and VR technology.
            </p>
          </div>

          {/* Experiences */}
          <div>
            <h4 className="mb-4 text-xs font-semibold uppercase tracking-[0.15em] text-foreground">
              Experiences
            </h4>
            <ul className="flex flex-col gap-3">
              <li>
                <Link
                  href="/ar"
                  className="text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                  AR Experience
                </Link>
              </li>
              <li>
                <Link
                  href="/vr"
                  className="text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                  VR Experience
                </Link>
              </li>
              <li>
                <Link
                  href="#destinations"
                  className="text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                  Destinations
                </Link>
              </li>
            </ul>
          </div>

          {/* Destinations */}
          <div>
            <h4 className="mb-4 text-xs font-semibold uppercase tracking-[0.15em] text-foreground">
              Destinations
            </h4>
            <ul className="flex flex-col gap-3">
              <li>
                <span className="text-sm text-muted-foreground">
                  Tirumala Tirupati
                </span>
              </li>
              <li>
                <span className="text-sm text-muted-foreground">
                  Araku Valley
                </span>
              </li>
              <li>
                <span className="text-sm text-muted-foreground">
                  Undavalli Caves
                </span>
              </li>
              <li>
                <span className="text-sm text-muted-foreground">
                  Rishikonda Beach
                </span>
              </li>
            </ul>
          </div>

          {/* Technology */}
          <div>
            <h4 className="mb-4 text-xs font-semibold uppercase tracking-[0.15em] text-foreground">
              Technology
            </h4>
            <ul className="flex flex-col gap-3">
              <li>
                <span className="text-sm text-muted-foreground">WebXR API</span>
              </li>
              <li>
                <span className="text-sm text-muted-foreground">
                  Augmented Reality
                </span>
              </li>
              <li>
                <span className="text-sm text-muted-foreground">
                  Virtual Reality
                </span>
              </li>
              <li>
                <span className="text-sm text-muted-foreground">
                  360 Immersive
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 md:flex-row">
          <p className="text-xs text-muted-foreground">
            Andhra Pradesh Virtual Tourism Portal. A digital initiative for immersive cultural exploration.
          </p>
          <p className="text-xs text-muted-foreground">
            Powered by WebXR &middot; Built with Next.js
          </p>
        </div>
      </div>
    </footer>
  );
}
