import type { Nation } from "@shared/schema";

interface FooterProps {
  month: string;
  nation: Nation;
  updatedAt?: string;
}

function formatMonthDisplay(month: string): string {
  const [year, m] = month.split("-");
  return `${year}년 ${parseInt(m)}월`;
}

function formatNationDisplay(nation: Nation): string {
  return nation === "domestic" ? "국산" : "수입";
}

export function Footer({ month, nation, updatedAt }: FooterProps) {
  return (
    <footer className="border-t bg-muted/30 py-6" data-testid="footer">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-sm text-muted-foreground">
          <div>
            <p data-testid="text-data-source">
              데이터 출처:{" "}
              <a
                href="https://auto.danawa.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
                data-testid="link-danawa"
              >
                다나와 자동차
              </a>
            </p>
            <p className="text-xs mt-1" data-testid="text-current-filter">
              {formatMonthDisplay(month)} {formatNationDisplay(nation)} 판매실적 기준
            </p>
          </div>
          <div className="text-right">
            {updatedAt && (
              <p className="text-xs" data-testid="text-updated-at">
                마지막 업데이트: {new Date(updatedAt).toLocaleDateString("ko-KR")}
              </p>
            )}
            <p className="text-xs mt-1" data-testid="text-disclaimer">
              본 서비스는 파생 지표만 제공하며, 원문 데이터는 다나와 링크를 통해 확인하세요.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
