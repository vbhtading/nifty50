import { useMemo } from "react";
import { type StockData } from "@/ai/flows/stock-data";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

type StrongMomentumStocksProps = {
  data: StockData[];
};

export function StrongMomentumStocks({ data }: StrongMomentumStocksProps) {
  const strongStocks = useMemo(() => {
    return data.filter(
      (stock) =>
        stock.indicators.weeklyRsi &&
        stock.indicators.monthlyRsi &&
        stock.indicators.ema50
    );
  }, [data]);

  if (strongStocks.length === 0) {
    return null;
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Strong Momentum Stocks</CardTitle>
        <CardDescription>
          Stocks with Weekly RSI &gt; 50, Monthly RSI &gt; 50, and Price &gt; 50 Day EMA.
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
