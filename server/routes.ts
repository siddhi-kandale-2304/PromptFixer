import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertPromptSchema, insertTokenCalculationSchema, insertDailyStatsSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  
  // Get all prompts or by user
  app.get("/api/prompts", async (req, res) => {
    try {
      const userId = req.query.userId as string;
      const prompts = await storage.getPrompts(userId);
      res.json(prompts);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch prompts" });
    }
  });

  // Get single prompt
  app.get("/api/prompts/:id", async (req, res) => {
    try {
      const prompt = await storage.getPrompt(req.params.id);
      if (!prompt) {
        return res.status(404).json({ error: "Prompt not found" });
      }
      res.json(prompt);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch prompt" });
    }
  });

  // Create new prompt
  app.post("/api/prompts", async (req, res) => {
    try {
      const promptData = insertPromptSchema.parse(req.body);
      const prompt = await storage.createPrompt(promptData);
      
      // Update daily stats
      const today = new Date().toISOString().split('T')[0];
      if (promptData.userId) {
        await storage.createOrUpdateDailyStats({
          userId: promptData.userId,
          date: today,
          promptsEnhanced: 1,
          tokensSaved: promptData.tokensSaved || 0,
          moneySaved: promptData.moneySavedUsd || 0,
        });
      }
      
      res.json(prompt);
    } catch (error) {
      res.status(400).json({ error: "Invalid prompt data" });
    }
  });

  // Update prompt
  app.put("/api/prompts/:id", async (req, res) => {
    try {
      const updates = req.body;
      const prompt = await storage.updatePrompt(req.params.id, updates);
      if (!prompt) {
        return res.status(404).json({ error: "Prompt not found" });
      }
      res.json(prompt);
    } catch (error) {
      res.status(500).json({ error: "Failed to update prompt" });
    }
  });

  // Token calculation endpoints
  app.post("/api/token-calculations", async (req, res) => {
    try {
      const calculationData = insertTokenCalculationSchema.parse(req.body);
      const calculation = await storage.createTokenCalculation(calculationData);
      res.json(calculation);
    } catch (error) {
      res.status(400).json({ error: "Invalid calculation data" });
    }
  });

  app.get("/api/token-calculations/:promptId", async (req, res) => {
    try {
      const calculation = await storage.getTokenCalculation(req.params.promptId);
      if (!calculation) {
        return res.status(404).json({ error: "Calculation not found" });
      }
      res.json(calculation);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch calculation" });
    }
  });

  // Daily stats endpoints
  app.get("/api/daily-stats/:userId", async (req, res) => {
    try {
      const { userId } = req.params;
      const { date, startDate, endDate } = req.query;
      
      if (date) {
        const stats = await storage.getDailyStats(userId, date as string);
        res.json(stats || { promptsEnhanced: 0, tokensSaved: 0, moneySaved: 0 });
      } else if (startDate && endDate) {
        const stats = await storage.getStatsRange(userId, startDate as string, endDate as string);
        res.json(stats);
      } else {
        const today = new Date().toISOString().split('T')[0];
        const stats = await storage.getDailyStats(userId, today);
        res.json(stats || { promptsEnhanced: 0, tokensSaved: 0, moneySaved: 0 });
      }
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch stats" });
    }
  });

  // Calculate token savings endpoint
  app.post("/api/calculate-savings", async (req, res) => {
    try {
      const { inputTokensOriginal, outputTokensOriginal, inputTokensOptimized, outputTokensOptimized } = req.body;
      
      // GPT-4.1 pricing
      const INPUT_RATE = 0.005; // $0.005 per 1,000 tokens
      const OUTPUT_RATE = 0.015; // $0.015 per 1,000 tokens
      const USD_TO_INR = 83.5;

      // Calculate original costs
      const inputCostOriginal = (inputTokensOriginal / 1000) * INPUT_RATE;
      const outputCostOriginal = (outputTokensOriginal / 1000) * OUTPUT_RATE;
      const totalCostOriginal = inputCostOriginal + outputCostOriginal;

      // Calculate optimized costs
      const inputCostOptimized = (inputTokensOptimized / 1000) * INPUT_RATE;
      const outputCostOptimized = (outputTokensOptimized / 1000) * OUTPUT_RATE;
      const totalCostOptimized = inputCostOptimized + outputCostOptimized;

      // Calculate savings
      const tokensSaved = (inputTokensOriginal + outputTokensOriginal) - (inputTokensOptimized + outputTokensOptimized);
      const moneySavedUSD = totalCostOriginal - totalCostOptimized;
      const moneySavedINR = moneySavedUSD * USD_TO_INR;
      const efficiencyRatio = tokensSaved / moneySavedUSD;

      res.json({
        tokensSaved,
        moneySavedUSD,
        moneySavedINR,
        efficiencyRatio,
        original: {
          inputTokens: inputTokensOriginal,
          outputTokens: outputTokensOriginal,
          inputCost: inputCostOriginal,
          outputCost: outputCostOriginal,
          totalCost: totalCostOriginal
        },
        optimized: {
          inputTokens: inputTokensOptimized,
          outputTokens: outputTokensOptimized,
          inputCost: inputCostOptimized,
          outputCost: outputCostOptimized,
          totalCost: totalCostOptimized
        }
      });
    } catch (error) {
      res.status(400).json({ error: "Invalid calculation parameters" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
