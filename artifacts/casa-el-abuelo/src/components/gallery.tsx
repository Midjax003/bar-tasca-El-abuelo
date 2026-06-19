import { motion } from "framer-motion";

export function Gallery() {
  const images = [
    { src: "/gallery-1.png", alt: "Croquetas y jamón", title: "Para Compartir" },
    { src: "/gallery-2.png", alt: "Copas de vino", title: "Buen Vino" },
    { src: "/gallery-3.png", alt: "Tortilla de patatas", title: "Nuestra Tortilla" }
  ];

  return (
    <section id="gallery" className="py-24 bg-foreground text-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold">Un Vistazo</h2>
          <div className="w-16 h-1 bg-primary mx-auto mt-6"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {images.map((img, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.2 }}
              className="group relative overflow-hidden aspect-square rounded-2xl"
            >
              <img 
                src={img.src} 
                alt={img.alt} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <h3 className="text-white text-2xl font-serif font-bold tracking-wide transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  {img.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
