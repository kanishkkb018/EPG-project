"use client"

import React, { useEffect, useState } from 'react';
import { StockData, fetchMultipleStocks } from '@/services/stockApi';
import StockCard from './StockCard';
import { Button } from './button';
import { Skeleton } from './skeleton';
import { Card } from './card';
import { useQuery } from '@tanstack/react-query';
import { ArrowRight } from 'lucide-react';

// Indian stocks from NSE and BSE
const INDIAN_STOCKS = [
  "RELIANCE.BSE", "TCS.BSE", "HDFCBANK.BSE", "INFY.BSE", "HINDUNILVR.BSE", 
  "ICICIBANK.NSE", "SBIN.NSE", "BHARTIARTL.NSE", "ITC.NSE", "LT.NSE"
];

const StockList: React.FC = () => {
  const { 
    data: stocks = [], 
    isLoading, 
    error, 
    refetch 
  } = useQuery({
    queryKey: ['stocks'],
    queryFn: () => fetchMultipleStocks(INDIAN_STOCKS),
    staleTime: 30000, // 30 seconds
    refetchInterval: 30000, // Auto-refresh every 30 seconds
  });
  
  // bg-gradient-to-r from-navy-900 via-navy-800  to-navy-900

  return (
    <div className="py-16 bg-gradient-to-r from-[#00552C]  via-[#00B960]  to-[#00552C]  text-white">
      <div className=" pl-20">
        <div className="flex py-4 pr-20 justify-between items-center mb-6">
          <h2 className="text-4xl font-semibold text-white ">Top Indian stocks today</h2>
          <div className="flex gap-2">
            {/* <Button 
              variant="outline" 
              onClick={() => refetch()} 
              className="flex items-center gap-1"
            >
              Refresh
            </Button> */}
            <Button className="flex hover:bg-transparent text-white bg-transparent border-none items-center gap-1">
              View All 500+ Assets <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
        
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-md mb-6">
            {error instanceof Error ? error.message : "Failed to load stock data. Please try again later."}
          </div>
        )}
        
        <div className="grid grid-cols-1  md:flex lg:flex w-full overflow-hidden gap-4">
          {isLoading ? (
            // Show skeletons while loading
            Array(8).fill(0).map((_, index) => (
              <Card key={index} className="p-4 w-full flex items-center">
                <Skeleton className="w-10 h-10 rounded-full mr-4" />
                <div className="flex-1">
                  <Skeleton className="h-5 w-24 mb-2" />
                  <Skeleton className="h-4 w-12" />
                </div>
                <div className="text-right">
                  <Skeleton className="h-5 w-16 mb-2 ml-auto" />
                  <Skeleton className="h-4 w-20 ml-auto" />
                </div>
              </Card>
            ))
          ) : (
            stocks.map((stock) => <StockCard key={stock.symbol} stock={stock} />)
          )}
        </div>
      </div>
      {/* <div className=" w-[20%] backdrop-blur-sm bg-red-500 absolute "/> */}
    </div>
  );
};

export default StockList;
