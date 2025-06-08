import React from 'react';
import { Card } from '@/components/ui/card';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface StockItemProps {
  symbol: string;
  name: string;
  price: number;
  change: number;
  volume: string;
  marketCap: string;
}

const StockCarouselItem = ({ stock }: { stock: StockItemProps }) => {
  const isPositive = stock.change >= 0;
  
  return (
    <Card className="relative h-60 w-64 overflow-hidden transition-all duration-300 hover:shadow-xl group border-2 border-transparent hover:border-rolex-green/50 cursor-pointer">
      <div className="absolute inset-0 bg-gradient-to-br from-background/50 to-background backdrop-blur-sm opacity-90 group-hover:opacity-95 transition-opacity z-0"></div>
      
      {/* Animated background */}
      <div className="absolute inset-0 bg-gradient-to-br from-rolex-green/5 to-blue-accent/5 group-hover:from-rolex-green/20 group-hover:to-blue-accent/20 transition-colors duration-500 z-0"></div>
      
      {/* Content */}
      <div className="relative z-10 p-4 h-full flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-lg bg-gradient-to-r from-rolex-green to-blue-accent bg-clip-text text-transparent group-hover:text-foreground transition-colors duration-300">
              {stock.symbol}
            </h3>
            <div 
              className={cn(
                "flex items-center gap-1 text-sm font-medium",
                isPositive ? "text-green-500" : "text-red-500"
              )}
            >
              {isPositive ? 
                <TrendingUp className="h-4 w-4" /> : 
                <TrendingDown className="h-4 w-4" />
              }
              <span>{Math.abs(stock.change).toFixed(2)}%</span>
            </div>
          </div>
          <p className="text-sm text-muted-foreground truncate">{stock.name}</p>
        </div>
        
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-sm text-muted-foreground">Price</span>
            <span className="font-semibold">${stock.price.toFixed(2)}</span>
          </div>
          
          <div className={cn(
            "h-1.5 w-full bg-secondary relative rounded-full overflow-hidden",
            "before:content-[''] before:absolute before:left-0 before:top-0 before:h-full before:w-0 group-hover:before:w-full before:transition-all before:duration-700",
            isPositive 
              ? "before:bg-green-500" 
              : "before:bg-red-500"
          )}></div>
          
          <div className="flex justify-between items-center text-xs">
            <span className="text-muted-foreground">Vol: {stock.volume}</span>
            <span className="text-muted-foreground">MCap: {stock.marketCap}</span>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default StockCarouselItem;
