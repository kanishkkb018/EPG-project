import React from 'react';
import { Card } from './card';
import { StockData } from '@/services/stockApi';
import { ArrowUp, ArrowDown } from 'lucide-react';
import { Avatar, AvatarImage, AvatarFallback } from './avatar';

interface StockCardProps {
  stock: StockData;
}

const StockCard: React.FC<StockCardProps> = ({ stock }) => {
  const isPositive = stock.change >= 0;
  
  // Extract exchange from symbol
  const [_, exchange] = stock.symbol.split('.');
  
  return (
    <Card className="py-5 px-4 min-w-[22%] gap-4 border-none  flex items-center text-white bg-blue-400/40 hover:shadow-md transition-shadow">
      <Avatar className="h-10 w-10 bg-blue-200 border-none">
        <AvatarImage className='p-1 bg-blue-200 ' src={stock.logo} alt={stock.companyName} />
        <AvatarFallback className=''>{stock.companyName.charAt(0)}</AvatarFallback>
      </Avatar>
      
      <div className="flex w-full">
  <p className="font-semibold text-sm">{stock.companyName}</p>
</div>

      
      <div className="text-right">
        <div className="font-bold text-sm">₹{stock.price.toFixed(2)}</div>
        {/* <div className={`flex items-center justify-end text-sm ${isPositive ? 'text-stockup' : 'text-stockdown'}`}>
          {isPositive ? <ArrowUp className="h-3 w-3 mr-1" /> : <ArrowDown className="h-3 w-3 mr-1" />}
          {isPositive ? '+' : ''}{stock.change.toFixed(2)} ({isPositive ? '+' : ''}{stock.changePercent.toFixed(2)}%)
        </div> */}
      </div>
    </Card>
  );
};

export default StockCard;
