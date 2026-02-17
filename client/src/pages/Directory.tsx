import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ToolsGrid } from "@/components/ToolsGrid";
import { motion } from "framer-motion";

export default function Directory() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-32 pb-20">
        <div className="container px-6 mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="border-l-8 border-primary pl-8"
          >
            <h1 className="text-7xl md:text-9xl font-black tracking-tighter mb-4">NEURAL INDEX</h1>
            <p className="text-xl text-muted-foreground uppercase tracking-[0.5em] font-light">Comprehensive Machine Intelligence Registry</p>
          </motion.div>
        </div>
        <ToolsGrid />
      </div>
      <Footer />
    </div>
  );
}
