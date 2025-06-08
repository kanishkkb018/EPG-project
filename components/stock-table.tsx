"use client"

import { useState } from "react"
import { Stock } from "@/lib/data"
import { 
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { TrendingUp, TrendingDown, ChevronUp, ChevronDown, ChevronsUpDown } from "lucide-react"
import { cn } from "@/lib/utils"
// import { formatNumber } from "@/lib/utils"
import Image from "next/image"
import { StockDetailDialog } from "@/components/stock-detail-dialog"

interface StockTableProps {
  stocks: Stock[]
}

type SortField = 'ticker' | 'name' | 'price' | 'change' | 'marketCap' | 'volume' | 'pe'
type SortDirection = 'asc' | 'desc'

export function StockTable({ stocks }: StockTableProps) {
  const [sortField, setSortField] = useState<SortField>('marketCap')
  const [sortDirection, setSortDirection] = useState<SortDirection>('desc')
  const [selectedStock, setSelectedStock] = useState<Stock | null>(null)

  const handleSort = (field: SortField) => {
    if (field === sortField) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc')
    } else {
      setSortField(field)
      setSortDirection('desc')
    }
  }

  const sortedStocks = [...stocks].sort((a, b) => {
    const aValue = a[sortField]
    const bValue = b[sortField]
    
    if (sortDirection === 'asc') {
      return aValue > bValue ? 1 : -1
    } else {
      return aValue < bValue ? 1 : -1
    }
  })

  const handleStockClick = (stock: Stock) => {
    setSelectedStock(stock)
  }

  const getSortIcon = (field: SortField) => {
    if (field !== sortField) return <ChevronsUpDown className="h-4 w-4 ml-1" />
    if (sortDirection === 'asc') return <ChevronUp className="h-4 w-4 ml-1" />
    return <ChevronDown className="h-4 w-4 ml-1" />
  }

  return (
    <>
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead 
                className="w-[100px] cursor-pointer"
                onClick={() => handleSort('ticker')}
              >
                <div className="flex items-center">
                  Ticker
                  {getSortIcon('ticker')}
                </div>
              </TableHead>
              <TableHead 
                className="cursor-pointer"
                onClick={() => handleSort('name')}
              >
                <div className="flex items-center">
                  Company
                  {getSortIcon('name')}
                </div>
              </TableHead>
              <TableHead 
                className="text-right cursor-pointer"
                onClick={() => handleSort('price')}
              >
                <div className="flex items-center justify-end">
                  Price
                  {getSortIcon('price')}
                </div>
              </TableHead>
              <TableHead 
                className="text-right cursor-pointer"
                onClick={() => handleSort('change')}
              >
                <div className="flex items-center justify-end">
                  Change
                  {getSortIcon('change')}
                </div>
              </TableHead>
              <TableHead 
                className="text-right cursor-pointer hidden md:table-cell"
                onClick={() => handleSort('marketCap')}
              >
                <div className="flex items-center justify-end">
                  Market Cap
                  {getSortIcon('marketCap')}
                </div>
              </TableHead>
              <TableHead 
                className="text-right cursor-pointer hidden lg:table-cell"
                onClick={() => handleSort('volume')}
              >
                <div className="flex items-center justify-end">
                  Volume
                  {getSortIcon('volume')}
                </div>
              </TableHead>
              <TableHead 
                className="text-right cursor-pointer hidden lg:table-cell"
                onClick={() => handleSort('pe')}
              >
                <div className="flex items-center justify-end">
                  P/E
                  {getSortIcon('pe')}
                </div>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {sortedStocks.map((stock) => (
              <TableRow 
                key={stock.id}
                className="cursor-pointer hover:bg-muted/50"
                onClick={() => handleStockClick(stock)}
              >
                <TableCell className="font-medium">
                  <div className="flex items-center gap-2">
                    {stock.logo ? (
                      <div className="relative h-6 w-6 rounded-full overflow-hidden bg-muted">
                        <Image 
                          src={stock.logo} 
                          alt={stock.name} 
                          fill 
                          className="object-contain p-1"
                        />
                      </div>
                    ) : (
                      <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center">
                        <span className="text-xs font-bold">{stock.ticker.slice(0, 2)}</span>
                      </div>
                    )}
                    {stock.ticker}
                  </div>
                </TableCell>
                <TableCell className="max-w-[200px] truncate">{stock.name}</TableCell>
                <TableCell className="text-right font-medium">
                  ${stock.price.toFixed(2)}
                </TableCell>
                <TableCell className="text-right">
                  <span className={cn(
                    "inline-flex items-center",
                    stock.change >= 0 ? "text-emerald-500" : "text-rose-500"
                  )}>
                    {stock.change >= 0 ? (
                      <TrendingUp className="h-3 w-3 mr-1" />
                    ) : (
                      <TrendingDown className="h-3 w-3 mr-1" />
                    )}
                    {stock.change >= 0 ? "+" : ""}{stock.change.toFixed(2)} 
                    <span className="hidden sm:inline ml-1">
                      ({stock.change >= 0 ? "+" : ""}
                      {((stock.change / (stock.price - stock.change)) * 100).toFixed(2)}%)
                    </span>
                  </span>
                </TableCell>
                <TableCell className="text-right hidden md:table-cell">
                  ${(stock.marketCap / 1000000000).toFixed(1)}B
                </TableCell>
                <TableCell className="text-right hidden lg:table-cell">
                  {(stock.volume / 1000000).toFixed(1)}M
                </TableCell>
                <TableCell className="text-right hidden lg:table-cell">
                  {stock.pe.toFixed(1)}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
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

