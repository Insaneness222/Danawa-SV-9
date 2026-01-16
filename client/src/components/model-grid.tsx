import { ModelCard } from "@/components/model-card";
import type { RadarModel } from "@shared/schema";

interface ModelGridProps {
  models: RadarModel[];
}

export function ModelGrid({ models }: ModelGridProps) {
  return (
    <div className="py-6" data-testid="model-grid">
      <div className="flex items-center justify-between mb-4 gap-2 flex-wrap">
        <h2 className="text-lg font-semibold" data-testid="text-grid-title">
          급상승 모델 Top {Math.min(models.length, 20)}
        </h2>
        <span className="text-sm text-muted-foreground" data-testid="text-sort-info">
          점수 기준 정렬
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {models.slice(0, 20).map((model, index) => (
          <ModelCard
            key={model.id}
            model={model}
            rank={index + 1}
          />
        ))}
      </div>
    </div>
  );
}
