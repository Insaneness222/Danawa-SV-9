import { Filter, RotateCcw } from "lucide-react";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

interface FilterPanelProps {
  minSales: number;
  excludeNewEntries: boolean;
  onMinSalesChange: (value: number) => void;
  onExcludeNewEntriesChange: (value: boolean) => void;
}

export function FilterPanel({
  minSales,
  excludeNewEntries,
  onMinSalesChange,
  onExcludeNewEntriesChange,
}: FilterPanelProps) {
  const handleReset = () => {
    onMinSalesChange(300);
    onExcludeNewEntriesChange(false);
  };

  return (
    <div className="py-4 border-b" data-testid="filter-panel">
      <div className="flex items-center gap-2 mb-4">
        <Filter className="h-4 w-4 text-muted-foreground" />
        <span className="text-sm font-medium" data-testid="text-filter-title">필터</span>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center gap-6">
        <div className="flex-1 max-w-md">
          <div className="flex items-center justify-between mb-2">
            <Label htmlFor="min-sales" className="text-sm text-muted-foreground" data-testid="label-min-sales">
              최소 판매량
            </Label>
            <span className="text-sm font-medium tabular-nums" data-testid="text-min-sales-value">
              {minSales.toLocaleString()}대 이상
            </span>
          </div>
          <Slider
            id="min-sales"
            min={0}
            max={2000}
            step={100}
            value={[minSales]}
            onValueChange={([value]) => onMinSalesChange(value)}
            className="w-full"
            data-testid="slider-min-sales"
          />
        </div>

        <div className="flex items-center gap-2">
          <Checkbox
            id="exclude-new"
            checked={excludeNewEntries}
            onCheckedChange={(checked) =>
              onExcludeNewEntriesChange(checked === true)
            }
            data-testid="checkbox-exclude-new"
          />
          <Label
            htmlFor="exclude-new"
            className="text-sm text-muted-foreground cursor-pointer"
            data-testid="label-exclude-new"
          >
            신규 진입 제외 (전월 판매=0)
          </Label>
        </div>

        <Button
          variant="ghost"
          size="sm"
          onClick={handleReset}
          className="text-muted-foreground"
          data-testid="button-reset-filters"
        >
          <RotateCcw className="h-4 w-4 mr-1" />
          초기화
        </Button>
      </div>
    </div>
  );
}
