import { useState } from "react";
import { motion } from "framer-motion";
import { useListMenuItems, useListMenuCategories } from "@workspace/api-client-react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "./ui/tabs";
import { Skeleton } from "./ui/skeleton";

export function Carta() {
  const { data: menuItems, isLoading: itemsLoading } = useListMenuItems();
  const { data: categories, isLoading: categoriesLoading } = useListMenuCategories();
  
  const [activeTab, setActiveTab] = useState<string>("all");

  const isLoading = itemsLoading || categoriesLoading;

  return (
    <section id="carta" className="py-24 md:py-32 bg-[#F9F6F0]">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="text-center mb-16 space-y-4">
          <h3 className="text-primary font-medium tracking-wider uppercase text-sm">Nuestra Carta</h3>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">Sabor Auténtico</h2>
          <div className="w-16 h-1 bg-primary mx-auto mt-6"></div>
        </div>

        {isLoading ? (
          <div className="space-y-8">
            <div className="flex justify-center gap-4">
              <Skeleton className="h-10 w-24" />
              <Skeleton className="h-10 w-24" />
              <Skeleton className="h-10 w-24" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[1, 2, 3, 4, 5, 6].map(i => (
                <div key={i} className="space-y-3">
                  <div className="flex justify-between">
                    <Skeleton className="h-6 w-48" />
                    <Skeleton className="h-6 w-16" />
                  </div>
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-2/3" />
                </div>
              ))}
            </div>
          </div>
        ) : (
          <Tabs defaultValue="all" onValueChange={setActiveTab} className="w-full">
            <div className="flex justify-center mb-12 overflow-x-auto pb-4 scrollbar-hide">
              <TabsList className="bg-transparent h-auto p-0 flex gap-2 md:gap-4 border-b border-border w-max min-w-full justify-start md:justify-center">
                <TabsTrigger 
                  value="all"
                  className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:text-primary data-[state=active]:bg-transparent px-4 py-3 text-lg font-serif"
                >
                  Todo
                </TabsTrigger>
                {categories?.map((cat) => (
                  <TabsTrigger 
                    key={cat.name} 
                    value={cat.name}
                    className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:text-primary data-[state=active]:bg-transparent px-4 py-3 text-lg font-serif capitalize"
                  >
                    {cat.name}
                  </TabsTrigger>
                ))}
              </TabsList>
            </div>

            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
                {menuItems
                  ?.filter(item => activeTab === "all" || item.category === activeTab)
                  ?.filter(item => item.available !== false)
                  ?.map((item) => (
                    <div key={item.id} className="group relative">
                      <div className="flex items-baseline justify-between mb-2">
                        <h4 className="text-xl font-bold font-serif text-foreground bg-[#F9F6F0] pr-4 relative z-10">
                          {item.name}
                        </h4>
                        <div className="flex-grow border-b border-dashed border-muted-foreground/30 relative top-[-6px] z-0 mx-2"></div>
                        <span className="text-primary font-bold text-lg bg-[#F9F6F0] pl-4 relative z-10">
                          €{item.price.toFixed(2)}
                        </span>
                      </div>
                      {item.description && (
                        <p className="text-muted-foreground leading-relaxed pr-12">
                          {item.description}
                        </p>
                      )}
                    </div>
                  ))}
              </div>
            </motion.div>
          </Tabs>
        )}
      </div>
    </section>
  );
}
