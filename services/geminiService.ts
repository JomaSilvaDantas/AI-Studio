import { GoogleGenAI, Type } from "@google/genai";
import { type NewsArticle, type IndustryData, type PerformancePeriod } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export const getMarketNewsSummary = async (): Promise<NewsArticle[]> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: "Summarize the top 5 most important global financial news stories from the last 24 hours. For each story, provide a title, a 2-sentence summary, and the source name.",
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            articles: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING },
                  summary: { type: Type.STRING },
                  source: { type: Type.STRING },
                },
                required: ["title", "summary", "source"],
              },
            },
          },
        },
      },
    });
    
    const jsonString = response.text.trim();
    const parsed = JSON.parse(jsonString);
    return parsed.articles as NewsArticle[];

  } catch (error) {
    console.error("Error fetching market news:", error);
    // Return an empty array or throw a custom error
    return [];
  }
};

export const getInvestmentAnalysis = async (topic: string): Promise<string> => {
  try {
    const prompt = `Provide a detailed investment analysis for ${topic}. Include the following sections formatted in Markdown: 
      - **Company Overview**: A brief description of the company and its business.
      - **Financial Health**: Key metrics and ratios (e.g., P/E, Debt-to-Equity).
      - **Growth Prospects**: Potential catalysts for growth.
      - **Potential Risks**: Key risks investors should consider.
      - **Investment Thesis**: A concluding summary (Bull vs. Bear case).
    
      Ensure the output is well-structured and easy to read.`;

    const response = await ai.models.generateContent({
        model: 'gemini-2.5-pro',
        contents: prompt
    });

    return response.text;
  } catch (error) {
    console.error("Error fetching investment analysis:", error);
    return "An error occurred while fetching the analysis. Please try again.";
  }
};

const getPerformancePeriodText = (period: PerformancePeriod): string => {
    switch (period) {
        case 'monthly':
            return "monthly performance change (last 30 days)";
        case '6-monthly':
            return "6-month performance change";
        case 'ytd':
            return "year-to-date (YTD) performance change";
        case 'daily':
        default:
            return "today's performance change";
    }
};

export const getStoxx600HeatmapData = async (period: PerformancePeriod): Promise<IndustryData[]> => {
    try {
        const performanceText = getPerformancePeriodText(period);
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: `Provide data for 50 representative companies from the STOXX 600 index, grouped by industry sector. For each company, provide its name, stock ticker, ${performanceText} as a single number (e.g., 2.1 for +2.1%, -0.8 for -0.8%), and its market capitalization in billions of USD. Ensure a diverse set of industries are represented, like Technology, Healthcare, Financials, Consumer Staples, and Industrials.`,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        industries: {
                            type: Type.ARRAY,
                            items: {
                                type: Type.OBJECT,
                                properties: {
                                    name: { type: Type.STRING },
                                    stocks: {
                                        type: Type.ARRAY,
                                        items: {
                                            type: Type.OBJECT,
                                            properties: {
                                                companyName: { type: Type.STRING },
                                                ticker: { type: Type.STRING },
                                                performance: { type: Type.NUMBER },
                                                marketCap: { type: Type.NUMBER },
                                            },
                                            required: ["companyName", "ticker", "performance", "marketCap"],
                                        },
                                    },
                                },
                                required: ["name", "stocks"],
                            },
                        },
                    },
                },
            },
        });

        const jsonString = response.text.trim();
        const parsed = JSON.parse(jsonString);
        return (parsed.industries || []) as IndustryData[];

    } catch (error) {
        console.error("Error fetching heatmap data:", error);
        return [];
    }
};