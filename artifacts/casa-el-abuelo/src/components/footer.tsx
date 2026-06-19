import { Facebook, Phone, MapPin, Clock } from "lucide-react";

export function Footer() {
  return (
    <footer id="contacto" className="bg-[#1A1512] text-[#F9F6F0] pt-20 pb-10">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 md:gap-8">

          <div className="space-y-5 lg:col-span-1">
            <h3 className="text-3xl font-serif font-bold text-primary">Casa El Abuelo</h3>
            <p className="text-[#F9F6F0]/60 leading-relaxed text-sm max-w-xs">
              Bar-Tasca especializado en tapas. Cocina honesta, cerveza fría y el calor de una tasca de toda la vida.
            </p>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[#F9F6F0]/60 hover:text-primary transition-colors text-sm"
            >
              <Facebook size={16} />
              Síguenos en Facebook
            </a>
          </div>

          <div className="space-y-5">
            <h4 className="text-xs font-bold uppercase tracking-widest text-primary">Dónde estamos</h4>
            <div className="space-y-3 text-[#F9F6F0]/70 text-sm">
              <div className="flex items-start gap-3">
                <MapPin size={15} className="mt-0.5 shrink-0 text-primary/70" />
                <div>
                  <p>Cam. la Hornera, 161</p>
                  <p>38108 La Laguna</p>
                  <p>Santa Cruz de Tenerife</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={15} className="shrink-0 text-primary/70" />
                <a href="tel:+34630225242" className="hover:text-white transition-colors font-medium text-white">
                  630 22 52 42
                </a>
              </div>
            </div>
          </div>

          <div className="space-y-5">
            <h4 className="text-xs font-bold uppercase tracking-widest text-primary">Horario</h4>
            <div className="space-y-2 text-[#F9F6F0]/70 text-sm">
              <div className="flex justify-between gap-4">
                <span className="text-[#F9F6F0]/50">Mar – Vie</span>
                <span>12:00 – 22:00</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-[#F9F6F0]/50">Sábado</span>
                <span>12:00 – 22:00</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-[#F9F6F0]/50">Domingo</span>
                <span>12:00 – 17:00</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-[#F9F6F0]/50">Lunes</span>
                <span className="text-primary/80">Cerrado</span>
              </div>
              <p className="text-[#F9F6F0]/40 text-xs pt-2">20 – 30 € por persona</p>
            </div>
          </div>

          <div className="space-y-5">
            <h4 className="text-xs font-bold uppercase tracking-widest text-primary">Reservas</h4>
            <p className="text-[#F9F6F0]/60 text-sm leading-relaxed">
              Reserva tu mesa por teléfono o a través del formulario de esta página.
            </p>
            <button
              onClick={() => {
                document.getElementById("reservas")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="inline-flex items-center gap-2 border border-primary/50 text-primary hover:bg-primary hover:text-white transition-all duration-300 px-5 py-2.5 text-sm font-medium rounded-lg"
            >
              Reservar mesa
            </button>
          </div>

        </div>

        <div className="mt-16 pt-6 border-t border-[#F9F6F0]/10 flex flex-col md:flex-row items-center justify-between gap-3 text-[#F9F6F0]/30 text-xs">
          <p>&copy; {new Date().getFullYear()} Bar-Tasca Casa El Abuelo. Todos los derechos reservados.</p>
          <p>La Laguna, Santa Cruz de Tenerife</p>
        </div>
      </div>
    </footer>
  );
}
