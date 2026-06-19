import { motion } from "framer-motion";
import { Phone } from "lucide-react";

export function Reservations() {
  return (
    <section id="reservas" className="py-24 md:py-32 bg-[#F9F6F0]">
      <div className="container mx-auto px-4 max-w-2xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="space-y-8"
        >
          <div className="space-y-4">
            <p className="text-primary font-bold tracking-widest uppercase text-xs">Reservas</p>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground">
              ¿Quieres asegurar tu mesa?
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Llámanos y te buscamos el hueco. Sin complicaciones.
            </p>
          </div>

          <motion.a
            href="tel:+34630225242"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="inline-flex items-center gap-4 bg-primary text-white px-10 py-5 rounded-2xl text-2xl font-bold font-serif shadow-lg hover:bg-primary/90 transition-colors duration-200"
          >
            <Phone size={26} strokeWidth={2.5} />
            630 22 52 42
          </motion.a>

          <p className="text-muted-foreground/60 text-sm">
            Mar – Vie · 12:00 – 22:00 &nbsp;·&nbsp; Sáb 12:00 – 22:00 &nbsp;·&nbsp; Dom 12:00 – 17:00
          </p>
        </motion.div>
      </div>
    </section>
  );
}
