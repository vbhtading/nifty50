export type StockData = {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercentage: number;
  indicators: {
    weeklyRsi: boolean;
    monthlyRsi: boolean;
    weeklySupertrend: boolean;
    monthlySupertrend: boolean;
    ema50: boolean;
    weeklyBollinger: boolean;
    monthlyBollinger: boolean;
  };
};

export const nifty50Data: StockData[] = [
  {
    symbol: 'RELIANCE',
    name: 'Reliance Industries Ltd.',
    price: 2850.75,
    change: 25.50,
    changePercentage: 0.90,
    indicators: {
      weeklyRsi: true,
      monthlyRsi: true,
      weeklySupertrend: true,
      monthlySupertrend: true,
      ema50: true,
      weeklyBollinger: false,
      monthlyBollinger: false,
    },
  },
  {
    symbol: 'HDFCBANK',
    name: 'HDFC Bank Ltd.',
    price: 1520.10,
    change: -12.30,
    changePercentage: -0.80,
    indicators: {
      weeklyRsi: false,
      monthlyRsi: false,
      weeklySupertrend: false,
      monthlySupertrend: true,
      ema50: false,
      weeklyBollinger: false,
      monthlyBollinger: false,
    },
  },
  {
    symbol: 'INFY',
    name: 'Infosys Ltd.',
    price: 1650.40,
    change: 5.80,
    changePercentage: 0.35,
    indicators: {
      weeklyRsi: true,
      monthlyRsi: false,
      weeklySupertrend: true,
      monthlySupertrend: false,
      ema50: true,
      weeklyBollinger: true,
      monthlyBollinger: false,
    },
  },
  {
    symbol: 'ICICIBANK',
    name: 'ICICI Bank Ltd.',
    price: 1105.00,
    change: 15.20,
    changePercentage: 1.40,
    indicators: {
      weeklyRsi: true,
      monthlyRsi: true,
      weeklySupertrend: true,
      monthlySupertrend: true,
      ema50: true,
      weeklyBollinger: false,
      monthlyBollinger: true,
    },
  },
  {
    symbol: 'TCS',
    name: 'Tata Consultancy Services Ltd.',
    price: 4010.90,
    change: -20.15,
    changePercentage: -0.50,
    indicators: {
      weeklyRsi: false,
      monthlyRsi: true,
      weeklySupertrend: false,
      monthlySupertrend: true,
      ema50: true,
      weeklyBollinger: false,
      monthlyBollinger: false,
    },
  },
  {
    symbol: 'HINDUNILVR',
    name: 'Hindustan Unilever Ltd.',
    price: 2250.65,
    change: 8.90,
    changePercentage: 0.40,
    indicators: {
      weeklyRsi: false,
      monthlyRsi: false,
      weeklySupertrend: false,
      monthlySupertrend: false,
      ema50: false,
      weeklyBollinger: false,
      monthlyBollinger: false,
    },
  },
  {
    symbol: 'KOTAKBANK',
    name: 'Kotak Mahindra Bank Ltd.',
    price: 1780.25,
    change: 2.10,
    changePercentage: 0.12,
    indicators: {
      weeklyRsi: true,
      monthlyRsi: false,
      weeklySupertrend: true,
      monthlySupertrend: false,
      ema50: false,
      weeklyBollinger: false,
      monthlyBollinger: false,
    },
  },
  {
    symbol: 'LT',
    name: 'Larsen & Toubro Ltd.',
    price: 3600.00,
    change: 45.75,
    changePercentage: 1.29,
    indicators: {
      weeklyRsi: true,
      monthlyRsi: true,
      weeklySupertrend: true,
      monthlySupertrend: true,
      ema50: true,
      weeklyBollinger: true,
      monthlyBollinger: true,
    },
  },
  {
    symbol: 'AXISBANK',
    name: 'Axis Bank Ltd.',
    price: 1050.80,
    change: -5.40,
    changePercentage: -0.51,
    indicators: {
      weeklyRsi: false,
      monthlyRsi: true,
      weeklySupertrend: false,
      monthlySupertrend: true,
      ema50: false,
      weeklyBollinger: false,
      monthlyBollinger: false,
    },
  },
  {
    symbol: 'BAJFINANCE',
    name: 'Bajaj Finance Ltd.',
    price: 7200.50,
    change: 150.25,
    changePercentage: 2.13,
    indicators: {
      weeklyRsi: true,
      monthlyRsi: true,
      weeklySupertrend: true,
      monthlySupertrend: true,
      ema50: true,
      weeklyBollinger: false,
      monthlyBollinger: false,
    },
  },
];
