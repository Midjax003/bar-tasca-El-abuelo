export function Footer() {
  return (
    <footer id="contacto" className="bg-[#1A1512] text-[#F9F6F0] py-20">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 text-center md:text-left">
          
          <div className="space-y-6 flex flex-col items-center md:items-start">
            <h3 className="text-3xl font-serif font-bold text-primary">Casa El Abuelo</h3>
            <p className="text-[#F9F6F0]/70 max-w-xs">
              La taberna de siempre. Comida honesta, buen vino y mejor compañía desde 1968.
            </p>
          </div>

          <div className="space-y-6 flex flex-col items-center md:items-start">
            <h4 className="text-xl font-serif font-bold uppercase tracking-wider text-primary">Contacto</h4>
            <div className="space-y-3 text-[#F9F6F0]/80">
              <p>Calle Mayor 45, Barrio Viejo</p>
              <p>28013 Madrid</p>
              <p className="pt-2 font-medium text-white">+34 912 345 678</p>
              <p>hola@casaelabuelo.com</p>
            </div>
          </div>

          <div className="space-y-6 flex flex-col items-center md:items-start">
            <h4 className="text-xl font-serif font-bold uppercase tracking-wider text-primary">Horario</h4>
            <div className="space-y-3 text-[#F9F6F0]/80">
              <p><span className="w-24 inline-block">Mar - Jue:</span> 12:00 - 16:00 / 19:30 - 23:30</p>
              <p><span className="w-24 inline-block">Vie - Sáb:</span> 12:00 - 00:30</p>
              <p><span className="w-24 inline-block">Domingo:</span> 12:00 - 17:00</p>
              <p className="text-primary font-medium pt-2">Lunes cerrado por descanso</p>
            </div>
          </div>

        </div>

        <div className="mt-20 pt-8 border-t border-[#F9F6F0]/10 text-center text-[#F9F6F0]/50 text-sm">
          <p>&copy; {new Date().getFullYear()} Casa El Abuelo. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
