import { Car, Sun, Moon } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useTheme } from "@/components/theme-provider";
import type { Nation } from "@shared/schema";

interface HeaderProps {
  selectedMonth: string;
  selectedNation: Nation;
  availableMonths: string[];
  onMonthChange: (month: string) => void;
  onNationChange: (nation: Nation) => void;
}

function formatMonthDisplay(month: string): string {
  const [year, m] = month.split("-");
  return `${year}년 ${parseInt(m)}월`;
}

export function Header({
  selectedMonth,
  selectedNation,
  availableMonths,
  onMonthChange,
  onNationChange,
}: HeaderProps) {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between h-16 gap-4 flex-wrap">
          <div className="flex items-center gap-2">
            <Car className="h-6 w-6 text-primary" />
            <h1 className="text-xl font-semibold tracking-tight" data-testid="text-app-title">
              판매 레이더
            </h1>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <Select value={selectedMonth} onValueChange={onMonthChange}>
              <SelectTrigger
                className="w-[140px]"
                data-testid="select-month"
              >
                <SelectValue placeholder="월 선택" />
              </SelectTrigger>
              <SelectContent>
                {availableMonths.map((month) => (
                  <SelectItem key={month} value={month} data-testid={`select-item-month-${month}`}>
                    {formatMonthDisplay(month)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <div className="flex bg-muted rounded-md p-1">
              <Button
                variant={selectedNation === "domestic" ? "default" : "ghost"}
                size="sm"
                onClick={() => onNationChange("domestic")}
                data-testid="button-nation-domestic"
              >
                국산
              </Button>
              <Button
                variant={selectedNation === "export" ? "default" : "ghost"}
                size="sm"
                onClick={() => onNationChange("export")}
                data-testid="button-nation-export"
              >
                수입
              </Button>
            </div>

            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              data-testid="button-theme-toggle"
              aria-label={theme === "light" ? "다크 모드로 전환" : "라이트 모드로 전환"}
            >
              {theme === "light" ? (
                <Moon className="h-5 w-5" />
              ) : (
                <Sun className="h-5 w-5" />
              )}
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
