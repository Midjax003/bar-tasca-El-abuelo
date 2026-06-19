import { motion } from "framer-motion";
import { Button } from "./ui/button";

export function Hero() {
  const scrollToReservations = () => {
    const el = document.getElementById("reservas");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section 
      id="hero" 
      className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden"
    >
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/hero.png')" }}
      />
      <div className="absolute inset-0 z-10 bg-black/50" />
      
      <div className="container relative z-20 mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-3xl mx-auto space-y-6"
        >
          <h2 className="text-primary text-xl md:text-2xl font-medium tracking-widest uppercase">
            Desde 1968
          </h2>
          <h1 className="text-5xl md:text-7xl lg:text-8xl text-white font-bold tracking-tight">
            Las mejores tapas<br/>del barrio
          </h1>
          <p className="text-xl md:text-2xl text-white/90 font-light max-w-xl mx-auto pb-8">
            Cocina honesta, cerveza fría y el calor de una tasca de toda la vida.
          </p>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            <Button 
              size="lg" 
              className="text-lg px-8 py-6 rounded-none font-serif hover:bg-white hover:text-black transition-all duration-300"
              onClick={scrollToReservations}
            >
              Reserva tu mesa
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
