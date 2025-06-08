"use client"

import { Metadata } from "next"
import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { PlusCircle, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { useAuth } from "@/components/auth-provider"
import { StockTable } from "@/components/stock-table"
import { getStocks } from "@/lib/data"

export default function WatchlistPage() {
  const router = useRouter()
  const { user } = useAuth()
  const [isLoaded, setIsLoaded] = useState(false)
  
  useEffect(() => {
    setIsLoaded(true)
    if (!user && isLoaded) {
      router.push("/login")
    }
  }, [user, router, isLoaded])
  
  // In a real app, we would fetch the user's watchlist from the database
  // For now, we'll use the first 3 stocks as a mock watchlist
  const watchlistStocks = getStocks().slice(0, 3)
  
  if (!isLoaded) {
    return null
  }
  
  if (!user) {
    return null
  }
  
  return (
    <div className="container px-4 py-6 md:py-10 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Your Watchlist</h1>
          <p className="text-muted-foreground mt-1">
            Track and monitor stocks you're interested in
          </p>
        </div>
        <Button>
          <PlusCircle className="h-4 w-4 mr-2" />
          Add Stocks
        </Button>
      </div>
      
      {watchlistStocks.length > 0 ? (
        <div className="rounded-lg border overflow-hidden">
          <StockTable stocks={watchlistStocks} />
        </div>
      ) : (
        <Alert>
          <AlertTitle>No stocks in your watchlist</AlertTitle>
          <AlertDescription>
            Add stocks to your watchlist to track their performance and get notifications about price changes.
          </AlertDescription>
        </Alert>
      )}
      
      <div className="mt-10">
        <h2 className="text-2xl font-bold tracking-tight mb-4">Alerts</h2>
        <div className="space-y-4">
          <div className="border rounded-lg p-4 flex items-center justify-between">
            <div>
              <h3 className="font-medium">Price Alert: AAPL</h3>
              <p className="text-sm text-muted-foreground">Alert when price exceeds $190.00</p>
            </div>
            <Button variant="ghost" size="sm">
              <X className="h-4 w-4" />
            </Button>
          </div>
          <div className="border rounded-lg p-4 flex items-center justify-between">
            <div>
              <h3 className="font-medium">Price Alert: MSFT</h3>
              <p className="text-sm text-muted-foreground">Alert when price drops below $375.00</p>
            </div>
            <Button variant="ghost" size="sm">
              <X className="h-4 w-4" />
            </Button>
          </div>
          <div className="border rounded-lg p-4 flex items-center justify-between">
            <div>
              <h3 className="font-medium">Earnings Alert: TSLA</h3>
              <p className="text-sm text-muted-foreground">Notify 1 day before earnings announcement</p>
            </div>
            <Button variant="ghost" size="sm">
              <X className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}