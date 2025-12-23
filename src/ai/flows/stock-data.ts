'use server';

import { ai } from '@/ai/genkit';
import { z } from 'zod';
import yahooFinance from 'yahoo-finance2';

const nifty50Symbols = [
  'ADANIENT.NS', 'ADANIPORTS.NS', 'APOLLOHOSP.NS', 'ASIANPAINT.NS', 'AXISBANK.NS', 
  'BAJAJ-AUTO.NS', 'BAJFINANCE.NS', 'BAJAJFINSV.NS', 'BPCL.NS', 'BHARTIARTL.NS', 
  'BRITANNIA.NS', 'CIPLA.NS', 'COALINDIA.NS', 'DIVISLAB.NS', 'DRREDDY.NS', 'EICHERMOT.NS', 
  'GRASIM.NS', 'HCLTECH.NS', 'HDFCBA.NS', 'HDFCLIFE.NS', 'HEROMOTOCO.NS', 'HINDALCO.NS', 
  'HINDUNILVR.NS', 'ICICIBANK.NS', 'ITC.NS', 'INDUSINDBK.NS', 'INFY.NS', 'JSWSTEEL.NS', 
  'KOTAKBANK.NS', 'LTIM.NS', 'LT.NS', 'M&M.NS', 'MARUTI.NS', 'NTPC.NS', 'NESTLEIND.NS', 'ONGC.NS', 
  'POWERGRID.NS', 'RELIANCE.NS', 'SBILIFE.NS', 'SBIN.NS', 'SHRIRAMFIN.NS', 'SUNPHARMA.NS', 
  'TCS.NS', 'TATACONSUM.NS', 'TATAMOTORS.NS', 'TATASTEEL.NS', 'TECHM.NS', 'TITAN.NS', 
  'ULTRACEMCO.NS', 'WIPRO.NS'
];

const StockDataSchema = z.object({
  symbol: z.string(),
  name: z.string(),
  price: z.number(),
  change: z.number(),
  changePercentage: z.number(),
  indicators: z.object({
    weeklyRsi: z.boolean(),
    monthlyRsi: z.boolean(),
    weeklySupertrend: z.boolean(),
    monthlySupertrend: z.boolean(),
    ema50: z.boolean(),
    weeklyBollinger: z.boolean(),
    monthlyBollinger: z.boolean(),
  }),
});

export type StockData = z.infer<typeof StockDataSchema>;

const StockDataResponseSchema = z.array(StockDataSchema);

const stockDataFlow = ai.defineFlow(
  {
    name: 'stockDataFlow',
    inputSchema: z.void(),
    outputSchema: StockDataResponseSchema,
  },
  async () => {
    const quotes = await yahooFinance.quote(nifty50Symbols);
    
    const stockData = quotes.map((quote) => {
      return {
        symbol: quote.symbol.replace('.NS', ''),
        name: quote.longName || quote.shortName || quote.symbol,
        price: quote.regularMarketPrice ?? 0,
        change: quote.regularMarketChange ?? 0,
        changePercentage: quote.regularMarketChangePercent ?? 0,
        // Indicator data remains mocked for now
        indicators: {
          weeklyRsi: Math.random() > 0.5,
          monthlyRsi: Math.random() > 0.5,
          weeklySupertrend: Math.random() > 0.5,
          monthlySupertrend: Math.random() > 0.5,
          ema50: Math.random() > 0.5,
          weeklyBollinger: Math.random() > 0.5,
          monthlyBollinger: Math.random() > 0.5,
        },
      };
    });

    return stockData;
  }
);

export async function getStockData(): Promise<StockData[]> {
  return await stockDataFlow();
}
