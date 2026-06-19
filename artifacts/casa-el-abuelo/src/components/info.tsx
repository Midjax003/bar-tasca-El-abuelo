import { motion } from "framer-motion";
import {
  UtensilsCrossed,
  Truck,
  Wine,
  Coffee,
  Beer,
  Moon,
  ParkingCircle,
  CreditCard,
  Smartphone,
  Wifi,
  ShieldCheck,
} from "lucide-react";

const groups = [
  {
    title: "Cómo disfrutarlo",
    items: [
      { icon: UtensilsCrossed, label: "Comer en el local" },
      { icon: Truck, label: "A domicilio" },
    ],
  },
  {
    title: "Qué ofrecemos",
    items: [
      { icon: Wine, label: "Vinos y bebidas alcohólicas" },
      { icon: Coffee, label: "Café" },
      { icon: Beer, label: "Cerveza de barril" },
      { icon: UtensilsCrossed, label: "Comida y cena" },
      { icon: Moon, label: "Postres caseros" },
    ],
  },
  {
    title: "Formas de pago",
    items: [
      { icon: Smartphone, label: "Pago por móvil (NFC)" },
      { icon: CreditCard, label: "Tarjeta de débito" },
      { icon: CreditCard, label: "Tarjeta de crédito" },
    ],
  },
  {
    title: "Aparcamiento",
    items: [
      { icon: ParkingCircle, label: "Muchas plazas libres" },
      { icon: ParkingCircle, label: "Aparcamiento en la calle gratuito" },
    ],
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export function Info() {
  return (
    <section className="py-20 md:py-28 bg-[#2B1F17]">
      <div className="container mx-auto px-4 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14 space-y-3"
        >
          <p className="text-primary text-xs font-bold uppercase tracking-widest">El local</p>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-white">Todo lo que necesitas saber</h2>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {groups.map((group) => (
            <motion.div
              key={group.title}
              variants={itemVariants}
              className="bg-white/5 border border-white/8 rounded-lg p-6 space-y-4 hover:bg-white/8 transition-colors duration-300"
            >
              <h3 className="text-xs font-bold uppercase tracking-widest text-primary/80">{group.title}</h3>
              <ul className="space-y-3">
                {group.items.map(({ icon: Icon, label }) => (
                  <li key={label} className="flex items-center gap-3 text-white/70 text-sm">
                    <Icon size={15} className="text-primary/70 shrink-0" />
                    {label}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-6 text-center"
        >
          <div className="flex items-center gap-2 text-white/50 text-sm">
            <ShieldCheck size={15} className="text-primary/60" />
            Aseos disponibles
          </div>
          <div className="hidden sm:block w-px h-4 bg-white/10" />
          <div className="flex items-center gap-2 text-white/50 text-sm">
            <Wifi size={15} className="text-primary/60" />
            Wi-Fi gratuito
          </div>
          <div className="hidden sm:block w-px h-4 bg-white/10" />
          <div className="text-white/50 text-sm">
            ★ 4,2 · <span className="text-white/30">944 reseñas en Google</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
