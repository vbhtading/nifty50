'use client';

import { Header } from "@/components/layout/header";
import { StockTable } from "@/components/dashboard/stock-table";
import { AnalysisSummary } from "@/components/dashboard/analysis-summary";
import { useEffect, useState } from "react";
import { StockData, getStockData } from "@/ai/flows/stock-data";
import { Skeleton } from "@/components/ui/skeleton";
import { StrongMomentumStocks } from "@/components/dashboard/strong-momentum-stocks";
import { MonthlyMomentumStocks } from "@/components/dashboard/monthly-momentum-stocks";
import { DashboardSkeleton } from "@/components/dashboard/dashboard-skeleton";

export default function Home() {
  const [data, setData] = useState<StockData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        const stockData = await getStockData();
        setData(stockData);
      } catch (error) {
        console.error("Error fetching stock data:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  return (
    <>
      <Header />
      <main className="container max-w-screen-2xl mx-auto py-8 px-4">
        <div className="space-y-2 mb-8">
          <h1 className="text-3xl font-bold tracking-tight text-foreground">
            Stock Dashboard
          </h1>
          <p className="text-muted-foreground">
            A high-level overview of Nifty 50 stocks based on key technical indicators.
          </p>
        </div>
        {loading ? (
          <DashboardSkeleton />
        ) : (
          <div className="space-y-8">
            <AnalysisSummary data={data} />
            <StrongMomentumStocks data={data} />
            <MonthlyMomentumStocks data={data} />
            <StockTable data={data} />
          </div>
        )}
      </main>
    </>
  );
}
