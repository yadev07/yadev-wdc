import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { KnowledgeHub } from "@/components/KnowledgeHub";
import { motion } from "framer-motion";

export default function Learn() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-32 pb-20">
        <div className="container px-6 mx-auto mb-20 text-right">
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            className="border-r-8 border-secondary pr-8 inline-block"
          >
            <h1 className="text-7xl md:text-9xl font-black tracking-tighter mb-4 text-secondary">ARCHIVE</h1>
            <p className="text-xl text-muted-foreground uppercase tracking-[0.5em] font-light">Quantum Theoretical Protocols & Data</p>
          </motion.div>
        </div>
        <KnowledgeHub />
        
        <div className="container px-6 mx-auto mt-32 grid md:grid-cols-3 gap-1">
          {[1,2,3,4,5,6].map(i => (
            <div key={i} className="aspect-video ultra-glass border-white/5 p-8 group hover:bg-primary/20 transition-all cursor-pointer">
              <span className="text-[10px] font-black tracking-widest text-primary mb-4 block">LOG_ENTRY_{i}004</span>
              <h3 className="text-2xl font-black mb-4">The Singularity Paradox {i}</h3>
              <div className="w-12 h-1 bg-white/10 group-hover:w-full transition-all duration-700" />
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </div>
  );
}
