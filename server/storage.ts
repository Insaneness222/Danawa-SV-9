import { type User, type InsertUser, type RadarModel, type RadarSummary, type Nation } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  getRadarModels(month: string, nation: Nation): Promise<RadarModel[]>;
  getRadarSummary(month: string, nation: Nation): Promise<RadarSummary | undefined>;
  saveRadarData(models: RadarModel[], summary: RadarSummary): Promise<void>;
}

function generateSampleData(month: string, nation: Nation): { models: RadarModel[], summary: RadarSummary } {
  const domesticBrands = ["현대", "기아", "제네시스", "쌍용", "르노코리아", "쉐보레"];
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

  const importBrands = ["벤츠", "BMW", "아우디", "폭스바겐", "볼보", "렉서스", "포르쉐", "미니", "테슬라", "토요타"];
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
  
  const models: RadarModel[] = modelList.map((m, index) => {
    const baseSales = Math.floor(Math.random() * 5000) + 500;
    const prevSales = Math.random() > 0.1 ? Math.floor(baseSales * (0.5 + Math.random() * 0.8)) : 0;
    const sales = baseSales;
    const momAbs = sales - prevSales;
    const momPct = prevSales > 0 ? momAbs / prevSales : Math.min(momAbs / 100, 5);
    
    const prevRank = Math.random() > 0.1 ? Math.floor(Math.random() * modelList.length) + 1 : null;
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

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private radarModels: Map<string, RadarModel[]>;
  private radarSummaries: Map<string, RadarSummary>;

  constructor() {
    this.users = new Map();
    this.radarModels = new Map();
    this.radarSummaries = new Map();
    
    this.initializeSampleData();
  }

  private initializeSampleData() {
    const now = new Date();
    for (let i = 1; i <= 6; i++) {
      const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const year = date.getFullYear();
      const m = String(date.getMonth() + 1).padStart(2, "0");
      const month = `${year}-${m}-00`;

      const domesticData = generateSampleData(month, "domestic");
      const exportData = generateSampleData(month, "export");

      this.radarModels.set(`${month}-domestic`, domesticData.models);
      this.radarModels.set(`${month}-export`, exportData.models);
      this.radarSummaries.set(`${month}-domestic`, domesticData.summary);
      this.radarSummaries.set(`${month}-export`, exportData.summary);
    }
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

  async getRadarModels(month: string, nation: Nation): Promise<RadarModel[]> {
    const key = `${month}-${nation}`;
    let models = this.radarModels.get(key);
    
    if (!models) {
      const data = generateSampleData(month, nation);
      this.radarModels.set(key, data.models);
      this.radarSummaries.set(key, data.summary);
      models = data.models;
    }
    
    return models;
  }

  async getRadarSummary(month: string, nation: Nation): Promise<RadarSummary | undefined> {
    const key = `${month}-${nation}`;
    let summary = this.radarSummaries.get(key);
    
    if (!summary) {
      const data = generateSampleData(month, nation);
      this.radarModels.set(key, data.models);
      this.radarSummaries.set(key, data.summary);
      summary = data.summary;
    }
    
    return summary;
  }

  async saveRadarData(models: RadarModel[], summary: RadarSummary): Promise<void> {
    if (models.length > 0) {
      const key = `${models[0].month}-${models[0].nation}`;
      this.radarModels.set(key, models);
      this.radarSummaries.set(key, summary);
    }
  }
}

export const storage = new MemStorage();
