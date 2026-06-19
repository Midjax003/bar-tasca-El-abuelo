import { useState, useEffect } from "react";
import { Link } from "wouter";
import { Menu, X } from "lucide-react";
import { Button } from "./ui/button";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 border-b border-transparent ${
        isScrolled
          ? "bg-background/95 backdrop-blur-sm border-border shadow-sm py-4"
          : "bg-transparent py-6"
      }`}
    >
      <div className="container mx-auto px-4 flex items-center justify-between">
        <a 
          href="#"
          onClick={(e) => { e.preventDefault(); scrollToSection("hero"); }}
          className="text-2xl font-serif font-bold text-foreground"
        >
          Casa El Abuelo
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8">
          <button onClick={() => scrollToSection("about")} className="text-foreground/80 hover:text-primary transition-colors font-medium">Historia</button>
          <button onClick={() => scrollToSection("carta")} className="text-foreground/80 hover:text-primary transition-colors font-medium">Carta</button>
          <button onClick={() => scrollToSection("gallery")} className="text-foreground/80 hover:text-primary transition-colors font-medium">Galería</button>
          <Button onClick={() => scrollToSection("reservas")} className="font-serif">Reservas</Button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-foreground"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-background border-b border-border shadow-lg py-4 px-4 flex flex-col space-y-4 md:hidden">
          <button onClick={() => scrollToSection("about")} className="text-left text-lg text-foreground/80 hover:text-primary transition-colors font-medium py-2">Historia</button>
          <button onClick={() => scrollToSection("carta")} className="text-left text-lg text-foreground/80 hover:text-primary transition-colors font-medium py-2">Carta</button>
          <button onClick={() => scrollToSection("gallery")} className="text-left text-lg text-foreground/80 hover:text-primary transition-colors font-medium py-2">Galería</button>
          <Button onClick={() => scrollToSection("reservas")} className="w-full text-lg font-serif">Reservas</Button>
        </div>
      )}
    </nav>
  );
}
