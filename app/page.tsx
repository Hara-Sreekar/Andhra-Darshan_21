import { HeroSection } from "@/components/hero-section";
import { ExperienceCards } from "@/components/experience-cards";
import { DestinationsSection } from "@/components/destinations-section";
import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";

export default function Page() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <ExperienceCards />
      <DestinationsSection />
      <Footer />
    </main>
  );
}
