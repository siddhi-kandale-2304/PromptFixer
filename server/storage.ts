import { type User, type InsertUser, type Prompt, type InsertPrompt, type TokenCalculation, type InsertTokenCalculation, type DailyStats, type InsertDailyStats } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // User methods
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  // Prompt methods
  getPrompts(userId?: string): Promise<Prompt[]>;
  getPrompt(id: string): Promise<Prompt | undefined>;
  createPrompt(prompt: InsertPrompt): Promise<Prompt>;
  updatePrompt(id: string, prompt: Partial<Prompt>): Promise<Prompt | undefined>;

  // Token calculation methods
  getTokenCalculation(promptId: string): Promise<TokenCalculation | undefined>;
  createTokenCalculation(calculation: InsertTokenCalculation): Promise<TokenCalculation>;

  // Daily stats methods
  getDailyStats(userId: string, date: string): Promise<DailyStats | undefined>;
  createOrUpdateDailyStats(stats: InsertDailyStats): Promise<DailyStats>;
  getStatsRange(userId: string, startDate: string, endDate: string): Promise<DailyStats[]>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private prompts: Map<string, Prompt>;
  private tokenCalculations: Map<string, TokenCalculation>;
  private dailyStats: Map<string, DailyStats>;

  constructor() {
    this.users = new Map();
    this.prompts = new Map();
    this.tokenCalculations = new Map();
    this.dailyStats = new Map();
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getPrompts(userId?: string): Promise<Prompt[]> {
    const allPrompts = Array.from(this.prompts.values());
    if (userId) {
      return allPrompts.filter(prompt => prompt.userId === userId);
    }
    return allPrompts.sort((a, b) => 
      new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime()
    );
  }

  async getPrompt(id: string): Promise<Prompt | undefined> {
    return this.prompts.get(id);
  }

  async createPrompt(insertPrompt: InsertPrompt): Promise<Prompt> {
    const id = randomUUID();
    const prompt: Prompt = { 
      ...insertPrompt, 
      id, 
      createdAt: new Date(),
      userId: insertPrompt.userId || null,
      optimizedPrompt: insertPrompt.optimizedPrompt || null,
      inputTokensOptimized: insertPrompt.inputTokensOptimized || null,
      outputTokensOptimized: insertPrompt.outputTokensOptimized || null,
      tokensSaved: insertPrompt.tokensSaved || null,
      moneySavedUsd: insertPrompt.moneySavedUsd || null,
      moneySavedInr: insertPrompt.moneySavedInr || null
    };
    this.prompts.set(id, prompt);
    return prompt;
  }

  async updatePrompt(id: string, promptUpdate: Partial<Prompt>): Promise<Prompt | undefined> {
    const existing = this.prompts.get(id);
    if (!existing) return undefined;
    
    const updated = { ...existing, ...promptUpdate };
    this.prompts.set(id, updated);
    return updated;
  }

  async getTokenCalculation(promptId: string): Promise<TokenCalculation | undefined> {
    return Array.from(this.tokenCalculations.values()).find(
      calc => calc.promptId === promptId
    );
  }

  async createTokenCalculation(insertCalculation: InsertTokenCalculation): Promise<TokenCalculation> {
    const id = randomUUID();
    const calculation: TokenCalculation = { 
      ...insertCalculation, 
      id, 
      createdAt: new Date(),
      promptId: insertCalculation.promptId || null,
      inputCostOptimized: insertCalculation.inputCostOptimized || null,
      outputCostOptimized: insertCalculation.outputCostOptimized || null,
      totalCostOptimized: insertCalculation.totalCostOptimized || null,
      efficiencyRatio: insertCalculation.efficiencyRatio || null
    };
    this.tokenCalculations.set(id, calculation);
    return calculation;
  }

  async getDailyStats(userId: string, date: string): Promise<DailyStats | undefined> {
    return Array.from(this.dailyStats.values()).find(
      stats => stats.userId === userId && stats.date === date
    );
  }

  async createOrUpdateDailyStats(insertStats: InsertDailyStats): Promise<DailyStats> {
    const existing = await this.getDailyStats(insertStats.userId!, insertStats.date);
    
    if (existing) {
      const updated = {
        ...existing,
        promptsEnhanced: (existing.promptsEnhanced || 0) + (insertStats.promptsEnhanced || 0),
        tokensSaved: (existing.tokensSaved || 0) + (insertStats.tokensSaved || 0),
        moneySaved: (existing.moneySaved || 0) + (insertStats.moneySaved || 0),
      };
      this.dailyStats.set(existing.id, updated);
      return updated;
    } else {
      const id = randomUUID();
      const stats: DailyStats = { 
        ...insertStats, 
        id,
        userId: insertStats.userId || null,
        promptsEnhanced: insertStats.promptsEnhanced || null,
        tokensSaved: insertStats.tokensSaved || null,
        moneySaved: insertStats.moneySaved || null
      };
      this.dailyStats.set(id, stats);
      return stats;
    }
  }

  async getStatsRange(userId: string, startDate: string, endDate: string): Promise<DailyStats[]> {
    return Array.from(this.dailyStats.values()).filter(
      stats => stats.userId === userId && 
                stats.date >= startDate && 
                stats.date <= endDate
    );
  }
}

export const storage = new MemStorage();
