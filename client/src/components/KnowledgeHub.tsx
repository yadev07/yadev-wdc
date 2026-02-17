import { motion } from "framer-motion";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { knowledge } from "@/lib/data";

export function KnowledgeHub() {
  return (
    <section id="knowledge" className="py-24 relative bg-card/30">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5 pointer-events-none" />
      
      <div className="container px-4 mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Master the <span className="text-primary">Intelligence</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Understand the core concepts driving the AI revolution. From machine learning basics to ethical considerations, exploring the knowledge hub is your first step towards mastery.
            </p>
            
            <div className="grid grid-cols-2 gap-4 mb-8">
              {[
                { label: "Active Learners", value: "10k+" },
                { label: "Resources", value: "500+" },
                { label: "Community", value: "Global" },
                { label: "Updates", value: "Daily" },
              ].map((stat, index) => (
                <div key={index} className="p-4 rounded-lg bg-background/50 border border-white/5 backdrop-blur-sm">
                  <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
                  <div className="text-xs uppercase tracking-wider text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="bg-background/40 backdrop-blur-xl rounded-2xl border border-white/10 p-6 md:p-8 shadow-2xl">
              <Accordion type="single" collapsible className="w-full">
                {knowledge.map((item, index) => (
                  <AccordionItem key={item.id} value={item.id} className="border-b border-white/10 last:border-0">
                    <AccordionTrigger className="hover:text-primary transition-colors text-left py-4 text-lg font-medium">
                      <div className="flex items-center gap-3">
                        <item.icon className="w-5 h-5 text-secondary" />
                        {item.title}
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground leading-relaxed pb-4 pl-8">
                      {item.content}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
