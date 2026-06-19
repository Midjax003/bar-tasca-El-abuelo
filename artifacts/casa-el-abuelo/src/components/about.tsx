import { motion } from "framer-motion";

export function About() {
  return (
    <section id="about" className="py-24 md:py-32 bg-background">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center gap-16 lg:gap-24">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full md:w-1/2"
          >
            <div className="relative pb-6 pr-6">
              <div className="absolute top-6 left-6 right-0 bottom-0 border-2 border-primary/30 z-0"></div>
              <img 
                src="/about.png" 
                alt="Interior de Casa El Abuelo" 
                className="w-full h-auto object-cover relative z-10 shadow-xl"
              />
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-full md:w-1/2 space-y-6"
          >
            <div className="space-y-2">
              <h3 className="text-primary font-medium tracking-wider uppercase text-sm">Nuestra Historia</h3>
              <h2 className="text-4xl md:text-5xl font-bold text-foreground">Como en casa.</h2>
            </div>
            
            <div className="space-y-4 text-lg text-muted-foreground leading-relaxed">
              <p>
                Casa El Abuelo nació con una idea simple: servir comida de verdad a gente de verdad. 
                Sin pretensiones, sin platos que no se pueden pronunciar. Solo el sabor de los guisos 
                a fuego lento y las croquetas crujientes que nos enseñaron a hacer en casa.
              </p>
              <p>
                Nuestra barra de madera tiene marcas de mil historias compartidas. Las baldosas de terracota 
                siguen siendo las mismas. Y aunque los tiempos cambien, para nosotros hay cosas intocables: 
                la cerveza siempre helada, el jamón bien cortado y la tortilla recién hecha.
              </p>
              <p className="font-serif text-2xl text-foreground italic pt-4">
                "Pasa, acomódate y pide. Que aquí nadie es forastero."
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
