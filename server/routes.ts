import type { Express } from "express";
import { storage } from "./storage";
import { insertPromptSchema } from "../shared/schema";
import { ZodError } from "zod";

export function registerRoutes(app: Express): void {
  app.get("/api/prompts", async (_req, res) => {
    try {
      const prompts = await storage.getPrompts();
      res.json(prompts);
    } catch {
      res.status(500).json({ error: "Failed to fetch prompts" });
    }
  });

  app.get("/api/prompts/search/:query", async (req, res) => {
    try {
      const prompts = await storage.searchPrompts(req.params.query);
      res.json(prompts);
    } catch {
      res.status(500).json({ error: "Failed to search prompts" });
    }
  });

  app.get("/api/prompts/category/:category", async (req, res) => {
    try {
      const prompts = await storage.getPromptsByCategory(req.params.category);
      res.json(prompts);
    } catch {
      res.status(500).json({ error: "Failed to fetch prompts by category" });
    }
  });

  app.get("/api/prompts/difficulty/:difficulty", async (req, res) => {
    try {
      const prompts = await storage.getPromptsByDifficulty(req.params.difficulty);
      res.json(prompts);
    } catch {
      res.status(500).json({ error: "Failed to fetch prompts by difficulty" });
    }
  });

  app.get("/api/prompts/language/:language", async (req, res) => {
    try {
      const prompts = await storage.getPromptsByLanguage(req.params.language);
      res.json(prompts);
    } catch {
      res.status(500).json({ error: "Failed to fetch prompts by language" });
    }
  });

  app.get("/api/prompts/:id", async (req, res) => {
    try {
      const prompt = await storage.getPrompt(req.params.id);
      if (!prompt) {
        return res.status(404).json({ error: "Prompt not found" });
      }
      res.json(prompt);
    } catch {
      res.status(500).json({ error: "Failed to fetch prompt" });
    }
  });

  app.post("/api/prompts", async (req, res) => {
    try {
      const validatedData = insertPromptSchema.parse(req.body);
      const prompt = await storage.createPrompt(validatedData);
      res.status(201).json(prompt);
    } catch (error) {
      if (error instanceof ZodError) {
        return res.status(400).json({ error: "Invalid prompt data", details: error.errors });
      }
      res.status(500).json({ error: "Failed to create prompt" });
    }
  });

  app.patch("/api/prompts/:id", async (req, res) => {
    try {
      const prompt = await storage.updatePrompt(req.params.id, req.body);
      if (!prompt) {
        return res.status(404).json({ error: "Prompt not found" });
      }
      res.json(prompt);
    } catch {
      res.status(500).json({ error: "Failed to update prompt" });
    }
  });
}
