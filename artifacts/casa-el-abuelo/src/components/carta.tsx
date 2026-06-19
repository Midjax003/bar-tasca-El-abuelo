import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useListMenuItems, useListMenuCategories } from "@workspace/api-client-react";
import { Skeleton } from "./ui/skeleton";

export function Carta() {
  const { data: menuItems, isLoading: itemsLoading } = useListMenuItems();
  const { data: categories, isLoading: categoriesLoading } = useListMenuCategories();
  const [activeTab, setActiveTab] = useState<string>("all");

  const isLoading = itemsLoading || categoriesLoading;

  const filtered = menuItems?.filter(
    (item) => (activeTab === "all" || item.category === activeTab) && item.available !== false
  );

  return (
    <section id="carta" className="py-24 md:py-32 bg-[#F9F6F0]">
      <div className="container mx-auto px-4 max-w-5xl">

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16 space-y-4"
        >
          <p className="text-primary font-bold tracking-widest uppercase text-xs">Nuestra Carta</p>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground">La Carta del Abuelo</h2>
          <div className="w-12 h-0.5 bg-primary mx-auto mt-4" />
        </motion.div>

        {isLoading ? (
          <div className="space-y-8">
            <div className="flex justify-center gap-3">
              {[1,2,3,4,5].map(i => <Skeleton key={i} className="h-9 w-24 rounded-none" />)}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-10">
              {Array.from({length: 8}).map((_, i) => (
                <div key={i} className="space-y-2">
                  <div className="flex justify-between">
                    <Skeleton className="h-5 w-44" />
                    <Skeleton className="h-5 w-12" />
                  </div>
                  <Skeleton className="h-4 w-full" />
                </div>
              ))}
            </div>
          </div>
        ) : (
          <>
            <div className="flex justify-start md:justify-center mb-12 overflow-x-auto pb-1 -mx-4 px-4 scrollbar-hide">
              <div className="flex gap-0 border-b border-border min-w-max">
                {[{ name: "all", display: "Todo" }, ...(categories?.map(c => ({ name: c.name, display: c.name })) ?? [])].map((tab) => (
                  <button
                    key={tab.name}
                    onClick={() => setActiveTab(tab.name)}
                    className={`relative px-5 py-3 text-sm font-medium font-serif whitespace-nowrap transition-colors duration-200 ${
                      activeTab === tab.name
                        ? "text-primary"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {tab.display}
                    {activeTab === tab.name && (
                      <motion.div
                        layoutId="carta-underline"
                        className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary"
                        transition={{ type: "spring", stiffness: 400, damping: 35 }}
                      />
                    )}
                  </button>
                ))}
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="grid grid-cols-1 md:grid-cols-2 gap-x-14 gap-y-9"
              >
                {filtered?.map((item, i) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: i * 0.03 }}
                    className="group"
                  >
                    <div className="flex items-baseline gap-2 mb-1.5">
                      <h4 className="font-serif font-bold text-[1.05rem] text-foreground leading-snug flex-shrink-0">
                        {item.name}
                      </h4>
                      <div className="flex-grow border-b border-dashed border-border relative top-[-3px]" />
                      <span className="text-primary font-bold text-base flex-shrink-0 tabular-nums">
                        {item.price % 1 === 0 ? `${item.price} €` : `${item.price.toFixed(2)} €`}
                      </span>
                    </div>
                    {item.description && (
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {item.description}
                      </p>
                    )}
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>
          </>
        )}
      </div>
    </section>
  );
}
