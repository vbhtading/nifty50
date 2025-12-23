'use server';

import { ai } from '@/ai/genkit';
import { z } from 'zod';
import yahooFinance from 'yahoo-finance2';
import { RSI, EMA, BollingerBands, ATR } from 'technicalindicators';

const nifty50Symbols = [
  'ADANIENT.NS', 'ADANIPORTS.NS', 'APOLLOHOSP.NS', 'ASIANPAINT.NS', 'AXISBANK.NS', 
  'BAJAJ-AUTO.NS', 'BAJFINANCE.NS', 'BAJAJFINSV.NS', 'BPCL.NS', 'BHARTIARTL.NS', 
  'BRITANNIA.NS', 'CIPLA.NS', 'COALINDIA.NS', 'DIVISLAB.NS', 'DRREDDY.NS', 'EICHERMOT.NS', 
  'GRASIM.NS', 'HCLTECH.NS', 'HDFCBANK.NS', 'HDFCLIFE.NS', 'HEROMOTOCO.NS', 'HINDALCO.NS', 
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
    ema50: z.boolean(),
    weeklyBollinger: z.boolean(),
    monthlyBollinger: z.boolean(),
    dailySupertrend: z.boolean(),
    weeklySupertrend: z.boolean(),
    monthlySupertrend: z.boolean(),
  }),
});

export type StockData = z.infer<typeof StockDataSchema>;

const StockDataResponseSchema = z.array(StockDataSchema);

type HistoricalData = {
  date: Date;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
};

type SupertrendInput = {
    high: number[];
    low: number[];
    close: number[];
    period: number;
    multiplier: number;
};

function calculateSupertrend(input: SupertrendInput) {
    if (input.close.length < input.period) return [];
    
    const atrInput = {
        high: input.high,
        low: input.low,
        close: input.close,
        period: input.period,
    };

    const atrResult = ATR.calculate(atrInput);
    const atr = Array(input.close.length - atrResult.length).fill(0).concat(atrResult);
    
    let finalUpperBand: number[] = [];
    let finalLowerBand: number[] = [];
    let supertrend: boolean[] = [];

    for (let i = 0; i < input.close.length; i++) {
        const high = input.high[i];
        const low = input.low[i];
        const close = input.close[i];
        const prevClose = input.close[i-1] || 0;
        const currentAtr = atr[i] || 0;
        
        const upperBand = (high + low) / 2 + input.multiplier * currentAtr;
        const lowerBand = (high + low) / 2 - input.multiplier * currentAtr;
        
        if (i < input.period) {
            finalUpperBand.push(upperBand);
            finalLowerBand.push(lowerBand);
            supertrend.push(true);
            continue;
        }

        const prevFinalUpperBand = finalUpperBand[i-1];
        const prevFinalLowerBand = finalLowerBand[i-1];

        let newFinalUpperBand = (upperBand < prevFinalUpperBand || prevClose > prevFinalUpperBand) ? upperBand : prevFinalUpperBand;
        finalUpperBand.push(newFinalUpperBand);

        let newFinalLowerBand = (lowerBand > prevFinalLowerBand || prevClose < prevFinalLowerBand) ? lowerBand : prevFinalLowerBand;
        finalLowerBand.push(newFinalLowerBand);
        
        const prevSupertrend = supertrend[i-1];
        let currentSupertrend = prevSupertrend;
        const prevSupertrendValue = prevSupertrend ? prevFinalLowerBand : prevFinalUpperBand;

        if (prevSupertrend && close <= prevSupertrendValue) {
            currentSupertrend = false;
        } else if (!prevSupertrend && close >= prevSupertrendValue) {
            currentSupertrend = true;
        }
        supertrend.push(currentSupertrend);
    }
    
    return supertrend;
}


function resample(data: HistoricalData[], period: 'weekly' | 'monthly'): HistoricalData[] {
  if (!data || data.length === 0) return [];
  
  const resampled: { [key: string]: HistoricalData } = {};
  
  data.forEach(d => {
    const date = new Date(d.date);
    let key: string;
    if (period === 'weekly') {
      const day = date.getUTCDay();
      const firstDayOfWeek = new Date(date);
      firstDayOfWeek.setUTCDate(date.getUTCDate() - day);
      key = firstDayOfWeek.toISOString().split('T')[0];
    } else { // monthly
      key = `${date.getUTCFullYear()}-${(date.getUTCMonth() + 1).toString().padStart(2, '0')}`;
    }

    if (!resampled[key]) {
      resampled[key] = { date: d.date, open: d.open, high: d.high, low: d.low, close: d.close, volume: d.volume };
    } else {
      resampled[key].high = Math.max(resampled[key].high, d.high);
      resampled[key].low = Math.min(resampled[key].low, d.low);
      resampled[key].close = d.close;
      resampled[key].volume += d.volume;
      resampled[key].date = d.date;
    }
  });

  return Object.values(resampled).sort((a, b) => a.date.getTime() - b.date.getTime());
}

async function calculateIndicators(symbol: string, price: number) {
    try {
        const twoYearsAgo = new Date();
        twoYearsAgo.setFullYear(twoYearsAgo.getFullYear() - 2);

        const dailyData = (await yahooFinance.historical(symbol, {
            period1: twoYearsAgo,
            interval: '1d'
        })) as HistoricalData[];
        
        if (dailyData.length < 50) {
            throw new Error("Not enough daily data");
        }

        const weeklyData = resample(dailyData, 'weekly');
        const monthlyData = resample(dailyData, 'monthly');

        const dailyCloses = dailyData.map(d => d.close);
        const weeklyCloses = weeklyData.map(d => d.close);
        const monthlyCloses = monthlyData.map(d => d.close);

        const ema50Result = EMA.calculate({ period: 50, values: dailyCloses });
        const ema50 = ema50Result.length > 0 ? ema50Result[ema50Result.length - 1] < price : false;

        const weeklyRsiResult = weeklyCloses.length > 14 ? RSI.calculate({ period: 14, values: weeklyCloses }) : [];
        const weeklyRsi = weeklyRsiResult.length > 0 ? weeklyRsiResult[weeklyRsiResult.length - 1] > 50 : false;
        
        const monthlyRsiResult = monthlyCloses.length > 14 ? RSI.calculate({ period: 14, values: monthlyCloses }) : [];
        const monthlyRsi = monthlyRsiResult.length > 0 ? monthlyRsiResult[monthlyRsiResult.length - 1] > 50 : false;
        
        const weeklyBBResult = weeklyCloses.length > 20 ? BollingerBands.calculate({ period: 20, values: weeklyCloses, stdDev: 2 }) : [];
        const weeklyBollinger = weeklyBBResult.length > 0 ? weeklyBBResult[weeklyBBResult.length - 1].upper < price : false;

        const monthlyBBResult = monthlyCloses.length > 20 ? BollingerBands.calculate({ period: 20, values: monthlyCloses, stdDev: 2 }) : [];
        const monthlyBollinger = monthlyBBResult.length > 0 ? monthlyBBResult[monthlyBBResult.length-1].upper < price : false;

        const dailySupertrendResult = calculateSupertrend({
          high: dailyData.map(d => d.high),
          low: dailyData.map(d => d.low),
          close: dailyCloses,
          period: 10,
          multiplier: 3
        });
        const dailySupertrend = dailySupertrendResult.length > 0 ? dailySupertrendResult[dailySupertrendResult.length - 1] : false;

        const weeklySupertrendResult = weeklyData.length > 10 ? calculateSupertrend({
          high: weeklyData.map(d => d.high),
          low: weeklyData.map(d => d.low),
          close: weeklyCloses,
          period: 10,
          multiplier: 3
        }) : [];
        const weeklySupertrend = weeklySupertrendResult.length > 0 ? weeklySupertrendResult[weeklySupertrendResult.length - 1] : false;

        const monthlySupertrendResult = monthlyData.length > 10 ? calculateSupertrend({
          high: monthlyData.map(d => d.high),
          low: monthlyData.map(d => d.low),
          close: monthlyCloses,
          period: 10,
          multiplier: 3
        }) : [];
        const monthlySupertrend = monthlySupertrendResult.length > 0 ? monthlySupertrendResult[monthlySupertrendResult.length - 1] : false;


        return {
            weeklyRsi,
            monthlyRsi,
            ema50,
            weeklyBollinger,
            monthlyBollinger,
            dailySupertrend,
            weeklySupertrend,
            monthlySupertrend,
        };

    } catch (error) {
        console.warn(`Could not calculate indicators for ${symbol}:`, error);
        return {
            weeklyRsi: false,
            monthlyRsi: false,
            ema50: false,
            weeklyBollinger: false,
            monthlyBollinger: false,
            dailySupertrend: false,
            weeklySupertrend: false,
            monthlySupertrend: false,
        };
    }
}


const stockDataFlow = ai.defineFlow(
  {
    name: 'stockDataFlow',
    inputSchema: z.void(),
    outputSchema: StockDataResponseSchema,
  },
  async () => {
    const quotes = await yahooFinance.quote(nifty50Symbols);
    
    const stockDataPromises = quotes.map(async (quote) => {
        const price = quote.regularMarketPrice ?? 0;
        const indicators = await calculateIndicators(quote.symbol, price);
        return {
            symbol: quote.symbol.replace('.NS', ''),
            name: quote.longName || quote.shortName || quote.symbol,
            price: price,
            change: quote.regularMarketChange ?? 0,
            changePercentage: quote.regularMarketChangePercent ?? 0,
            indicators,
        };
    });

    return await Promise.all(stockDataPromises);
  }
);

export async function getStockData(): Promise<StockData[]> {
  return await stockDataFlow();
}
