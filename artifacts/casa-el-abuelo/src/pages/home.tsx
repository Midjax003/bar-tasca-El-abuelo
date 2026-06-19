import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { About } from "@/components/about";
import { Info } from "@/components/info";
import { Carta } from "@/components/carta";
import { Gallery } from "@/components/gallery";
import { Reservations } from "@/components/reservations";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Info />
        <Carta />
        <Gallery />
        <Reservations />
      </main>
      <Footer />
    </div>
  );
}
