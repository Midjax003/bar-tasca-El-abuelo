import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { motion } from "framer-motion";
import { useCreateReservation } from "@workspace/api-client-react";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "./ui/form";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";

const schema = z.object({
  name: z.string().min(2, "Dinos tu nombre"),
  phone: z.string().min(6, "Necesitamos un teléfono de contacto"),
  email: z.string().email("Correo inválido").optional().or(z.literal("")),
  date: z.string().min(1, "Elige un día"),
  time: z.string().min(1, "Elige una hora"),
  guests: z.coerce.number().min(1).max(20),
  notes: z.string().optional()
});

type FormValues = z.infer<typeof schema>;

export function Reservations() {
  const [success, setSuccess] = useState(false);
  const createReservation = useCreateReservation();

  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      date: "",
      time: "",
      guests: 2,
      notes: ""
    }
  });

  const onSubmit = (data: FormValues) => {
    createReservation.mutate(
      { data },
      {
        onSuccess: () => {
          setSuccess(true);
          form.reset();
        }
      }
    );
  };

  return (
    <section id="reservas" className="py-24 md:py-32 bg-card relative overflow-hidden">
      <div className="absolute top-0 right-0 -mr-32 -mt-32 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 -ml-32 -mb-32 w-96 h-96 bg-secondary/10 rounded-full blur-3xl"></div>
      
      <div className="container mx-auto px-4 max-w-4xl relative z-10">
        <div className="bg-background rounded-sm shadow-2xl p-8 md:p-16 border border-border">
          <div className="text-center mb-12 space-y-4">
            <h3 className="text-primary font-medium tracking-wider uppercase text-sm">Asegura tu sitio</h3>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground">Haz tu Reserva</h2>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              Ven a disfrutar con nosotros. Si sois un grupo de más de 20 personas, 
              por favor llámanos directamente.
            </p>
          </div>

          {success ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-16 px-4 bg-[#F9F6F0] rounded-sm"
            >
              <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-10 h-10 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-3xl font-serif font-bold text-foreground mb-4">¡Reserva confirmada!</h3>
              <p className="text-lg text-muted-foreground mb-8 max-w-md mx-auto">
                Te esperamos en Casa El Abuelo. Si necesitas cambiar algo, llámanos por teléfono.
              </p>
              <Button onClick={() => setSuccess(false)} variant="outline" className="font-serif">
                Hacer otra reserva
              </Button>
            </motion.div>
          ) : (
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-base">Nombre</FormLabel>
                        <FormControl>
                          <Input placeholder="Tu nombre" className="h-12 text-lg bg-transparent border-t-0 border-x-0 border-b-2 border-border rounded-none focus-visible:ring-0 focus-visible:border-primary px-0" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-base">Teléfono</FormLabel>
                        <FormControl>
                          <Input placeholder="Tu teléfono" className="h-12 text-lg bg-transparent border-t-0 border-x-0 border-b-2 border-border rounded-none focus-visible:ring-0 focus-visible:border-primary px-0" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={form.control}
                    name="date"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-base">Fecha</FormLabel>
                        <FormControl>
                          <Input type="date" className="h-12 text-lg bg-transparent border-t-0 border-x-0 border-b-2 border-border rounded-none focus-visible:ring-0 focus-visible:border-primary px-0" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <div className="grid grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="time"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-base">Hora</FormLabel>
                          <FormControl>
                            <Input type="time" className="h-12 text-lg bg-transparent border-t-0 border-x-0 border-b-2 border-border rounded-none focus-visible:ring-0 focus-visible:border-primary px-0" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="guests"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-base">Personas</FormLabel>
                          <FormControl>
                            <Input type="number" min="1" max="20" className="h-12 text-lg bg-transparent border-t-0 border-x-0 border-b-2 border-border rounded-none focus-visible:ring-0 focus-visible:border-primary px-0" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem className="md:col-span-2">
                        <FormLabel className="text-base">Email (Opcional)</FormLabel>
                        <FormControl>
                          <Input type="email" placeholder="Para enviarte la confirmación" className="h-12 text-lg bg-transparent border-t-0 border-x-0 border-b-2 border-border rounded-none focus-visible:ring-0 focus-visible:border-primary px-0" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="notes"
                    render={({ field }) => (
                      <FormItem className="md:col-span-2">
                        <FormLabel className="text-base">Notas (Opcional)</FormLabel>
                        <FormControl>
                          <Textarea placeholder="Alergias, tronas, celebraciones..." className="min-h-[100px] text-lg bg-transparent border-t-0 border-x-0 border-b-2 border-border rounded-none focus-visible:ring-0 focus-visible:border-primary px-0 resize-none" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="pt-6">
                  <Button 
                    type="submit" 
                    size="lg" 
                    className="w-full text-lg py-8 rounded-none font-serif text-white hover:bg-primary/90"
                    disabled={createReservation.isPending}
                  >
                    {createReservation.isPending ? "Procesando..." : "Confirmar Reserva"}
                  </Button>
                </div>
              </form>
            </Form>
          )}
        </div>
      </div>
    </section>
  );
}
