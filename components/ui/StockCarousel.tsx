import React, { useEffect, useState } from 'react';
import { 
  Carousel, 
  CarouselContent, 
  CarouselItem, 
  CarouselNext, 
  CarouselPrevious 
} from '@/components/ui/carousel';
import StockCarouselItem, { StockItemProps } from './StockCarouselItem';
import { cn } from '@/lib/utils';

// Define the mock data for stocks
const stocksData: StockItemProps[] = [
  { symbol: "AAPL", name: "Apple Inc.", price: 187.42, change: 1.25, volume: "72.3M", marketCap: "2.94T" },
  { symbol: "MSFT", name: "Microsoft Corp.", price: 418.40, change: 0.89, volume: "28.1M", marketCap: "3.11T" },
  { symbol: "GOOGL", name: "Alphabet Inc.", price: 174.13, change: -0.32, volume: "24.5M", marketCap: "2.18T" },
  { symbol: "AMZN", name: "Amazon.com Inc.", price: 179.71, change: 2.14, volume: "42.7M", marketCap: "1.87T" },
  { symbol: "NVDA", name: "NVIDIA Corp.", price: 924.79, change: 3.56, volume: "55.3M", marketCap: "2.28T" },
  { symbol: "META", name: "Meta Platforms", price: 471.91, change: -1.28, volume: "19.8M", marketCap: "1.21T" },
  { symbol: "TSLA", name: "Tesla Inc.", price: 177.84, change: -2.41, volume: "91.2M", marketCap: "566.4B" },
  { symbol: "BRK.A", name: "Berkshire Hathaway", price: 628945, change: 0.51, volume: "1.2K", marketCap: "925.7B" },
  { symbol: "JPM", name: "JPMorgan Chase", price: 198.47, change: 1.04, volume: "8.3M", marketCap: "571.2B" }
];

// Function to chunk the array into groups of n
const chunkArray = <T,>(array: T[], size: number): T[][] => {
  return array.reduce((acc, _, i) => {
    if (i % size === 0) {
      acc.push(array.slice(i, i + size));
    }
    return acc;
  }, [] as T[][]);
};

const StockCarousel = () => {
  // Split the stocks into groups of 3 for each carousel item
  const stockGroups = chunkArray(stocksData, 2);
  const [autoplay, setAutoplay] = useState(true);
  
  // Add autoplay functionality
  useEffect(() => {
    if (!autoplay) return;
    
    const interval = setInterval(() => {
      document.querySelector('#stock-carousel .embla__button--next')?.dispatchEvent(
        new MouseEvent('click', { bubbles: true })
      );
    }, 5000);
    
    return () => clearInterval(interval);
  }, [autoplay]);
  
  return (
    <div 
      className="relative py-8"
      onMouseEnter={() => setAutoplay(false)}
      onMouseLeave={() => setAutoplay(true)}
    >
      {/* Background gradients */}
      <div className="absolute top-0 left-1/4 w-64 h-64 bg-rolex-green/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-blue-accent/10 rounded-full blur-3xl"></div>
      
      <div id="stock-carousel" className="relative  max-w-2xl mx-auto px-8">
        <Carousel 
          className="w-full"
          opts={{
            align: "start",
            loop: true,
          }}
        >
          <CarouselContent className="-ml-2">
            {stockGroups.map((group, idx) => (
              <CarouselItem key={idx} className="pl-2 sm:basis-full">
                <div className="flex flex-wrap justify-center gap-6">
                  {group.map((stock) => (
                    <div 
                      key={stock.symbol}
                      className={cn(
                        "transform transition-all duration-500",
                        "hover:-translate-y-2"
                      )}
                    >
                      <StockCarouselItem stock={stock} />
                    </div>
                  ))}
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          
          <CarouselPrevious className="hidden md:flex -left-2 shadow-lg bg-background/80 backdrop-blur-sm hover:bg-rolex-green hover:text-white" />
          <CarouselNext className="hidden md:flex -right-2 shadow-lg bg-background/80 backdrop-blur-sm hover:bg-rolex-green hover:text-white" />
        </Carousel>
      </div>
    </div>
  );
};

export default StockCarousel;
