import { useState, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { Header } from "@/components/header";
import { SummaryStats } from "@/components/summary-stats";
import { FilterPanel } from "@/components/filter-panel";
import { ModelGrid } from "@/components/model-grid";
import { Footer } from "@/components/footer";
import { ModelCardSkeleton } from "@/components/model-card-skeleton";
import type { RadarModel, RadarSummary, Nation } from "@shared/schema";

function getDefaultMonth(): string {
  const now = new Date();
  const prevMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);
  const year = prevMonth.getFullYear();
  const month = String(prevMonth.getMonth() + 1).padStart(2, "0");
  return `${year}-${month}-00`;
}

export default function Dashboard() {
  const [selectedMonth, setSelectedMonth] = useState(getDefaultMonth());
  const [selectedNation, setSelectedNation] = useState<Nation>("domestic");
  const [minSales, setMinSales] = useState(300);
  const [excludeNewEntries, setExcludeNewEntries] = useState(false);

  const { data: models, isLoading: modelsLoading, error: modelsError } = useQuery<RadarModel[]>({
    queryKey: ["/api/radar", selectedMonth, selectedNation],
  });

  const { data: summary, isLoading: summaryLoading } = useQuery<RadarSummary>({
    queryKey: ["/api/radar/summary", selectedMonth, selectedNation],
  });

  const filteredModels = useMemo(() => {
    if (!models) return [];
    return models.filter((model) => {
      if (model.sales < minSales) return false;
      if (excludeNewEntries && model.prevSales === 0) return false;
      return true;
    });
  }, [models, minSales, excludeNewEntries]);

  const availableMonths = useMemo(() => {
    const months: string[] = [];
    const now = new Date();
    for (let i = 1; i <= 12; i++) {
      const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const year = date.getFullYear();
      const month = String(date.getMonth() + 1).padStart(2, "0");
      months.push(`${year}-${month}-00`);
    }
    return months;
  }, []);

  return (
    <div className="min-h-screen bg-background flex flex-col" data-testid="page-dashboard">
      <Header
        selectedMonth={selectedMonth}
        selectedNation={selectedNation}
        availableMonths={availableMonths}
        onMonthChange={setSelectedMonth}
        onNationChange={setSelectedNation}
      />

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 md:px-6 py-6">
        <SummaryStats
          summary={summary}
          isLoading={summaryLoading}
          filteredCount={filteredModels.length}
        />

        <FilterPanel
          minSales={minSales}
          excludeNewEntries={excludeNewEntries}
          onMinSalesChange={setMinSales}
          onExcludeNewEntriesChange={setExcludeNewEntries}
        />

        {modelsError ? (
          <div className="py-12 text-center" data-testid="status-error">
            <div className="text-muted-foreground mb-4" data-testid="text-error-message">
              데이터를 불러오는 중 오류가 발생했습니다.
            </div>
            <button
              onClick={() => window.location.reload()}
              className="text-primary hover:underline"
              data-testid="button-retry"
            >
              다시 시도
            </button>
          </div>
        ) : modelsLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 py-6" data-testid="status-loading">
            {Array.from({ length: 9 }).map((_, i) => (
              <ModelCardSkeleton key={i} />
            ))}
          </div>
        ) : filteredModels.length === 0 ? (
          <div className="py-12 text-center" data-testid="status-empty">
            <div className="text-muted-foreground" data-testid="text-empty-message">
              조건에 맞는 모델이 없습니다.
            </div>
            <p className="text-sm text-muted-foreground mt-2" data-testid="text-empty-hint">
              필터 조건을 완화해 보세요.
            </p>
          </div>
        ) : (
          <ModelGrid models={filteredModels} />
        )}
      </main>

      <Footer
        month={selectedMonth}
        nation={selectedNation}
        updatedAt={summary?.updatedAt}
      />
    </div>
  );
}
