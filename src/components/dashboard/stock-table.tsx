import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { nifty50Data, type StockData } from "@/lib/data";
import { StatusIndicator } from "./status-indicator";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const indicatorHeaders = [
  { key: "weeklyRsi", label: "W RSI", tooltip: "Weekly RSI > 50" },
  { key: "monthlyRsi", label: "M RSI", tooltip: "Monthly RSI > 50" },
  { key: "weeklySupertrend", label: "W ST", tooltip: "Price > Weekly Supertrend" },
  { key: "monthlySupertrend", label: "M ST", tooltip: "Price > Monthly Supertrend" },
  { key: "ema50", label: "50 EMA", tooltip: "Price > 50 Day EMA" },
  { key: "weeklyBollinger", label: "W BB", tooltip: "Price > Weekly Upper Bollinger Band" },
  { key: "monthlyBollinger", label: "M BB", tooltip: "Price > Monthly Upper Bollinger Band" },
];

export function StockTable() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Nifty 50 Analysis</CardTitle>
        <CardDescription>
          Technical indicator status for Nifty 50 constituent stocks.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <TooltipProvider>
          <div className="w-full overflow-auto">
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-card">
                  <TableHead className="sticky left-0 bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/60">Stock</TableHead>
                  <TableHead className="text-right">Price</TableHead>
                  <TableHead className="text-right">Change</TableHead>
                  {indicatorHeaders.map((header) => (
                    <TableHead key={header.key} className="text-center">
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <span className="cursor-help border-b border-dashed border-muted-foreground">
                            {header.label}
                          </span>
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>{header.tooltip}</p>
                        </TooltipContent>
                      </Tooltip>
                    </TableHead>
                  ))}
                </TableRow>
              </TableHeader>
              <TableBody>
                {nifty50Data.map((stock) => (
                  <TableRow key={stock.symbol} className="hover:bg-muted/50">
                    <TableCell className="font-medium sticky left-0 bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/60">
                      <div className="flex flex-col">
                        <span className="font-bold">{stock.symbol}</span>
                        <span className="text-xs text-muted-foreground truncate max-w-32">
                          {stock.name}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="text-right font-mono">
                      ₹{stock.price.toFixed(2)}
                    </TableCell>
                    <TableCell className="text-right">
                      <Badge
                        variant="outline"
                        className={cn(
                          "min-w-[7rem] justify-end",
                          stock.change > 0
                            ? "text-accent border-accent"
                            : "text-destructive border-destructive"
                        )}
                      >
                        {stock.change > 0 ? "▲" : "▼"}
                        {Math.abs(stock.change).toFixed(2)} ({stock.changePercentage.toFixed(2)}%)
                      </Badge>
                    </TableCell>
                    {indicatorHeaders.map((header) => (
                      <TableCell key={header.key} className="text-center">
                        <div className="flex justify-center">
                          <StatusIndicator
                            isAbove={stock.indicators[header.key as keyof StockData['indicators']]}
                          />
                        </div>
                      </TableCell>
                    ))}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </TooltipProvider>
      </CardContent>
    </Card>
  );
}
