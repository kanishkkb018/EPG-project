import { toast } from "@/hooks/use-toast";

// Define types for our stock data
export interface StockData {
  symbol: string;
  companyName: string;
  price: number;
  change: number;
  changePercent: number;
  logo: string; // Changed from optional to required
}

// API key for Alpha Vantage (free tier)
const API_KEY = "S8CXE3O7REDFAI02";

// Function to fetch stock quote data with optimized request
export const fetchStockQuote = async (symbol: string): Promise<StockData | null> => {
  try {
    // Add cache busting parameter to prevent browser caching
    const response = await fetch(
      `https://www.alphavantage.co/query?function=GLOBAL_QUOTE&symbol=${symbol}&apikey=${API_KEY}&_cb=${Date.now()}`,
      { 
        headers: { 'Cache-Control': 'no-cache' }
      }
    );
    
    if (!response.ok) {
      throw new Error("Network response was not ok");
    }
    
    const data = await response.json();
    
    // Check if we got valid data back
    if (data["Global Quote"] && Object.keys(data["Global Quote"]).length > 0) {
      const quote = data["Global Quote"];
      const price = parseFloat(quote["05. price"]);
      const change = parseFloat(quote["09. change"]);
      const changePercent = parseFloat(quote["10. change percent"].replace("%", ""));
      
      // Extract exchange from symbol (NSE/BSE)
      const [baseName, exchange] = symbol.split('.');
      
      return {
        symbol: symbol,
        companyName: getCompanyName(symbol),
        price,
        change,
        changePercent,
        logo: getCompanyLogo(symbol)
      };
    }
    
    // For Alpha Vantage API rate limit issues, return mock data
    if (data["Note"] && data["Note"].includes("API call frequency")) {
      console.log("API rate limit hit, using mock data for:", symbol);
      return getMockStockData(symbol);
    }
    
    console.error("Invalid data format:", data);
    return null;
  } catch (error) {
    console.error("Error fetching stock quote:", error);
    // Return mock data in case of error to maintain UI
    return getMockStockData(symbol);
  }
};

// Function to fetch multiple stocks with concurrency limit to avoid rate limiting
export const fetchMultipleStocks = async (symbols: string[]): Promise<StockData[]> => {
  try {
    // Use Promise.all with a concurrency limit of 3 to prevent API rate limiting
    const results = await fetchWithConcurrencyLimit(symbols, 3);
    
    // Filter out null results
    return results.filter(result => result !== null) as StockData[];
  } catch (error) {
    console.error("Error fetching multiple stocks:", error);
    toast({
      title: "Error fetching stock data",
      description: "Please try again later",
      variant: "destructive"
    });
    
    // Return mock data in case of error
    return symbols.map(symbol => getMockStockData(symbol));
  }
};

// Helper function to limit concurrency of API calls
async function fetchWithConcurrencyLimit(symbols: string[], limit: number): Promise<(StockData | null)[]> {
  const results: (StockData | null)[] = [];
  
  // Process in batches to limit concurrency
  for (let i = 0; i < symbols.length; i += limit) {
    const batch = symbols.slice(i, i + limit);
    const batchPromises = batch.map(symbol => fetchStockQuote(symbol));
    const batchResults = await Promise.all(batchPromises);
    results.push(...batchResults);
    
    // Small delay between batches to avoid rate limiting
    if (i + limit < symbols.length) {
      await new Promise(resolve => setTimeout(resolve, 300));
    }
  }
  
  return results;
}

// Helper function to get company logos for Indian stocks
function getCompanyLogo(symbol: string): string {
  const logos: Record<string, string> = {
    "RELIANCE.BSE": "https://companieslogo.com/img/orig/RELIANCE.NS-f964a31f.png",
    "TCS.BSE": "https://companieslogo.com/img/orig/TCS.NS-7401f1bd.png",
    "HDFCBANK.BSE": "https://companieslogo.com/img/orig/HDFCBANK.NS-f9652f17.png",
    "INFY.BSE": "https://companieslogo.com/img/orig/INFY-bb5f15c5.png",
    "HINDUNILVR.BSE": "https://companieslogo.com/img/orig/HINDUNILVR.NS-ad5f0db0.png",
    "ICICIBANK.NSE": "https://companieslogo.com/img/orig/ICICIBANK.NS-3e76e1c1.png",
    "SBIN.NSE": "https://companieslogo.com/img/orig/SBIN.NS-4d236452.png",
    "BHARTIARTL.NSE": "https://companieslogo.com/img/orig/BHARTIARTL.NS-8b880ffe.png",
    "ITC.NSE": "https://companieslogo.com/img/orig/ITC.NS-28fa6b72.png",
    "LT.NSE": "https://companieslogo.com/img/orig/LT.NS-9d3a392a.png"
  };
  
  // Return logo URL if available, otherwise a default placeholder
  return logos[symbol] || `https://ui-avatars.com/api/?name=${getCompanyName(symbol)}&background=random&color=fff`;
}

// Helper function to get company names for popular Indian stock symbols
function getCompanyName(symbol: string): string {
  const companies: Record<string, string> = {
    "RELIANCE.BSE": "Reliance Industries",
    "TCS.BSE": "Tata Consultancy Services",
    "HDFCBANK.BSE": "HDFC Bank",
    "INFY.BSE": "Infosys",
    "HINDUNILVR.BSE": "Hindustan Unilever",
    "ICICIBANK.NSE": "ICICI Bank",
    "SBIN.NSE": "State Bank of India",
    "BHARTIARTL.NSE": "Bharti Airtel",
    "ITC.NSE": "ITC Limited",
    "LT.NSE": "Larsen & Toubro"
  };
  
  // Extract the base name without exchange
  const [baseName] = symbol.split('.');
  
  return companies[symbol] || baseName;
}

// Generate realistic mock data for demo/testing purposes
function getMockStockData(symbol: string): StockData {
  // Generate realistic price based on the symbol hash
  const hash = symbol.split('').reduce((a, b) => a + b.charCodeAt(0), 0);
  const basePrice = 500 + (hash % 4000);
  const price = parseFloat((basePrice + Math.random() * 10).toFixed(2));
  
  // Randomize change between -3% and +3%
  const changePercent = parseFloat((Math.random() * 6 - 3).toFixed(2));
  const change = parseFloat((price * changePercent / 100).toFixed(2));
  
  return {
    symbol,
    companyName: getCompanyName(symbol),
    price,
    change,
    changePercent,
    logo: getCompanyLogo(symbol)
  };
}
