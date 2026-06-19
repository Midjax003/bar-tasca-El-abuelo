import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "./ui/button";

const navLinks = [
  { id: "about", label: "Historia" },
  { id: "carta", label: "Carta" },
  { id: "gallery", label: "Galería" },
  { id: "contacto", label: "Contacto" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    setIsMobileMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-background/96 backdrop-blur-md border-b border-border/60 shadow-sm py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="container mx-auto px-4 flex items-center justify-between max-w-6xl">
        <button
          onClick={() => scrollTo("hero")}
          className={`text-2xl font-serif font-bold transition-colors duration-300 ${
            isScrolled ? "text-foreground" : "text-white"
          }`}
        >
          Casa El Abuelo
        </button>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map(({ id, label }) => (
            <button
              key={id}
              onClick={() => scrollTo(id)}
              className={`text-sm font-medium transition-colors duration-200 hover:text-primary ${
                isScrolled ? "text-foreground/70" : "text-white/80"
              }`}
            >
              {label}
            </button>
          ))}
          <Button
            onClick={() => scrollTo("reservas")}
            size="sm"
            className="font-medium px-5"
          >
            Reservar mesa
          </Button>
        </div>

        {/* Mobile toggle */}
        <button
          className={`md:hidden transition-colors duration-200 ${
            isScrolled ? "text-foreground" : "text-white"
          }`}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Menú"
        >
          {isMobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          isMobileMenuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        } bg-background border-b border-border`}
      >
        <div className="px-4 py-4 flex flex-col gap-1">
          {navLinks.map(({ id, label }) => (
            <button
              key={id}
              onClick={() => scrollTo(id)}
              className="text-left text-base text-foreground/70 hover:text-primary transition-colors py-2.5 border-b border-border/50 last:border-0"
            >
              {label}
            </button>
          ))}
          <Button onClick={() => scrollTo("reservas")} className="mt-3 w-full">
            Reservar mesa
          </Button>
        </div>
      </div>
    </nav>
  );
}
