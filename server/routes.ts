import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { radarParamsSchema } from "@shared/schema";
import type { Nation } from "@shared/schema";

function getDefaultMonth(): string {
  const now = new Date();
  const prevMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);
  const year = prevMonth.getFullYear();
  const month = String(prevMonth.getMonth() + 1).padStart(2, "0");
  return `${year}-${month}-00`;
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  app.get("/api/radar/:month/:nation", async (req, res) => {
    try {
      const parseResult = radarParamsSchema.safeParse({
        month: req.params.month,
        nation: req.params.nation,
      });

      if (!parseResult.success) {
        return res.status(400).json({ error: "Invalid parameters", details: parseResult.error.errors });
      }

      const month = parseResult.data.month || getDefaultMonth();
      const nation = (parseResult.data.nation || "domestic") as Nation;

      const models = await storage.getRadarModels(month, nation);
      res.json(models);
    } catch (error) {
      console.error("Error fetching radar models:", error);
      res.status(500).json({ error: "Failed to fetch radar data" });
    }
  });

  app.get("/api/radar/summary/:month/:nation", async (req, res) => {
    try {
      const parseResult = radarParamsSchema.safeParse({
        month: req.params.month,
        nation: req.params.nation,
      });

      if (!parseResult.success) {
        return res.status(400).json({ error: "Invalid parameters", details: parseResult.error.errors });
      }

      const month = parseResult.data.month || getDefaultMonth();
      const nation = (parseResult.data.nation || "domestic") as Nation;

      const summary = await storage.getRadarSummary(month, nation);
      if (!summary) {
        return res.status(404).json({ error: "Summary not found" });
      }
      res.json(summary);
    } catch (error) {
      console.error("Error fetching radar summary:", error);
      res.status(500).json({ error: "Failed to fetch radar summary" });
    }
  });

  app.get("/api/radar/months", async (_req, res) => {
    try {
      const months: string[] = [];
      const now = new Date();
      for (let i = 1; i <= 12; i++) {
        const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, "0");
        months.push(`${year}-${month}-00`);
      }
      res.json(months);
    } catch (error) {
      console.error("Error fetching available months:", error);
      res.status(500).json({ error: "Failed to fetch available months" });
    }
  });

  return httpServer;
}
