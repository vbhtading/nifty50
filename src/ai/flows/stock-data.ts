'use server';

import { ai } from '@/ai/genkit';
import { z } from 'zod';

const nifty50Symbols = [
  'ADANIENT', 'ADANIPORTS', 'APOLLOHOSP', 'ASIANPAINT', 'AXISBANK', 
  'BAJAJ-AUTO', 'BAJFINANCE', 'BAJAJFINSV', 'BPCL', 'BHARTIARTL', 
  'BRITANNIA', 'CIPLA', 'COALINDIA', 'DIVISLAB', 'DRREDDY', 'EICHERMOT', 
  'GRASIM', 'HCLTECH', 'HDFCBANK', 'HDFCLIFE', 'HEROMOTOCO', 'HINDALCO', 
  'HINDUNILVR', 'ICICIBANK', 'ITC', 'INDUSINDBK', 'INFY', 'JSWSTEEL', 
  'KOTAKBANK', 'LTIM', 'LT', 'M&M', 'MARUTI', 'NTPC', 'NESTLEIND', 'ONGC', 
  'POWERGRID', 'RELIANCE', 'SBILIFE', 'SBIN', 'SHRIRAMFIN', 'SUNPHARMA', 
  'TCS', 'TATACONSUM', 'TATAMOTORS', 'TATASTEEL', 'TECHM', 'TITAN', 
  'ULTRACEMCO', 'WIPRO'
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
    const generate = await ai.generate({
      prompt: `Generate mock stock data for the following Nifty 50 symbols: ${nifty50Symbols.join(', ')}.
      For each stock, provide the following information:
      - symbol: The stock symbol.
      - name: The full company name.
      - price: A realistic current price in INR.
      - change: A realistic price change for the day.
      - changePercentage: A realistic percentage change for the day.
      - indicators: A set of boolean values for the following technical indicators: weeklyRsi, monthlyRsi, weeklySupertrend, monthlySupertrend, ema50, weeklyBollinger, monthlyBollinger. The values should be varied to create a realistic-looking dashboard.

      Ensure the output is a valid JSON array of objects, where each object conforms to the provided schema.
      Do not include any other text or explanations in the output.
      `,
      output: {
        format: 'json',
        schema: StockDataResponseSchema,
      },
      model: 'googleai/gemini-2.5-flash',
    });

    const response = generate.output();
    if (!response) {
      throw new Error('Failed to generate stock data');
    }
    return response;
  }
);

export async function getStockData(): Promise<StockData[]> {
  return await stockDataFlow();
}
