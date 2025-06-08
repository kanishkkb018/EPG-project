import { Metadata } from "next"
import { ArrowRight, BarChart3, ChevronRight, Download, Filter, LineChart, ListFilter, PieChart, SearchIcon, SlidersHorizontal, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { StockTable }from "@/components/stock-table"
import { getStocks } from "@/lib/data"
import Link from "next/link"
import { FeaturedStocks } from "@/components/featured-stocks"

export const metadata: Metadata = {
  title: "EPG",
  description: "Browse and analyze stocks with our comprehensive analysis tools",
}

export default function StocksPage() {
  const stocks = getStocks()
  
  return (
    <div className="container px-4 py-6 md:py-10 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground mt-1">
            Browse, filter, and analyze stock data from global markets
          </p>
        </div>
        <div className="flex items-center gap-2 w-full md:w-auto">
          <div className="relative w-full md:w-[300px]">
            <SearchIcon className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search stocks..."
              className="pl-8 w-full"
            />
          </div>
          <Button variant="outline" size="icon">
            <Filter className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="icon">
            <Download className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Market Value</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$31.6T</div>
            <p className="text-xs text-muted-foreground mt-1 flex items-center text-emerald-500">
              <ArrowRight className="h-3 w-3 mr-1 rotate-45" />
              +2.5% from last month
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Trading Volume</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3.2B</div>
            <p className="text-xs text-muted-foreground mt-1 flex items-center text-rose-500">
              <ArrowRight className="h-3 w-3 mr-1 -rotate-45" />
              -1.2% from last month
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Market Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-emerald-500">Bullish</div>
            <p className="text-xs text-muted-foreground mt-1">
              Based on 65% stock movements
            </p>
          </CardContent>
        </Card>
      </div>

       <section className="bg-background py-12 md:py-8">
                <div className="container px-4 max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-8 gap-4">
                  <div>
                  <h2 className="text-3xl font-bold tracking-tight">Featured Stocks</h2>
                  <p className="text-muted-foreground mt-2">Today's most active and trending stocks</p>
                  </div>
                  <Button variant="outline" asChild>
                  <Link href="/stocks" className="flex items-center gap-1">
                    View All
                    <ChevronRight className="h-4 w-4" />
                  </Link>
                  </Button>
                </div>
                
                <FeaturedStocks stocks={stocks.slice(0, 5)} />
                </div>
            </section>


      <Tabs defaultValue="all" className="space-y-4">
        <div className="flex justify-between items-center">
          <TabsList>
            <TabsTrigger value="all">All Stocks</TabsTrigger>
            <TabsTrigger value="tech">Technology</TabsTrigger>
            <TabsTrigger value="finance">Finance</TabsTrigger>
            <TabsTrigger value="healthcare">Healthcare</TabsTrigger>
            <TabsTrigger value="consumer">Consumer</TabsTrigger>
          </TabsList>
          <div className="hidden md:flex items-center gap-2">
            <Button variant="outline" size="sm" className="h-8">
              <ListFilter className="h-3.5 w-3.5 mr-1" />
              Filters
            </Button>
            <Button variant="outline" size="sm" className="h-8">
              <SlidersHorizontal className="h-3.5 w-3.5 mr-1" />
              Columns
            </Button>
          </div>
        </div>
        <TabsContent value="all" className="space-y-4">
          <div className="flex flex-wrap gap-2 mb-4">
            <Button variant="secondary" size="sm" className="rounded-full h-7 px-3">
              Market Cap <X className="h-3.5 w-3.5 ml-1" />
            </Button>
            <Button variant="secondary" size="sm" className="rounded-full h-7 px-3">
              P/E Ratio: 0-30 <X className="h-3.5 w-3.5 ml-1" />
            </Button>
            <Button variant="outline" size="sm" className="rounded-full h-7 px-3">
              + Add Filter
            </Button>
          </div>
          
          <div className="rounded-lg border">
            <StockTable stocks={stocks} />
          </div>
        </TabsContent>
        <TabsContent value="tech" className="space-y-4">
          <div className="rounded-lg border">
            <StockTable stocks={stocks.filter(stock => stock.sector === 'Technology')} />
          </div>
        </TabsContent>
        <TabsContent value="finance" className="space-y-4">
          <div className="rounded-lg border">
            <StockTable stocks={stocks.filter(stock => stock.sector === 'Finance')} />
          </div>
        </TabsContent>
        <TabsContent value="healthcare" className="space-y-4">
          <div className="rounded-lg border">
            <StockTable stocks={stocks.filter(stock => stock.sector === 'Healthcare')} />
          </div>
        </TabsContent>
        <TabsContent value="consumer" className="space-y-4">
          <div className="rounded-lg border">
            <StockTable stocks={stocks.filter(stock => stock.sector === 'Consumer Cyclical')} />
          </div>
        </TabsContent>
        
      </Tabs>

      <div className="mt-10 mb-6">
        <h2 className="text-2xl font-bold tracking-tight mb-4">Market Insights</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <BarChart3 className="h-5 w-5 mr-2 text-primary" />
                Sector Performance
              </CardTitle>
              <CardDescription>
                Top performing sectors in the market
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <div className="flex items-center justify-between text-sm mb-1">
                    <span>Technology</span>
                    <span className="text-emerald-500">+5.3%</span>
                  </div>
                  <div className="h-2 rounded-full bg-muted overflow-hidden">
                    <div className="h-full bg-emerald-500" style={{ width: '82%' }} />
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between text-sm mb-1">
                    <span>Energy</span>
                    <span className="text-emerald-500">+3.2%</span>
                  </div>
                  <div className="h-2 rounded-full bg-muted overflow-hidden">
                    <div className="h-full bg-emerald-500" style={{ width: '67%' }} />
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between text-sm mb-1">
                    <span>Healthcare</span>
                    <span className="text-emerald-500">+1.9%</span>
                  </div>
                  <div className="h-2 rounded-full bg-muted overflow-hidden">
                    <div className="h-full bg-emerald-500" style={{ width: '45%' }} />
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between text-sm mb-1">
                    <span>Financials</span>
                    <span className="text-rose-500">-0.8%</span>
                  </div>
                  <div className="h-2 rounded-full bg-muted overflow-hidden">
                    <div className="h-full bg-rose-500" style={{ width: '28%' }} />
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between text-sm mb-1">
                    <span>Real Estate</span>
                    <span className="text-rose-500">-2.1%</span>
                  </div>
                  <div className="h-2 rounded-full bg-muted overflow-hidden">
                    <div className="h-full bg-rose-500" style={{ width: '54%' }} />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <LineChart className="h-5 w-5 mr-2 text-primary" />
                Market Trends
              </CardTitle>
              <CardDescription>
                Current market momentum and key patterns
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="border rounded-lg p-3">
                  <h3 className="font-medium">Momentum Indicators</h3>
                  <div className="mt-2 space-y-1">
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-muted-foreground">RSI (14)</span>
                      <div className="flex items-center gap-1">
                        <span>58.3</span>
                        <span className="text-emerald-500 text-xs">↑</span>
                      </div>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-muted-foreground">MACD</span>
                      <div className="flex items-center gap-1">
                        <span>Bullish</span>
                        <span className="text-emerald-500 text-xs">↑</span>
                      </div>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-muted-foreground">Stochastic</span>
                      <div className="flex items-center gap-1">
                        <span>72.5</span>
                        <span className="text-emerald-500 text-xs">↑</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="border rounded-lg p-3">
                  <h3 className="font-medium">Pattern Recognition</h3>
                  <div className="mt-2 space-y-1">
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-muted-foreground">S&P 500</span>
                      <span>Ascending Triangle</span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-muted-foreground">NASDAQ</span>
                      <span>Double Bottom</span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-muted-foreground">DOW</span>
                      <span>Bull Flag</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <PieChart className="h-5 w-5 mr-2 text-primary" />
                Upcoming Events
              </CardTitle>
              <CardDescription>
                Key market events in the next 7 days
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="border-l-4 border-blue-500 pl-3 py-1">
                  <p className="text-sm font-medium">Fed Interest Rate Decision</p>
                  <p className="text-xs text-muted-foreground">Tomorrow, 2:00 PM</p>
                </div>
                <div className="border-l-4 border-amber-500 pl-3 py-1">
                  <p className="text-sm font-medium">Q3 Earnings: Apple (AAPL)</p>
                  <p className="text-xs text-muted-foreground">Oct 27, After Market</p>
                </div>
                <div className="border-l-4 border-amber-500 pl-3 py-1">
                  <p className="text-sm font-medium">Q3 Earnings: Microsoft (MSFT)</p>
                  <p className="text-xs text-muted-foreground">Oct 28, After Market</p>
                </div>
                <div className="border-l-4 border-emerald-500 pl-3 py-1">
                  <p className="text-sm font-medium">U.S. GDP Data Release</p>
                  <p className="text-xs text-muted-foreground">Oct 29, 8:30 AM</p>
                </div>
                <div className="border-l-4 border-violet-500 pl-3 py-1">
                  <p className="text-sm font-medium">Tech Conference: AI Summit</p>
                  <p className="text-xs text-muted-foreground">Oct 30-31</p>
                </div>
              </div>
              <Button variant="outline" asChild className="w-full mt-4">
                <Link href="#">
                  View Full Calendar
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}


// this is working perfectly fine , but we need to generate access token daily as access token of upstox is valid till 3:30 am daily so now its for backup purpose only.and going with angelone api for now.

// "use client";

// import { useEffect, useState } from 'react';

// export default function StockList() {
//   const [page, setPage] = useState(1);
//   const [stocks, setStocks] = useState<any[]>([]);
//   const [totalPages, setTotalPages] = useState<number>(0);

//   useEffect(() => {
//     fetch(`/api/quote?page=${page}`)
//       .then((res) => res.json())
//       .then((data) => {
//         setStocks(data.data ? Object.values(data.data) : []);
//         setTotalPages(data.totalPages);
//       });
//   }, [page]);

//   return (
//     <div className="p-4">
//       <h1 className="text-xl font-bold mb-4">📊 Stocks - Page {page}</h1>

//       <div className="grid grid-cols-2 gap-4">
//         {stocks.map((stock: any, i) => (
//           <div key={i} className="border rounded p-2 shadow">
//             <div className="font-semibold">{stock.symbol}</div>
//             <div>Last: ₹{stock.last_price}</div>
//             <div>Change: {stock.net_change}</div>
//           </div>
//         ))}
//       </div>

//       <div className="mt-4 flex gap-2">
//         <button
//           disabled={page <= 1}
//           onClick={() => setPage((p) => Math.max(1, p - 1))}
//           className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
//         >
//           ◀ Prev
//         </button>
//         <button
//           disabled={page >= totalPages}
//           onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
//           className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
//         >
//           Next ▶
//         </button>
//       </div>
//     </div>
//   );
// }
