"use client"

import { useState } from "react"
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  Legend,
  PieChart,
  Pie,
  Cell
} from "recharts"
import { Stock } from "@/lib/data"
import { ArrowRight, Check, ChevronDown, Clock, FileText, Info, TrendingDown, TrendingUp, X } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription
} from "@/components/ui/dialog"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { cn, formatCurrency, formatNumber } from "@/lib/utils"
import Image from "next/image"
import { LoginDialog } from "@/components/login-dialog"
import { useAuth } from "@/components/auth-provider"

interface StockDetailDialogProps {
  stock: Stock
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function StockDetailDialog({ stock, open, onOpenChange }: StockDetailDialogProps) {
  const [loginDialogOpen, setLoginDialogOpen] = useState(false)
  const [selectedTab, setSelectedTab] = useState("overview")
  const { user } = useAuth()

  // Generate dummy data for the chart
  const chartData = [
    { date: 'Jan', price: stock.price * 0.85 },
    { date: 'Feb', price: stock.price * 0.9 },
    { date: 'Mar', price: stock.price * 0.88 },
    { date: 'Apr', price: stock.price * 0.92 },
    { date: 'May', price: stock.price * 0.96 },
    { date: 'Jun', price: stock.price * 1.02 },
    { date: 'Jul', price: stock.price * 0.98 },
    { date: 'Aug', price: stock.price * 1.05 },
    { date: 'Sep', price: stock.price * 1.03 },
    { date: 'Oct', price: stock.price * 0.99 },
    { date: 'Nov', price: stock.price * 1.01 },
    { date: 'Dec', price: stock.price },
  ]

  // Daily price data for simulation
  const dailyData = [
    { time: '9:30', price: stock.price * 0.98 },
    { time: '10:00', price: stock.price * 0.99 },
    { time: '10:30', price: stock.price * 0.97 },
    { time: '11:00', price: stock.price * 0.98 },
    { time: '11:30', price: stock.price * 0.99 },
    { time: '12:00', price: stock.price * 1.01 },
    { time: '12:30', price: stock.price * 1.02 },
    { time: '13:00', price: stock.price * 1.01 },
    { time: '13:30', price: stock.price * 1.00 },
    { time: '14:00', price: stock.price * 0.99 },
    { time: '14:30', price: stock.price * 0.98 },
    { time: '15:00', price: stock.price * 0.99 },
    { time: '15:30', price: stock.price * 1.00 },
    { time: '16:00', price: stock.price },
  ]

  const recommendationData = [
    { name: 'Buy', value: stock.recommendations.buy },
    { name: 'Hold', value: stock.recommendations.hold },
    { name: 'Sell', value: stock.recommendations.sell },
  ]

  const COLORS = ['#10b981', '#6366f1', '#ef4444']

  const checkLoginStatus = () => {
    if (!user && selectedTab !== 'overview') {
      setLoginDialogOpen(true)
      return false
    }
    return true
  }

  const handleTabChange = (value: string) => {
    if (value !== 'overview' && !user) {
      setLoginDialogOpen(true)
      return
    }
    setSelectedTab(value)
  }

  return (
    <>
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="sm:max-w-[800px] p-0 overflow-hidden">
          <DialogHeader className="p-6 pb-2">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                {stock.logo ? (
                  <div className="relative h-10 w-10 rounded-full overflow-hidden bg-muted">
                    <Image 
                      src={stock.logo} 
                      alt={stock.name} 
                      fill 
                      className="object-contain p-1"
                    />
                  </div>
                ) : (
                  <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <span className="text-sm font-bold">{stock.ticker.slice(0, 2)}</span>
                  </div>
                )}
                <div>
                  <DialogTitle className="text-xl flex items-center gap-2">
                    {stock.name} <span className="text-sm text-muted-foreground">({stock.ticker})</span>
                  </DialogTitle>
                  <DialogDescription>{stock.sector} Sector</DialogDescription>
                </div>
              </div>

              <div className="text-right">
                <div className="text-2xl font-bold">${stock.price.toFixed(2)}</div>
                <div className={cn(
                  "flex items-center justify-end text-sm",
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
            </div>
          </DialogHeader>

          <Tabs value={selectedTab} className="w-full" onValueChange={handleTabChange}>
            <div className="px-6">
              <TabsList className="w-full justify-start">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="chart">Chart</TabsTrigger>
                <TabsTrigger value="financials">Financials</TabsTrigger>
                <TabsTrigger value="news">News</TabsTrigger>
                <TabsTrigger value="analysis">Analysis</TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="overview" className="m-0">
              <div className="p-6 pt-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="text-lg font-medium mb-2">About {stock.name}</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      {stock.description}
                    </p>

                    <h3 className="text-lg font-medium mb-2">Key Metrics</h3>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <h4 className="text-sm text-muted-foreground">Market Cap</h4>
                        <p className="font-medium">${(stock.marketCap / 1000000000).toFixed(2)}B</p>
                      </div>
                      <div>
                        <h4 className="text-sm text-muted-foreground">P/E Ratio</h4>
                        <p className="font-medium">{stock.pe.toFixed(2)}</p>
                      </div>
                      <div>
                        <h4 className="text-sm text-muted-foreground">Dividend Yield</h4>
                        <p className="font-medium">{stock.dividend.toFixed(2)}%</p>
                      </div>
                      <div>
                        <h4 className="text-sm text-muted-foreground">Volume</h4>
                        <p className="font-medium">{(stock.volume / 1000000).toFixed(2)}M</p>
                      </div>
                      <div>
                        <h4 className="text-sm text-muted-foreground">52W High</h4>
                        <p className="font-medium">${stock.high52.toFixed(2)}</p>
                      </div>
                      <div>
                        <h4 className="text-sm text-muted-foreground">52W Low</h4>
                        <p className="font-medium">${stock.low52.toFixed(2)}</p>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-medium mb-2">Performance</h3>
                    <div className="space-y-3">
                      <div>
                        <div className="flex items-center justify-between text-sm mb-1">
                          <span className="text-muted-foreground">Daily</span>
                          <span className={stock.performance.daily >= 0 ? "text-emerald-500" : "text-rose-500"}>
                            {stock.performance.daily >= 0 ? "+" : ""}{stock.performance.daily}%
                          </span>
                        </div>
                        <div className="h-2 bg-muted rounded-full overflow-hidden">
                          <div 
                            className={stock.performance.daily >= 0 ? "bg-emerald-500" : "bg-rose-500"} 
                            style={{ width: `${Math.min(Math.abs(stock.performance.daily) * 2, 100)}%` }}
                            />
                        </div>
                      </div>

                      <div>
                        <div className="flex items-center justify-between text-sm mb-1">
                          <span className="text-muted-foreground">Weekly</span>
                          <span className={stock.performance.weekly >= 0 ? "text-emerald-500" : "text-rose-500"}>
                            {stock.performance.weekly >= 0 ? "+" : ""}{stock.performance.weekly}%
                          </span>
                        </div>
                        <div className="h-2 bg-muted rounded-full overflow-hidden">
                          <div 
                            className={stock.performance.weekly >= 0 ? "bg-emerald-500" : "bg-rose-500"} 
                            style={{ width: `${Math.min(Math.abs(stock.performance.weekly) * 2, 100)}%` }}
                            />
                        </div>
                      </div>

                      <div>
                        <div className="flex items-center justify-between text-sm mb-1">
                          <span className="text-muted-foreground">Monthly</span>
                          <span className={stock.performance.monthly >= 0 ? "text-emerald-500" : "text-rose-500"}>
                            {stock.performance.monthly >= 0 ? "+" : ""}{stock.performance.monthly}%
                          </span>
                        </div>
                        <div className="h-2 bg-muted rounded-full overflow-hidden">
                          <div 
                            className={stock.performance.monthly >= 0 ? "bg-emerald-500" : "bg-rose-500"} 
                            style={{ width: `${Math.min(Math.abs(stock.performance.monthly) * 2, 100)}%` }}
                            />
                        </div>
                      </div>

                      <div>
                        <div className="flex items-center justify-between text-sm mb-1">
                          <span className="text-muted-foreground">Quarterly</span>
                          <span className={stock.performance.quarterly >= 0 ? "text-emerald-500" : "text-rose-500"}>
                            {stock.performance.quarterly >= 0 ? "+" : ""}{stock.performance.quarterly}%
                          </span>
                        </div>
                        <div className="h-2 bg-muted rounded-full overflow-hidden">
                          <div 
                            className={stock.performance.quarterly >= 0 ? "bg-emerald-500" : "bg-rose-500"} 
                            style={{ width: `${Math.min(Math.abs(stock.performance.quarterly) * 2, 100)}%` }}
                            />
                        </div>
                      </div>

                      <div>
                        <div className="flex items-center justify-between text-sm mb-1">
                          <span className="text-muted-foreground">Yearly</span>
                          <span className={stock.performance.yearly >= 0 ? "text-emerald-500" : "text-rose-500"}>
                            {stock.performance.yearly >= 0 ? "+" : ""}{stock.performance.yearly}%
                          </span>
                        </div>
                        <div className="h-2 bg-muted rounded-full overflow-hidden">
                          <div 
                            className={stock.performance.yearly >= 0 ? "bg-emerald-500" : "bg-rose-500"} 
                            style={{ width: `${Math.min(Math.abs(stock.performance.yearly) * 2, 100)}%` }}
                            />
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-2 mt-6">
                      <Button className="w-full" onClick={() => setLoginDialogOpen(true)}>
                        Add to Watchlist
                      </Button>
                      <Button variant="outline" className="w-full" onClick={() => setLoginDialogOpen(true)}>
                        Set Alert
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="chart" className="m-0">
              <div className="p-6 pt-4">
                <div className="flex items-center justify-between mb-4">
                  <div className="space-x-1">
                    <Button size="sm" variant="outline" className="h-7 px-3">1D</Button>
                    <Button size="sm" variant="outline" className="h-7 px-3">1W</Button>
                    <Button size="sm" variant="outline" className="h-7 px-3">1M</Button>
                    <Button size="sm" variant="outline" className="h-7 px-3">3M</Button>
                    <Button size="sm" variant="secondary" className="h-7 px-3">1Y</Button>
                    <Button size="sm" variant="outline" className="h-7 px-3">5Y</Button>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button size="sm" variant="outline" className="h-7">
                      <Info className="h-3.5 w-3.5 mr-1" />
                      Indicators
                    </Button>
                    <Button size="sm" variant="outline" className="h-7">
                      <FileText className="h-3.5 w-3.5 mr-1" />
                      Compare
                    </Button>
                  </div>
                </div>

                <div className="h-[300px] border p-4 rounded-lg">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart
                      data={chartData}
                      margin={{
                        top: 10,
                        right: 10,
                        left: 0,
                        bottom: 0,
                      }}
                    >
                      <CartesianGrid strokeDasharray="3 3" stroke="#888" strokeOpacity={0.1} />
                      <XAxis dataKey="date" />
                      <YAxis
                        domain={[
                          (dataMin: number) => Math.floor(dataMin * 0.95),
                          (dataMax: number) => Math.ceil(dataMax * 1.05)
                        ]}
                        tickFormatter={(value) => `$${value.toFixed(0)}`}
                      />
                      <Tooltip
                        formatter={(value: number) => [`$${value.toFixed(2)}`, 'Price']}
                      />
                      <Area
                        type="monotone"
                        dataKey="price"
                        stroke={stock.change >= 0 ? "#10b981" : "#ef4444"}
                        fill={stock.change >= 0 ? "#10b98120" : "#ef444420"}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>

                <div className="mt-6">
                  <h3 className="text-lg font-medium mb-4">Recent Price Movement</h3>
                  <div className="h-[200px] border p-4 rounded-lg">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart
                        data={dailyData}
                        margin={{
                          top: 5,
                          right: 10,
                          left: 0,
                          bottom: 5,
                        }}
                      >
                        <CartesianGrid strokeDasharray="3 3" stroke="#888" strokeOpacity={0.1} />
                        <XAxis dataKey="time" />
                        <YAxis
                          domain={[
                            (dataMin: number) => Math.floor(dataMin * 0.998),
                            (dataMax: number) => Math.ceil(dataMax * 1.002)
                          ]}
                          tickFormatter={(value) => `$${value.toFixed(0)}`}
                        />
                        <Tooltip
                          formatter={(value: number) => [`$${value.toFixed(2)}`, 'Price']}
                        />
                        <Line
                          type="monotone"
                          dataKey="price"
                          stroke={stock.change >= 0 ? "#10b981" : "#ef4444"}
                          strokeWidth={2}
                          dot={false}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="financials" className="m-0">
              <div className="p-6 pt-4">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-medium">Financial Performance</h3>
                  <div className="flex items-center gap-2">
                    <Button size="sm" variant="secondary" className="h-7">Quarterly</Button>
                    <Button size="sm" variant="outline" className="h-7">Annual</Button>
                  </div>
                </div>

                <div className="space-y-6">
                  <div>
                    <h4 className="text-sm font-medium mb-2">Revenue ($ Million)</h4>
                    <div className="h-[200px] border p-4 rounded-lg">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart
                          data={stock.financials.quarters.map((quarter, index) => ({
                            quarter,
                            revenue: stock.financials.revenue[index]
                          }))}
                          margin={{
                            top: 5,
                            right: 10,
                            left: 0,
                            bottom: 5,
                          }}
                        >
                          <CartesianGrid strokeDasharray="3 3" stroke="#888" strokeOpacity={0.1} />
                          <XAxis dataKey="quarter" />
                          <YAxis tickFormatter={(value) => `$${value}`} />
                          <Tooltip formatter={(value: number) => [`$${value.toFixed(1)}B`, 'Revenue']} />
                          <Bar dataKey="revenue" fill="hsl(var(--chart-1))" radius={[4, 4, 0, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-sm font-medium mb-2">Net Income ($ Million)</h4>
                    <div className="h-[200px] border p-4 rounded-lg">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart
                          data={stock.financials.quarters.map((quarter, index) => ({
                            quarter,
                            profit: stock.financials.profit[index]
                          }))}
                          margin={{
                            top: 5,
                            right: 10,
                            left: 0,
                            bottom: 5,
                          }}
                        >
                          <CartesianGrid strokeDasharray="3 3" stroke="#888" strokeOpacity={0.1} />
                          <XAxis dataKey="quarter" />
                          <YAxis tickFormatter={(value) => `$${value}`} />
                          <Tooltip formatter={(value: number) => [`$${value.toFixed(1)}B`, 'Net Income']} />
                          <Bar dataKey="profit" fill="hsl(var(--chart-2))" radius={[4, 4, 0, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                    <div className="border rounded-lg p-4">
                      <h4 className="text-sm text-muted-foreground mb-1">Profit Margin</h4>
                      <p className="text-2xl font-bold">
                        {((stock.financials.profit[0] / stock.financials.revenue[0]) * 100).toFixed(1)}%
                      </p>
                      <div className={cn(
                        "text-xs flex items-center mt-1",
                        ((stock.financials.profit[0] / stock.financials.revenue[0]) > 
                        (stock.financials.profit[1] / stock.financials.revenue[1])) 
                          ? "text-emerald-500" 
                          : "text-rose-500"
                      )}>
                        {((stock.financials.profit[0] / stock.financials.revenue[0]) > 
                        (stock.financials.profit[1] / stock.financials.revenue[1])) 
                          ? <TrendingUp className="h-3 w-3 mr-1" /> 
                          : <TrendingDown className="h-3 w-3 mr-1" />}
                        {Math.abs((
                          ((stock.financials.profit[0] / stock.financials.revenue[0]) - 
                          (stock.financials.profit[1] / stock.financials.revenue[1])) / 
                          (stock.financials.profit[1] / stock.financials.revenue[1])
                        ) * 100).toFixed(1)}% vs previous quarter
                      </div>
                    </div>

                    <div className="border rounded-lg p-4">
                      <h4 className="text-sm text-muted-foreground mb-1">Revenue Growth</h4>
                      <p className="text-2xl font-bold">
                        {((stock.financials.revenue[0] / stock.financials.revenue[1] - 1) * 100).toFixed(1)}%
                      </p>
                      <div className={cn(
                        "text-xs flex items-center mt-1",
                        stock.financials.revenue[0] > stock.financials.revenue[1] 
                          ? "text-emerald-500" 
                          : "text-rose-500"
                      )}>
                        {stock.financials.revenue[0] > stock.financials.revenue[1] 
                          ? <TrendingUp className="h-3 w-3 mr-1" /> 
                          : <TrendingDown className="h-3 w-3 mr-1" />}
                        Quarter over quarter
                      </div>
                    </div>

                    <div className="border rounded-lg p-4">
                      <h4 className="text-sm text-muted-foreground mb-1">Earnings Per Share</h4>
                      <p className="text-2xl font-bold">
                        ${(stock.price / stock.pe).toFixed(2)}
                      </p>
                      <div className={cn(
                        "text-xs flex items-center mt-1",
                        stock.financials.profit[0] > stock.financials.profit[1] 
                          ? "text-emerald-500" 
                          : "text-rose-500"
                      )}>
                        {stock.financials.profit[0] > stock.financials.profit[1] 
                          ? <TrendingUp className="h-3 w-3 mr-1" /> 
                          : <TrendingDown className="h-3 w-3 mr-1" />}
                        {Math.abs((
                          (stock.financials.profit[0] - stock.financials.profit[1]) / 
                          stock.financials.profit[1]
                        ) * 100).toFixed(1)}% vs previous quarter
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="news" className="m-0">
              <div className="p-6 pt-4">
                <h3 className="text-lg font-medium mb-4">Latest News</h3>
                <div className="space-y-4">
                  {stock.news.map((item) => (
                    <div key={item.id} className="border rounded-lg p-4 hover:border-primary transition-colors">
                      <div className="flex justify-between items-start">
                        <h4 className="font-medium">{item.title}</h4>
                        <div className="flex items-center text-muted-foreground text-xs ml-4">
                          <Clock className="h-3 w-3 mr-1" />
                          {item.date}
                        </div>
                      </div>
                      <div className="flex items-center justify-between mt-2">
                        <span className="text-sm text-muted-foreground">{item.source}</span>
                        <Button variant="ghost" size="sm" className="h-7 px-2 text-xs" asChild>
                          <a href={item.url} target="_blank" rel="noopener noreferrer">
                            Read More <ArrowRight className="h-3 w-3 ml-1" />
                          </a>
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </TabsContent>

            <TabsContent value="analysis" className="m-0">
              <div className="p-6 pt-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="text-lg font-medium mb-4">Analyst Recommendations</h3>
                    <div className="h-[200px] mb-6">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={recommendationData}
                            cx="50%"
                            cy="50%"
                            labelLine={false}
                            outerRadius={80}
                            fill="#8884d8"
                            dataKey="value"
                            label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                          >
                            {recommendationData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                          </Pie>
                          <Tooltip />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center">
                          <div className="w-3 h-3 rounded-full bg-emerald-500 mr-2"></div>
                          <span>Buy</span>
                        </div>
                        <span className="font-medium">{stock.recommendations.buy}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center">
                          <div className="w-3 h-3 rounded-full bg-indigo-500 mr-2"></div>
                          <span>Hold</span>
                        </div>
                        <span className="font-medium">{stock.recommendations.hold}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center">
                          <div className="w-3 h-3 rounded-full bg-rose-500 mr-2"></div>
                          <span>Sell</span>
                        </div>
                        <span className="font-medium">{stock.recommendations.sell}</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-medium mb-4">Price Targets</h3>
                    <div className="border rounded-lg p-4 mb-4">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm text-muted-foreground">Low</span>
                        <span className="text-sm text-muted-foreground">Average</span>
                        <span className="text-sm text-muted-foreground">High</span>
                      </div>
                      <div className="relative h-2 bg-muted rounded-full mb-2">
                        <div 
                          className="absolute h-4 w-4 rounded-full bg-rose-500 top-1/2 -translate-y-1/2"
                          style={{ left: `${((stock.targetPrice.low - stock.low52) / (stock.high52 - stock.low52)) * 100}%` }}
                        ></div>
                        <div 
                          className="absolute h-4 w-4 rounded-full bg-indigo-500 top-1/2 -translate-y-1/2"
                          style={{ left: `${((stock.targetPrice.average - stock.low52) / (stock.high52 - stock.low52)) * 100}%` }}
                        ></div>
                        <div 
                          className="absolute h-4 w-4 rounded-full bg-emerald-500 top-1/2 -translate-y-1/2"
                          style={{ left: `${((stock.targetPrice.high - stock.low52) / (stock.high52 - stock.low52)) * 100}%` }}
                        ></div>
                        <div 
                          className="absolute h-6 w-2 bg-foreground rounded-full top-1/2 -translate-y-1/2"
                          style={{ left: `${((stock.price - stock.low52) / (stock.high52 - stock.low52)) * 100}%` }}
                        ></div>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="font-medium">${stock.targetPrice.low.toFixed(2)}</span>
                        <span className="font-medium">${stock.targetPrice.average.toFixed(2)}</span>
                        <span className="font-medium">${stock.targetPrice.high.toFixed(2)}</span>
                      </div>
                    </div>

                    <div className="border rounded-lg p-4">
                      <h4 className="font-medium mb-3">Upside Potential</h4>
                      <div className="space-y-3">
                        <div>
                          <div className="flex items-center justify-between text-sm mb-1">
                            <span className="text-muted-foreground">Current to Low Target</span>
                            <span className={stock.targetPrice.low > stock.price ? "text-emerald-500" : "text-rose-500"}>
                              {((stock.targetPrice.low / stock.price - 1) * 100).toFixed(2)}%
                            </span>
                          </div>
                          <div className="h-2 bg-muted rounded-full overflow-hidden">
                            <div 
                              className={stock.targetPrice.low > stock.price ? "bg-emerald-500" : "bg-rose-500"} 
                              style={{ width: `${Math.min(Math.abs((stock.targetPrice.low / stock.price - 1) * 100), 100)}%` }}
                            />
                          </div>
                        </div>

                        <div>
                          <div className="flex items-center justify-between text-sm mb-1">
                            <span className="text-muted-foreground">Current to Average Target</span>
                            <span className={stock.targetPrice.average > stock.price ? "text-emerald-500" : "text-rose-500"}>
                              {((stock.targetPrice.average / stock.price - 1) * 100).toFixed(2)}%
                            </span>
                          </div>
                          <div className="h-2 bg-muted rounded-full overflow-hidden">
                            <div 
                              className={stock.targetPrice.average > stock.price ? "bg-emerald-500" : "bg-rose-500"} 
                              style={{ width: `${Math.min(Math.abs((stock.targetPrice.average / stock.price - 1) * 100), 100)}%` }}
                            />
                          </div>
                        </div>

                        <div>
                          <div className="flex items-center justify-between text-sm mb-1">
                            <span className="text-muted-foreground">Current to High Target</span>
                            <span className={stock.targetPrice.high > stock.price ? "text-emerald-500" : "text-rose-500"}>
                              {((stock.targetPrice.high / stock.price - 1) * 100).toFixed(2)}%
                            </span>
                          </div>
                          <div className="h-2 bg-muted rounded-full overflow-hidden">
                            <div 
                              className={stock.targetPrice.high > stock.price ? "bg-emerald-500" : "bg-rose-500"} 
                              style={{ width: `${Math.min(Math.abs((stock.targetPrice.high / stock.price - 1) * 100), 100)}%` }}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </DialogContent>
      </Dialog>

      <LoginDialog 
        open={loginDialogOpen} 
        onOpenChange={setLoginDialogOpen} 
      />
    </>
  )
}