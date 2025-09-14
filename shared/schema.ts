import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, integer, real } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const prompts = pgTable("prompts", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id),
  title: text("title").notNull(),
  originalPrompt: text("original_prompt").notNull(),
  optimizedPrompt: text("optimized_prompt"),
  inputTokensOriginal: integer("input_tokens_original").notNull(),
  outputTokensOriginal: integer("output_tokens_original").notNull(),
  inputTokensOptimized: integer("input_tokens_optimized"),
  outputTokensOptimized: integer("output_tokens_optimized"),
  tokensSaved: integer("tokens_saved"),
  moneySavedUsd: real("money_saved_usd"),
  moneySavedInr: real("money_saved_inr"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const tokenCalculations = pgTable("token_calculations", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  promptId: varchar("prompt_id").references(() => prompts.id),
  inputCostOriginal: real("input_cost_original").notNull(),
  outputCostOriginal: real("output_cost_original").notNull(),
  totalCostOriginal: real("total_cost_original").notNull(),
  inputCostOptimized: real("input_cost_optimized"),
  outputCostOptimized: real("output_cost_optimized"),
  totalCostOptimized: real("total_cost_optimized"),
  efficiencyRatio: real("efficiency_ratio"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const dailyStats = pgTable("daily_stats", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id),
  date: text("date").notNull(),
  promptsEnhanced: integer("prompts_enhanced").default(0),
  tokensSaved: integer("tokens_saved").default(0),
  moneySaved: real("money_saved").default(0),
});

export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
});

export const insertPromptSchema = createInsertSchema(prompts).omit({
  id: true,
  createdAt: true,
});

export const insertTokenCalculationSchema = createInsertSchema(tokenCalculations).omit({
  id: true,
  createdAt: true,
});

export const insertDailyStatsSchema = createInsertSchema(dailyStats).omit({
  id: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type InsertPrompt = z.infer<typeof insertPromptSchema>;
export type InsertTokenCalculation = z.infer<typeof insertTokenCalculationSchema>;
export type InsertDailyStats = z.infer<typeof insertDailyStatsSchema>;

export type User = typeof users.$inferSelect;
export type Prompt = typeof prompts.$inferSelect;
export type TokenCalculation = typeof tokenCalculations.$inferSelect;
export type DailyStats = typeof dailyStats.$inferSelect;
