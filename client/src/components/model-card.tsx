import { ExternalLink, TrendingUp, TrendingDown, Minus } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { RadarModel } from "@shared/schema";

interface ModelCardProps {
  model: RadarModel;
  rank: number;
}

function formatNumber(num: number): string {
  return num.toLocaleString();
}

function formatPercent(num: number): string {
  const formatted = (num * 100).toFixed(1);
  return num > 0 ? `+${formatted}%` : `${formatted}%`;
}

function formatDelta(num: number): string {
  return num > 0 ? `+${formatNumber(num)}` : formatNumber(num);
}

export function ModelCard({ model, rank }: ModelCardProps) {
  const isPositive = model.momAbs > 0;
  const isNeutral = model.momAbs === 0;
  const rankUp = model.rankChange > 0;
  const rankDown = model.rankChange < 0;

  return (
    <Card
      className="hover-elevate active-elevate-2 transition-all duration-200"
      data-testid={`card-model-${model.id}`}
    >
      <CardContent className="p-4">
        <div className="flex items-start justify-between gap-2 mb-3">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <Badge variant="secondary" className="text-xs font-medium" data-testid={`badge-rank-${model.id}`}>
                #{rank}
              </Badge>
              {model.prevSales === 0 && (
                <Badge variant="outline" className="text-xs" data-testid={`badge-new-${model.id}`}>
                  신규
                </Badge>
              )}
            </div>
            <h3 className="font-semibold text-lg truncate" title={model.modelName} data-testid={`text-model-name-${model.id}`}>
              {model.modelName}
            </h3>
            <p className="text-sm text-muted-foreground truncate" data-testid={`text-brand-${model.id}`}>
              {model.brand}
            </p>
          </div>
          <div className="text-right shrink-0">
            <div className="text-2xl font-bold tabular-nums" data-testid={`text-sales-${model.id}`}>
              {formatNumber(model.sales)}
            </div>
            <div className="text-xs text-muted-foreground" data-testid={`text-sales-unit-${model.id}`}>대</div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 mb-4">
          <div className="text-center p-2 rounded-md bg-muted/50">
            <div className="flex items-center justify-center gap-1 mb-1">
              {isPositive ? (
                <TrendingUp className="h-3 w-3 text-green-600 dark:text-green-400" />
              ) : isNeutral ? (
                <Minus className="h-3 w-3 text-muted-foreground" />
              ) : (
                <TrendingDown className="h-3 w-3 text-red-500 dark:text-red-400" />
              )}
            </div>
            <div
              className={`text-sm font-semibold tabular-nums ${
                isPositive
                  ? "text-green-600 dark:text-green-400"
                  : isNeutral
                  ? "text-muted-foreground"
                  : "text-red-500 dark:text-red-400"
              }`}
              data-testid={`text-mom-abs-${model.id}`}
            >
              {formatDelta(model.momAbs)}
            </div>
            <div className="text-xs text-muted-foreground mt-0.5" data-testid={`label-mom-abs-${model.id}`}>전월대비</div>
          </div>

          <div className="text-center p-2 rounded-md bg-muted/50">
            <div className="flex items-center justify-center gap-1 mb-1">
              {isPositive ? (
                <TrendingUp className="h-3 w-3 text-green-600 dark:text-green-400" />
              ) : isNeutral ? (
                <Minus className="h-3 w-3 text-muted-foreground" />
              ) : (
                <TrendingDown className="h-3 w-3 text-red-500 dark:text-red-400" />
              )}
            </div>
            <div
              className={`text-sm font-semibold tabular-nums ${
                isPositive
                  ? "text-green-600 dark:text-green-400"
                  : isNeutral
                  ? "text-muted-foreground"
                  : "text-red-500 dark:text-red-400"
              }`}
              data-testid={`text-mom-pct-${model.id}`}
            >
              {formatPercent(model.momPct)}
            </div>
            <div className="text-xs text-muted-foreground mt-0.5" data-testid={`label-mom-pct-${model.id}`}>증감률</div>
          </div>

          <div className="text-center p-2 rounded-md bg-muted/50">
            <div className="flex items-center justify-center gap-1 mb-1">
              {rankUp ? (
                <TrendingUp className="h-3 w-3 text-green-600 dark:text-green-400" />
              ) : rankDown ? (
                <TrendingDown className="h-3 w-3 text-red-500 dark:text-red-400" />
              ) : (
                <Minus className="h-3 w-3 text-muted-foreground" />
              )}
            </div>
            <div
              className={`text-sm font-semibold tabular-nums ${
                rankUp
                  ? "text-green-600 dark:text-green-400"
                  : rankDown
                  ? "text-red-500 dark:text-red-400"
                  : "text-muted-foreground"
              }`}
              data-testid={`text-rank-change-${model.id}`}
            >
              {rankUp ? `+${model.rankChange}` : model.rankChange === 0 ? "-" : model.rankChange}
            </div>
            <div className="text-xs text-muted-foreground mt-0.5" data-testid={`label-rank-change-${model.id}`}>랭크 변화</div>
          </div>
        </div>

        <Button
          variant="outline"
          size="sm"
          className="w-full"
          asChild
          data-testid={`button-danawa-${model.id}`}
        >
          <a
            href={model.danawaUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            다나와 원문 보기
            <ExternalLink className="h-3 w-3 ml-1" />
          </a>
        </Button>
      </CardContent>
    </Card>
  );
}
