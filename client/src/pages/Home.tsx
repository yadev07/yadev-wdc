import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Footer } from "@/components/Footer";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <Hero />
        
        {/* Extreme Design Element: Interactive Data Stream */}
        <section className="py-20 border-y border-white/5 bg-white/[0.01]">
          <div className="container px-6 mx-auto flex flex-wrap gap-12 items-center justify-between">
            <div className="max-w-xl">
               <span className="text-primary font-black tracking-[0.4em] uppercase text-xs mb-4 block animate-pulse">Live Uplink Active</span>
               <h2 className="text-5xl font-black tracking-tighter leading-none mb-6">REAL-TIME <br />NEURAL FEED</h2>
               <p className="text-muted-foreground text-lg font-light leading-relaxed">Observe the global AI expansion as it happens. Our sensors detect new synaptic connections every millisecond across the decentralized nexus.</p>
            </div>
            <div className="flex-1 grid grid-cols-2 gap-4">
               {[
                 { label: "Sync Rate", val: "99.9%" },
                 { label: "Nodes", val: "84.2M" },
                 { label: "Latent Depth", val: "1.2PB" },
                 { label: "Uptime", val: "∞" }
               ].map((s, idx) => (
                 <motion.div 
                   key={idx}
                   whileHover={{ scale: 1.05, backgroundColor: "rgba(168,85,247,0.1)" }}
                   className="p-8 ultra-glass border-white/5 text-center"
                 >
                   <div className="text-4xl font-black mb-2">{s.val}</div>
                   <div className="text-[10px] uppercase tracking-[0.3em] text-white/40">{s.label}</div>
                 </motion.div>
               ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
