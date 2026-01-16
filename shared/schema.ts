import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, real } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export type Nation = "domestic" | "export";

export interface RadarModel {
  id: string;
  month: string;
  nation: Nation;
  rank: number;
  prevRank: number | null;
  modelName: string;
  brand: string;
  sales: number;
  prevSales: number;
  momAbs: number;
  momPct: number;
  rankChange: number;
  score: number;
  danawaUrl: string;
}

export interface RadarSummary {
  month: string;
  nation: Nation;
  totalRisingModels: number;
  averageIncrease: number;
  topGainer: string;
  topGainerIncrease: number;
  updatedAt: string;
}

export const radarModelSchema = z.object({
  id: z.string(),
  month: z.string(),
  nation: z.enum(["domestic", "export"]),
  rank: z.number(),
  prevRank: z.number().nullable(),
  modelName: z.string(),
  brand: z.string(),
  sales: z.number(),
  prevSales: z.number(),
  momAbs: z.number(),
  momPct: z.number(),
  rankChange: z.number(),
  score: z.number(),
  danawaUrl: z.string(),
});

export const radarSummarySchema = z.object({
  month: z.string(),
  nation: z.enum(["domestic", "export"]),
  totalRisingModels: z.number(),
  averageIncrease: z.number(),
  topGainer: z.string(),
  topGainerIncrease: z.number(),
  updatedAt: z.string(),
});

export const radarFilterSchema = z.object({
  month: z.string().optional(),
  nation: z.enum(["domestic", "export"]).optional(),
  minSales: z.number().optional(),
  excludeNewEntries: z.boolean().optional(),
});

export type RadarFilter = z.infer<typeof radarFilterSchema>;

export const radarParamsSchema = z.object({
  month: z.string().regex(/^\d{4}-\d{2}-00$/).optional(),
  nation: z.enum(["domestic", "export"]).optional(),
});

export type RadarParams = z.infer<typeof radarParamsSchema>;
