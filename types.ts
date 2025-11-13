export type View = 'dashboard' | 'research' | 'news' | 'heatmap';

export type PerformancePeriod = 'daily' | 'monthly' | '6-monthly' | 'ytd';

export interface NewsArticle {
  title: string;
  summary: string;
  source: string;
}

export interface PortfolioDataPoint {
  name: string;
  value: number;
}

export interface StockData {
  ticker: string;
  companyName: string;
  performance: number;
  marketCap: number;
}

export interface IndustryData {
  name: string;
  stocks: StockData[];
}