import { type StockData } from "@/ai/flows/stock-data";
import { indicatorHeaders } from "@/lib/indicators";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type AnalysisResult = {
  label: string;
  count: number;
  total: number;
};

type AnalysisSummaryProps = {
  data: StockData[];
};

export function AnalysisSummary({ data }: AnalysisSummaryProps) {
  const totalStocks = data.length;

  const analysis: AnalysisResult[] = indicatorHeaders.map((indicator) => {
    const count = data.filter(
      (stock) => stock.indicators[indicator.key as keyof StockData["indicators"]]
    ).length;
    return {
      label: indicator.label,
      count,
      total: totalStocks,
    };
  });

  return (
    <Card>
      <CardHeader>
        <CardTitle>Indicator Summary</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4">
          {analysis.map((item) => (
            <div
              key={item.label}
              className="p-4 rounded-lg bg-card border flex flex-col items-center justify-center text-center"
            >
              <p className="text-sm text-muted-foreground">{item.label}</p>
              <p className="text-2xl font-bold text-foreground">
                {item.count}
                <span className="text-sm font-normal text-muted-foreground">
                  /{item.total}
                </span>
              </p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
