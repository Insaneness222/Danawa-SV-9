import { TrendingUp, BarChart3, Trophy, Hash } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import type { RadarSummary } from "@shared/schema";

interface SummaryStatsProps {
  summary: RadarSummary | undefined;
  isLoading: boolean;
  filteredCount: number;
}

export function SummaryStats({ summary, isLoading, filteredCount }: SummaryStatsProps) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 py-4" data-testid="status-summary-loading">
        {Array.from({ length: 4 }).map((_, i) => (
          <Card key={i}>
            <CardContent className="p-4">
              <Skeleton className="h-4 w-20 mb-2" />
              <Skeleton className="h-8 w-16" />
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  const stats = [
    {
      id: "rising-models",
      label: "급상승 모델",
      value: summary?.totalRisingModels ?? 0,
      suffix: "개",
      icon: TrendingUp,
    },
    {
      id: "avg-increase",
      label: "평균 증가율",
      value: summary?.averageIncrease ?? 0,
      suffix: "%",
      icon: BarChart3,
      format: (v: number) => v.toFixed(1),
    },
    {
      id: "top-gainer",
      label: "최다 상승",
      value: summary?.topGainer ?? "-",
      suffix: "",
      icon: Trophy,
      subValue: summary?.topGainerIncrease
        ? `+${summary.topGainerIncrease.toLocaleString()}대`
        : undefined,
    },
    {
      id: "filter-results",
      label: "필터 결과",
      value: filteredCount,
      suffix: "개",
      icon: Hash,
    },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 py-4" data-testid="summary-stats">
      {stats.map((stat) => (
        <Card key={stat.id} className="hover-elevate" data-testid={`card-stat-${stat.id}`}>
          <CardContent className="p-4">
            <div className="flex items-center gap-2 text-muted-foreground mb-1">
              <stat.icon className="h-4 w-4" />
              <span className="text-xs font-medium uppercase tracking-wide" data-testid={`text-stat-label-${stat.id}`}>
                {stat.label}
              </span>
            </div>
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-bold tabular-nums" data-testid={`text-stat-value-${stat.id}`}>
                {stat.format
                  ? stat.format(stat.value as number)
                  : typeof stat.value === "number"
                  ? stat.value.toLocaleString()
                  : stat.value}
              </span>
              {stat.suffix && (
                <span className="text-sm text-muted-foreground" data-testid={`text-stat-suffix-${stat.id}`}>
                  {stat.suffix}
                </span>
              )}
            </div>
            {stat.subValue && (
              <div className="text-xs text-green-600 dark:text-green-400 mt-1" data-testid={`text-stat-sub-${stat.id}`}>
                {stat.subValue}
              </div>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
