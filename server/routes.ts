import type { Express, Request, Response } from "express";
import { createServer, type Server } from "http";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  app.get("/api/health", (_req: Request, res: Response) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
  });

  app.post("/api/chat", async (req: Request, res: Response) => {
    try {
      const { message } = req.body;
      if (!message || typeof message !== "string") {
        return res.status(400).json({ error: "Message is required" });
      }
      const q = message.toLowerCase();
      let reply: string;
      if (q.includes("what is ai") || q.includes("artificial intelligence")) {
        reply = "Artificial Intelligence (AI) refers to machines that can perform tasks typically requiring human intelligence—learning, reasoning, problem-solving, and perception.";
      } else if (q.includes("machine learning") || q.includes("ml")) {
        reply = "Machine learning is a subset of AI where systems learn from data without explicit programming. Algorithms improve through experience and pattern recognition.";
      } else if (q.includes("deep learning") || q.includes("neural")) {
        reply = "Deep learning uses layered neural networks to process data. These models excel at image recognition, natural language, and complex pattern detection.";
      } else if (q.includes("chatgpt") || q.includes("llm") || q.includes("language model")) {
        reply = "Large Language Models like ChatGPT use transformer architectures trained on massive text corpora to generate human-like responses and assist with many tasks.";
      } else if (q.includes("image") || q.includes("midjourney") || q.includes("stable diffusion")) {
        reply = "Image AI tools like Midjourney and Stable Diffusion use diffusion models to generate images from text prompts. They're great for creative visuals.";
      } else if (q.includes("ethics") || q.includes("bias") || q.includes("responsible")) {
        reply = "AI ethics covers bias, privacy, transparency, and accountability. Responsible AI development ensures systems are fair, explainable, and aligned with human values.";
      } else if (q.includes("hello") || q.includes("hi") || q.includes("hey")) {
        reply = "Hello! I'm Nexus, your AI guide. Ask me about artificial intelligence, machine learning, tools, or concepts—I'm here to help.";
      } else {
        reply = "That's an interesting topic. AI is rapidly evolving across many domains—from conversational agents to creative tools. What would you like to explore?";
      }
      res.json({ reply });
    } catch {
      res.status(500).json({ error: "Failed to process message" });
    }
  });

  return httpServer;
}
