import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Search, ExternalLink, Sparkles, Cpu, Boxes, Activity } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { categories, tools } from "@/lib/data";

export function ToolsGrid() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredTools = tools.filter((tool) => {
    const matchesCategory = activeCategory === "all" || tool.category === activeCategory;
    const matchesSearch = tool.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="features" className="py-32 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
      
      <div className="container px-4 mx-auto relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 items-start">
          {/* Side Info */}
          <div className="lg:w-1/3 sticky top-32">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center gap-2 text-primary mb-4 font-black tracking-widest uppercase text-sm">
                <Boxes className="w-5 h-5" />
                Resource Grid
              </div>
              <h2 className="text-5xl md:text-7xl font-black mb-8 leading-none tracking-tighter">
                FORGE YOUR <br /><span className="text-muted-foreground/30">WORKFLOW</span>
              </h2>
              <p className="text-xl text-muted-foreground font-light mb-12">
                Access the most powerful neural engines ever created. Filtered, vetted, and ready for deployment.
              </p>

              <div className="space-y-4">
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setActiveCategory(cat.id)}
                    className={`group flex items-center justify-between w-full p-4 border-l-2 transition-all ${
                      activeCategory === cat.id 
                        ? "border-primary bg-primary/10 text-white" 
                        : "border-white/5 text-muted-foreground hover:border-white/20 hover:text-white"
                    }`}
                  >
                    <span className="font-bold tracking-tighter uppercase">{cat.label}</span>
                    <Activity className={`w-4 h-4 transition-transform ${activeCategory === cat.id ? "scale-125 text-primary" : "opacity-0"}`} />
                  </button>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Grid Area */}
          <div className="lg:w-2/3">
            <div className="mb-12 relative">
              <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-6 h-6 text-primary" />
              <Input
                placeholder="SEARCH NEURAL ENGINES..."
                className="h-20 pl-16 bg-white/[0.02] border-white/10 rounded-none font-black text-xl tracking-widest placeholder:text-white/10 focus:ring-primary"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <AnimatePresence mode="popLayout">
                {filteredTools.map((tool, idx) => (
                  <motion.div
                    key={tool.id}
                    layout
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ delay: idx * 0.05 }}
                    className="group"
                  >
                    <div className="relative h-full p-8 ultra-glass border-white/5 skew-hover overflow-hidden">
                      <div className="absolute top-0 right-0 w-24 h-24 bg-primary/10 blur-3xl -mr-12 -mt-12 group-hover:bg-primary/30 transition-colors" />
                      
                      <div className="flex justify-between items-start mb-8">
                        <div className="p-4 bg-white/5 border border-white/10">
                          <tool.icon className="w-8 h-8 text-primary" />
                        </div>
                        <span className="text-[10px] font-black tracking-[0.4em] text-white/20 uppercase">Module {idx + 1}</span>
                      </div>

                      <h3 className="text-3xl font-black mb-4 tracking-tighter group-hover:text-primary transition-colors">{tool.name}</h3>
                      <p className="text-muted-foreground font-light text-sm mb-8 leading-relaxed">
                        {tool.description}
                      </p>

                      <a href={tool.link} target="_blank" rel="noopener">
                        <Button variant="ghost" className="w-full h-12 rounded-none border border-white/5 hover:border-primary group/btn uppercase tracking-widest font-black text-[10px]">
                          Sync Interface <ExternalLink className="ml-2 w-3 h-3 group-hover/btn:translate-x-1" />
                        </Button>
                      </a>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
