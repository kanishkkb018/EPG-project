"use client"

import Link from "next/link"
import Image from "next/image"
import { TrendingUp, TrendingDown } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Stock } from "@/lib/data"
import { cn } from "@/lib/utils"
import { StockDetailDialog } from "@/components/stock-detail-dialog"
import { useState } from "react"

interface FeaturedStocksProps {
  stocks: Stock[]
}

export function FeaturedStocks({ stocks }: FeaturedStocksProps) {
  const [selectedStock, setSelectedStock] = useState<Stock | null>(null)

  const handleStockClick = (stock: Stock) => {
    setSelectedStock(stock)
  }

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {stocks.map((stock) => (
          <Card 
            key={stock.id} 
            className="overflow-hidden hover:border-primary/50 transition-colors cursor-pointer group"
            onClick={() => handleStockClick(stock)}
          >
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  {stock.logo ? (
                    <div className="relative h-8 w-8 rounded-full overflow-hidden bg-muted">
                      <Image 
                        src={stock.logo} 
                        alt={stock.name} 
                        fill 
                        className="object-contain p-1"
                      />
                    </div>
                  ) : (
                    <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                      <span className="text-xs font-bold">{stock.ticker.slice(0, 2)}</span>
                    </div>
                  )}
                  <div>
                    <h3 className="font-bold">{stock.ticker}</h3>
                    <p className="text-xs text-muted-foreground truncate max-w-[100px]">{stock.name}</p>
                  </div>
                </div>
              </div>
              
              <div className="flex flex-col gap-1">
                <div className="text-2xl font-bold">${stock.price.toFixed(2)}</div>
                <div className={cn(
                  "flex items-center text-sm",
                  stock.change >= 0 ? "text-emerald-500" : "text-rose-500"
                )}>
                  {stock.change >= 0 ? (
                    <TrendingUp className="h-3 w-3 mr-1" />
                  ) : (
                    <TrendingDown className="h-3 w-3 mr-1" />
                  )}
                  <span>
                    {stock.change >= 0 ? "+" : ""}{stock.change.toFixed(2)} ({stock.change >= 0 ? "+" : ""}
                    {((stock.change / (stock.price - stock.change)) * 100).toFixed(2)}%)
                  </span>
                </div>
              </div>
              
              <div className="mt-4 h-1 bg-muted overflow-hidden rounded-full">
                <div 
                  className={cn(
                    "h-full",
                    stock.change >= 0 ? "bg-emerald-500" : "bg-rose-500"
                  )}
                  style={{ width: `${Math.min(Math.max(((stock.price - stock.low52) / (stock.high52 - stock.low52)) * 100, 5), 95)}%` }}
                />
              </div>
              <div className="flex justify-between mt-1 text-xs text-muted-foreground">
                <span>${stock.low52.toFixed(2)}</span>
                <span>${stock.high52.toFixed(2)}</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {selectedStock && (
        <StockDetailDialog 
          stock={selectedStock} 
          open={!!selectedStock} 
          onOpenChange={() => setSelectedStock(null)} 
        />
      )}
    </>
  )
}