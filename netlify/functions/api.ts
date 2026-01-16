import express from "express";
import serverless from "serverless-http";
import { z } from "zod";

const app = express();

app.use(express.json());

type Nation = "domestic" | "export";

interface RadarModel {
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

interface RadarSummary {
  month: string;
  nation: Nation;
  totalRisingModels: number;
  averageIncrease: number;
  topGainer: string;
  topGainerIncrease: number;
  updatedAt: string;
}

const radarParamsSchema = z.object({
  month: z.string().regex(/^\d{4}-\d{2}-00$/).optional(),
  nation: z.enum(["domestic", "export"]).optional(),
});

function getDefaultMonth(): string {
  const now = new Date();
  const prevMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);
  const year = prevMonth.getFullYear();
  const month = String(prevMonth.getMonth() + 1).padStart(2, "0");
  return `${year}-${month}-00`;
}

function generateSampleData(month: string, nation: Nation): { models: RadarModel[], summary: RadarSummary } {
  const domesticModels = [
    { name: "그랜저", brand: "현대" },
    { name: "아반떼", brand: "현대" },
    { name: "쏘나타", brand: "현대" },
    { name: "투싼", brand: "현대" },
    { name: "산타페", brand: "현대" },
    { name: "팰리세이드", brand: "현대" },
    { name: "캐스퍼", brand: "현대" },
    { name: "아이오닉5", brand: "현대" },
    { name: "아이오닉6", brand: "현대" },
    { name: "코나", brand: "현대" },
    { name: "K5", brand: "기아" },
    { name: "K8", brand: "기아" },
    { name: "쏘렌토", brand: "기아" },
    { name: "카니발", brand: "기아" },
    { name: "스포티지", brand: "기아" },
    { name: "셀토스", brand: "기아" },
    { name: "니로", brand: "기아" },
    { name: "EV6", brand: "기아" },
    { name: "EV9", brand: "기아" },
    { name: "모닝", brand: "기아" },
    { name: "G80", brand: "제네시스" },
    { name: "G90", brand: "제네시스" },
    { name: "GV70", brand: "제네시스" },
    { name: "GV80", brand: "제네시스" },
    { name: "토레스", brand: "쌍용" },
    { name: "QM6", brand: "르노코리아" },
    { name: "트레일블레이저", brand: "쉐보레" },
  ];

  const importModels = [
    { name: "E-클래스", brand: "벤츠" },
    { name: "S-클래스", brand: "벤츠" },
    { name: "C-클래스", brand: "벤츠" },
    { name: "GLC", brand: "벤츠" },
    { name: "GLE", brand: "벤츠" },
    { name: "A-클래스", brand: "벤츠" },
    { name: "3시리즈", brand: "BMW" },
    { name: "5시리즈", brand: "BMW" },
    { name: "7시리즈", brand: "BMW" },
    { name: "X3", brand: "BMW" },
    { name: "X5", brand: "BMW" },
    { name: "iX", brand: "BMW" },
    { name: "A4", brand: "아우디" },
    { name: "A6", brand: "아우디" },
    { name: "Q5", brand: "아우디" },
    { name: "티구안", brand: "폭스바겐" },
    { name: "골프", brand: "폭스바겐" },
    { name: "XC60", brand: "볼보" },
    { name: "XC90", brand: "볼보" },
    { name: "ES", brand: "렉서스" },
    { name: "카이엔", brand: "포르쉐" },
    { name: "모델Y", brand: "테슬라" },
    { name: "모델3", brand: "테슬라" },
    { name: "캠리", brand: "토요타" },
    { name: "쿠퍼", brand: "미니" },
  ];

  const modelList = nation === "domestic" ? domesticModels : importModels;
  
  const seededRandom = (seed: number) => {
    const x = Math.sin(seed) * 10000;
    return x - Math.floor(x);
  };
  
  const seedBase = month.split('-').reduce((a, b) => a + parseInt(b || '0'), 0) + (nation === "domestic" ? 1000 : 2000);
  
  const models: RadarModel[] = modelList.map((m, index) => {
    const seed = seedBase + index;
    const baseSales = Math.floor(seededRandom(seed) * 5000) + 500;
    const prevSales = seededRandom(seed + 1) > 0.1 ? Math.floor(baseSales * (0.5 + seededRandom(seed + 2) * 0.8)) : 0;
    const sales = baseSales;
    const momAbs = sales - prevSales;
    const momPct = prevSales > 0 ? momAbs / prevSales : Math.min(momAbs / 100, 5);
    
    const prevRank = seededRandom(seed + 3) > 0.1 ? Math.floor(seededRandom(seed + 4) * modelList.length) + 1 : null;
    const rank = index + 1;
    const rankChange = prevRank ? prevRank - rank : 0;

    return {
      id: `${month}-${nation}-${index}`,
      month,
      nation,
      rank,
      prevRank,
      modelName: m.name,
      brand: m.brand,
      sales,
      prevSales,
      momAbs,
      momPct,
      rankChange,
      score: 0,
      danawaUrl: `https://auto.danawa.com/auto/?Month=${month}&Nation=${nation === "domestic" ? "domestic" : "export"}&Tab=Model&Work=record`,
    };
  });

  const risingModels = models.filter(m => m.momAbs > 0 && m.sales >= 300);
  
  risingModels.forEach(model => {
    const momAbsValues = risingModels.map(m => m.momAbs);
    const momPctValues = risingModels.map(m => m.momPct);
    const rankChangeValues = risingModels.map(m => m.rankChange);

    const zScore = (value: number, values: number[]) => {
      const mean = values.reduce((a, b) => a + b, 0) / values.length;
      const std = Math.sqrt(values.reduce((a, b) => a + Math.pow(b - mean, 2), 0) / values.length) || 1;
      return (value - mean) / std;
    };

    model.score = 
      0.55 * zScore(model.momAbs, momAbsValues) +
      0.35 * zScore(Math.min(model.momPct, 5), momPctValues) +
      0.10 * zScore(model.rankChange, rankChangeValues);
  });

  const sortedModels = [...models].sort((a, b) => b.score - a.score);
  sortedModels.forEach((m, i) => m.rank = i + 1);

  const topGainer = sortedModels[0];
  const avgIncrease = risingModels.length > 0 
    ? risingModels.reduce((sum, m) => sum + m.momPct, 0) / risingModels.length * 100
    : 0;

  const summary: RadarSummary = {
    month,
    nation,
    totalRisingModels: risingModels.length,
    averageIncrease: avgIncrease,
    topGainer: topGainer?.modelName ?? "-",
    topGainerIncrease: topGainer?.momAbs ?? 0,
    updatedAt: new Date().toISOString(),
  };

  return { models: sortedModels, summary };
}

const router = express.Router();

router.get("/radar/:month/:nation", async (req, res) => {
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

    const { models } = generateSampleData(month, nation);
    res.json(models);
  } catch (error) {
    console.error("Error fetching radar models:", error);
    res.status(500).json({ error: "Failed to fetch radar data" });
  }
});

router.get("/radar/summary/:month/:nation", async (req, res) => {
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

    const { summary } = generateSampleData(month, nation);
    res.json(summary);
  } catch (error) {
    console.error("Error fetching radar summary:", error);
    res.status(500).json({ error: "Failed to fetch radar summary" });
  }
});

router.get("/radar/months", async (_req, res) => {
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

app.use("/api", router);
app.use("/.netlify/functions/api", router);

export const handler = serverless(app);
