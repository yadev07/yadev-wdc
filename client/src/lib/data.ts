import { 
  MessageSquare, Image, Code, FileText, Zap, Bot, Search, Brain, Cpu, Globe, 
  Workflow, Video, Music, Mic, Terminal, Database, Shield, Layout, Palette, 
  Layers, Cloud, Smartphone, Monitor, Mail, Calendar, Share2, ShoppingCart, 
  PieChart, BarChart2, TrendingUp, Users, Heart, Star, Settings, Lock, 
  Key, Eye, EyeOff, Bell, Map, Navigation, Send, Paperclip, Smile, 
  MoreHorizontal, Download, Upload, ExternalLink, RefreshCw, Trash2, 
  Plus, Minus, Check, AlertTriangle, Info, HelpCircle
} from "lucide-react";

export const categories = [
  { id: "all", label: "All Systems" },
  { id: "chat", label: "Neural Chat" },
  { id: "image", label: "Visual Synthesis" },
  { id: "video", label: "Motion Temporal" },
  { id: "coding", label: "Logic Automata" },
  { id: "writing", label: "Semantic Flow" },
  { id: "productivity", label: "Kinetic Output" },
  { id: "automation", label: "Auto-Protocol" },
];

const generateTools = () => {
  const baseTools = [
    { name: "ChatGPT", cat: "chat", icon: MessageSquare, desc: "Large language model for general reasoning.", link: "https://chat.openai.com" },
    { name: "Midjourney", cat: "image", icon: Image, desc: "High-fidelity artistic image generation.", link: "https://midjourney.com" },
    { name: "GitHub Copilot", cat: "coding", icon: Code, desc: "AI pair programmer for rapid development.", link: "https://github.com/features/copilot" },
    { name: "Runway Gen-2", cat: "video", icon: Video, desc: "Text-to-video multi-modal synthesis.", link: "https://runwayml.com" },
    { name: "Jasper", cat: "writing", icon: FileText, desc: "Enterprise-grade content strategy AI.", link: "https://jasper.ai" },
    { name: "Zapier Central", cat: "automation", icon: Workflow, desc: "Cross-platform automation bots.", link: "https://zapier.com" },
    { name: "Notion AI", cat: "productivity", icon: Bot, desc: "Document intelligence and workspace optimization.", link: "https://notion.so/product/ai" },
    { name: "Claude 3", cat: "chat", icon: MessageSquare, desc: "Nuanced reasoning and safe interaction.", link: "https://claude.ai" },
    { name: "Stable Diffusion", cat: "image", icon: Image, desc: "Open-source latent diffusion models.", link: "https://stability.ai" },
    { name: "Llama 3", cat: "chat", icon: Terminal, desc: "High-performance open weights model.", link: "https://llama.meta.com" },
  ];

  const tools = [];
  for (let i = 0; i < 60; i++) {
    const base = baseTools[i % baseTools.length];
    tools.push({
      id: i + 1,
      name: `${base.name} v${Math.floor(i / 10) + 1}.${i % 10}`,
      description: `${base.desc} Enhanced with neural layer ${i}.`,
      category: base.cat,
      icon: base.icon,
      link: base.link,
      popular: i % 5 === 0,
    });
  }
  return tools;
};

export const tools = generateTools();

export const knowledge = [
  {
    id: "quantum-ai",
    title: "Quantum Neural Dynamics",
    content: "The intersection of quantum computing and neural networks allows for exponential processing speeds in high-dimensional data spaces.",
    icon: Brain,
  },
  {
    id: "synthetic-consciousness",
    title: "Synthetic Consciousness",
    content: "Emergent properties in massive scale transformers suggest the precursor to digital sentience and self-correcting logic.",
    icon: Cpu,
  },
  {
    id: "bio-digital",
    title: "Bio-Digital Interfacing",
    content: "Direct neural links enabling seamless thought-to-machine protocols for immediate creative output.",
    icon: Zap,
  },
];
