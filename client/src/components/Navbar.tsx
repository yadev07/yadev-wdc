import { motion } from "framer-motion";
import { Link } from "wouter";
import { Menu, X, Github, Twitter, Layers } from "lucide-react";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/logo.png";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "/", label: "Core" },
    { href: "/directory", label: "Neural Index" },
    { href: "/learn", label: "Archive" },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      isScrolled ? "ultra-glass py-3 shadow-[0_0_50px_rgba(168,85,247,0.2)]" : "bg-transparent py-6"
    }`}>
      <div className="container mx-auto px-6 flex items-center justify-between">
        <Link href="/">
          <a className="flex items-center gap-3 group">
            <div className="relative w-12 h-12 overflow-hidden border-2 border-primary/30 group-hover:border-primary transition-all duration-500">
               <img src={logo} alt="NexusAI" className="w-full h-full object-cover group-hover:scale-125 group-hover:rotate-12 transition-transform duration-700" />
            </div>
            <span className="text-2xl font-black font-orbitron tracking-[0.2em] text-white">
              NEXUS<span className="text-primary animate-pulse">AI</span>
            </span>
          </a>
        </Link>

        <div className="hidden md:flex items-center gap-12">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href}>
              <a className="text-[10px] uppercase tracking-[0.4em] font-black text-white/50 hover:text-primary transition-all relative group">
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-primary transition-all group-hover:w-full" />
              </a>
            </Link>
          ))}
          <Button variant="outline" className="h-10 px-6 ultra-glass border-primary/40 text-white font-black text-[10px] tracking-[0.3em] uppercase hover:bg-primary transition-all">
            SYNC DATA
          </Button>
        </div>

        <button className="md:hidden text-white p-2 ultra-glass" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {mobileMenuOpen && (
        <motion.div initial={{ x: "100%" }} animate={{ x: 0 }} className="fixed inset-0 bg-background z-[60] flex flex-col p-12">
          <div className="flex justify-end mb-12">
            <button onClick={() => setMobileMenuOpen(false)} className="p-4 ultra-glass"><X /></button>
          </div>
          <div className="flex flex-col gap-8">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                <a className="text-4xl font-black tracking-tighter hover:text-primary" onClick={() => setMobileMenuOpen(false)}>
                  {link.label}
                </a>
              </Link>
            ))}
          </div>
        </motion.div>
      )}
    </nav>
  );
}
