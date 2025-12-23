import { useMemo } from "react";
import { type StockData } from "@/ai/flows/stock-data";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

type MonthlyMomentumStocksProps = {
  data: StockData[];
};

export function MonthlyMomentumStocks({ data }: MonthlyMomentumStocksProps) {
  const strongStocks = useMemo(() => {
    return data.filter(
      (stock) =>
        stock.indicators.monthlyRsi &&
        stock.indicators.monthlySupertrend
    );
  }, [data]);

  if (strongStocks.length === 0) {
    return null;
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Monthly Momentum Stocks</CardTitle>
        <CardDescription>
          Stocks with Monthly RSI &gt; 50 and a bullish Monthly Supertrend.
          Found {strongStocks.length} out of {data.length} stocks.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-wrap gap-2">
          {strongStocks.map((stock) => (
            <Badge key={stock.symbol} variant="secondary" className="font-mono">
              {stock.symbol}
            </Badge>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
