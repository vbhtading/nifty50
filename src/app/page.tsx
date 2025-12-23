import { Header } from "@/components/layout/header";
import { StockTable } from "@/components/dashboard/stock-table";
import { AnalysisSummary } from "@/components/dashboard/analysis-summary";

export default function Home() {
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
        <AnalysisSummary />
        <StockTable />
      </main>
    </>
  );
}
