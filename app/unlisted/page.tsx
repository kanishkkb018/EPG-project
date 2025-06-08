import { Metadata } from "next"
import { Building2, Filter, Search, SlidersHorizontal, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { UnlistedStockDialog } from "@/components/unlisted-stock-dialog"
import { getUnlistedStocks } from "@/lib/data"
import Link from "next/link"
import Image from "next/image"
import { cn } from "@/lib/utils"

export const metadata: Metadata = {
  title: "Unlisted Stocks - StockVue",
  description: "Discover and research unlisted companies and pre-IPO investment opportunities",
}

export default function UnlistedPage() {
  const unlistedStocks = getUnlistedStocks()
  
  return (
    <div className="container px-4 py-6 md:py-10 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Unlisted Stocks</h1>
          <p className="text-muted-foreground mt-1">
            Discover promising private companies before they go public
          </p>
        </div>
        <div className="flex items-center gap-2 w-full md:w-auto">
          <div className="relative w-full md:w-[300px]">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search companies..."
              className="pl-8 w-full"
            />
          </div>
          <Button variant="outline" size="icon">
            <Filter className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="icon">
            <SlidersHorizontal className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <Tabs defaultValue="all" className="space-y-6">
        <div className="flex justify-between items-center">
          <TabsList>
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="tech">Tech</TabsTrigger>
            <TabsTrigger value="fintech">Fintech</TabsTrigger>
            <TabsTrigger value="ai">AI</TabsTrigger>
            <TabsTrigger value="health">Health</TabsTrigger>
          </TabsList>
        </div>
        
        <div className="flex flex-wrap gap-2 mb-2">
          <Button variant="secondary" size="sm" className="rounded-full h-7 px-3">
            Pre-IPO <X className="h-3.5 w-3.5 ml-1" />
          </Button>
          <Button variant="secondary" size="sm" className="rounded-full h-7 px-3">
            Valuation:$10B <X className="h-3.5 w-3.5 ml-1" />
          </Button>
          <Button variant="outline" size="sm" className="rounded-full h-7 px-3">
            + Add Filter
          </Button>
        </div>
        
        <TabsContent value="all" className="mt-0">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {unlistedStocks.map((stock) => (
              <Link href={`/unlisted/${stock.id}`} key={stock.id} className="group">
                <Card className="h-full overflow-hidden hover:border-primary/50 transition-colors">
                  <CardHeader className="pb-2">
                    <div className="flex justify-between items-start">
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
                            <Building2 className="h-5 w-5 text-primary" />
                          </div>
                        )}
                        <div>
                          <CardTitle className="text-xl">{stock.name}</CardTitle>
                          <CardDescription>{stock.sector}</CardDescription>
                        </div>
                      </div>
                      <Badge variant={getBadgeVariantForStage(stock.stage)}>
                        {stock.stage}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="pb-2">
                    <p className="text-sm text-muted-foreground line-clamp-3 mb-4">
                      {stock.description}
                    </p>
                    <div className="grid grid-cols-2 gap-y-2 text-sm">
                      <div>
                        <p className="text-muted-foreground">Valuation</p>
                        <p className="font-medium">${(stock.valuation / 1000000000).toFixed(1)}B</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Founded</p>
                        <p className="font-medium">{stock.foundedYear}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Funding</p>
                        <p className="font-medium">${(stock.funding / 1000000000).toFixed(1)}B</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Employees</p>
                        <p className="font-medium">{stock.employees.toLocaleString()}</p>
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter className="pt-2">
                    <div className="flex items-center justify-between w-full">
                      <div className="text-sm text-muted-foreground">
                        {stock.country}
                      </div>
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        className="text-primary group-hover:bg-primary/10"
                      >
                        View Details
                      </Button>
                    </div>
                  </CardFooter>
                </Card>
              </Link>
            ))}
          </div>
        </TabsContent>
        <TabsContent value="tech">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {unlistedStocks
              .filter(stock => stock.sector === 'Technology')
              .map((stock) => (
                <Link href={`/unlisted/${stock.id}`} key={stock.id} className="group">
                  <Card className="h-full overflow-hidden hover:border-primary/50 transition-colors">
                    <CardHeader className="pb-2">
                      <div className="flex justify-between items-start">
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
                              <Building2 className="h-5 w-5 text-primary" />
                            </div>
                          )}
                          <div>
                            <CardTitle className="text-xl">{stock.name}</CardTitle>
                            <CardDescription>{stock.sector}</CardDescription>
                          </div>
                        </div>
                        <Badge variant={getBadgeVariantForStage(stock.stage)}>
                          {stock.stage}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="pb-2">
                      <p className="text-sm text-muted-foreground line-clamp-3 mb-4">
                        {stock.description}
                      </p>
                      <div className="grid grid-cols-2 gap-y-2 text-sm">
                        <div>
                          <p className="text-muted-foreground">Valuation</p>
                          <p className="font-medium">${(stock.valuation / 1000000000).toFixed(1)}B</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Founded</p>
                          <p className="font-medium">{stock.foundedYear}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Funding</p>
                          <p className="font-medium">${(stock.funding / 1000000000).toFixed(1)}B</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Employees</p>
                          <p className="font-medium">{stock.employees.toLocaleString()}</p>
                        </div>
                      </div>
                    </CardContent>
                    <CardFooter className="pt-2">
                      <div className="flex items-center justify-between w-full">
                        <div className="text-sm text-muted-foreground">
                          {stock.country}
                        </div>
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          className="text-primary group-hover:bg-primary/10"
                        >
                          View Details
                        </Button>
                      </div>
                    </CardFooter>
                  </Card>
                </Link>
              ))}
          </div>
        </TabsContent>
        <TabsContent value="fintech">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {unlistedStocks
              .filter(stock => stock.sector === 'Fintech')
              .map((stock) => (
                <Link href={`/unlisted/${stock.id}`} key={stock.id} className="group">
                  <Card className="h-full overflow-hidden hover:border-primary/50 transition-colors">
                    <CardHeader className="pb-2">
                      <div className="flex justify-between items-start">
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
                              <Building2 className="h-5 w-5 text-primary" />
                            </div>
                          )}
                          <div>
                            <CardTitle className="text-xl">{stock.name}</CardTitle>
                            <CardDescription>{stock.sector}</CardDescription>
                          </div>
                        </div>
                        <Badge variant={getBadgeVariantForStage(stock.stage)}>
                          {stock.stage}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="pb-2">
                      <p className="text-sm text-muted-foreground line-clamp-3 mb-4">
                        {stock.description}
                      </p>
                      <div className="grid grid-cols-2 gap-y-2 text-sm">
                        <div>
                          <p className="text-muted-foreground">Valuation</p>
                          <p className="font-medium">${(stock.valuation / 1000000000).toFixed(1)}B</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Founded</p>
                          <p className="font-medium">{stock.foundedYear}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Funding</p>
                          <p className="font-medium">${(stock.funding / 1000000000).toFixed(1)}B</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Employees</p>
                          <p className="font-medium">{stock.employees.toLocaleString()}</p>
                        </div>
                      </div>
                    </CardContent>
                    <CardFooter className="pt-2">
                      <div className="flex items-center justify-between w-full">
                        <div className="text-sm text-muted-foreground">
                          {stock.country}
                        </div>
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          className="text-primary group-hover:bg-primary/10"
                        >
                          View Details
                        </Button>
                      </div>
                    </CardFooter>
                  </Card>
                </Link>
              ))}
          </div>
        </TabsContent>
        <TabsContent value="ai">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Sample AI companies would be shown here */}
            <div className="col-span-3 text-center py-8">
              <p className="text-muted-foreground">No AI companies found matching your filters.</p>
            </div>
          </div>
        </TabsContent>
        <TabsContent value="health">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Sample Health companies would be shown here */}
            <div className="col-span-3 text-center py-8">
              <p className="text-muted-foreground">No Health companies found matching your filters.</p>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}

function getBadgeVariantForStage(stage: string): "default" | "secondary" | "outline" | "destructive" {
  switch (stage) {
    case 'Seed':
      return 'outline'
    case 'Series A':
      return 'outline'
    case 'Series B':
      return 'secondary'
    case 'Series C':
      return 'secondary'
    case 'Series D':
      return 'default'
    case 'Pre-IPO':
      return 'default'
    default:
      return 'outline'
  }
}