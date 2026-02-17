import { motion, useScroll, useTransform } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles, Cpu, Shield, Zap } from "lucide-react";
import heroUltra from "@/assets/hero-ultra.png";
import { useRef } from "react";

export function Hero() {
  const containerRef = useRef(null);
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section ref={containerRef} className="relative min-h-[120vh] flex items-center justify-center perspective-1000 overflow-hidden">
      {/* Dynamic Background */}
      <motion.div style={{ y: y1, opacity }} className="absolute inset-0 z-0">
        <img src={heroUltra} alt="AI Core" className="w-full h-full object-cover scale-110 blur-[2px]" />
        <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/50 to-background" />
      </motion.div>

      {/* Floating Particles/Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-primary rounded-full"
            initial={{ x: Math.random() * 2000, y: Math.random() * 2000, opacity: 0 }}
            animate={{ 
              y: [null, -1000], 
              opacity: [0, 1, 0],
              x: (Math.random() - 0.5) * 500
            }}
            transition={{ 
              duration: Math.random() * 10 + 10, 
              repeat: Infinity,
              ease: "linear"
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="container relative z-10 px-4">
        <div className="max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "circOut" }}
          >
            <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full ultra-glass mb-8 border-primary/20">
              <Zap className="w-4 h-4 text-secondary animate-pulse" />
              <span className="text-xs uppercase tracking-[0.3em] text-secondary font-black">Quantum Intelligence v2.0</span>
            </div>
            
            <h1 className="text-6xl md:text-9xl font-black mb-8 tracking-tighter leading-[0.85] text-white">
              <motion.span 
                initial={{ x: -100, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="block"
              >
                BEYOND
              </motion.span>
              <motion.span 
                initial={{ x: 100, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-white to-secondary animate-gradient-flow bg-[length:200%_auto]"
              >
                SINGULARITY
              </motion.span>
            </h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="max-w-3xl mx-auto text-xl md:text-2xl text-muted-foreground/80 mb-12 font-light tracking-wide leading-relaxed"
            >
              We don't just use AI. We weave digital consciousness into the fabric of reality. Experience the next evolution of human-machine synergy.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-6"
            >
              <Button 
                size="lg" 
                className="h-16 px-10 bg-primary hover:bg-primary/80 text-white rounded-none border-r-4 border-b-4 border-white font-black text-lg uppercase tracking-tighter transition-all hover:-translate-y-2 hover:shadow-[10px_10px_0px_0px_rgba(255,255,255,1)]"
              >
                Initialize Nexus
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="h-16 px-10 ultra-glass text-white border-white/10 rounded-none font-black text-lg uppercase tracking-tighter transition-all hover:bg-white hover:text-black group"
              >
                Whitepaper <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-2 transition-transform" />
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Grid Floor */}
      <div className="absolute bottom-0 left-0 w-full h-[50vh] bg-[linear-gradient(transparent_0%,rgba(168,85,247,0.1)_100%)] [mask-image:radial-gradient(ellipse_at_center,black,transparent_80%)]">
        <div className="absolute inset-0 bg-[grid:rgba(255,255,255,0.05)_40px_40px] [transform:perspective(500px)_rotateX(60deg)] origin-bottom" />
      </div>
    </section>
  );
}
