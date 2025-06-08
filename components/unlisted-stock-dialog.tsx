"use client"

import { useState } from "react"
import { UnlistedStock } from "@/lib/data"
import { Building2, Globe, Users, DollarSign, Calendar, Package, MapPin, ExternalLink } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription
} from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { LoginDialog } from "@/components/login-dialog"
import { useAuth } from "@/components/auth-provider"
import Image from "next/image"

interface UnlistedStockDialogProps {
  stock: UnlistedStock
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function UnlistedStockDialog({ stock, open, onOpenChange }: UnlistedStockDialogProps) {
  const [loginDialogOpen, setLoginDialogOpen] = useState(false)
  const { user } = useAuth()

  return (
    <>
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="sm:max-w-[800px]">
          <DialogHeader>
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                {stock.logo ? (
                  <div className="relative h-12 w-12 rounded-full overflow-hidden bg-muted">
                    <Image 
                      src={stock.logo} 
                      alt={stock.name} 
                      fill 
                      className="object-contain p-1"
                    />
                  </div>
                ) : (
                  <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <Building2 className="h-6 w-6 text-primary" />
                  </div>
                )}
                <div>
                  <DialogTitle className="text-2xl">{stock.name}</DialogTitle>
                  <DialogDescription className="flex items-center mt-1">
                    {stock.sector} · {stock.country}
                    <Badge variant="outline" className="ml-2">
                      {stock.stage}
                    </Badge>
                  </DialogDescription>
                </div>
              </div>
              
              <div className="flex flex-col items-end">
                <div className="text-2xl font-bold">${(stock.valuation / 1000000000).toFixed(1)}B</div>
                <div className="text-sm text-muted-foreground">Valuation</div>
              </div>
            </div>
          </DialogHeader>
          
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-medium mb-2">About</h3>
              <p className="text-muted-foreground">
                {stock.description}
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                  <DollarSign className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Total Funding</p>
                  <p className="font-medium">${(stock.funding / 1000000000).toFixed(2)}B</p>
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                  <Calendar className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Founded</p>
                  <p className="font-medium">{stock.foundedYear}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                  <Users className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Employees</p>
                  <p className="font-medium">{stock.employees.toLocaleString()}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                  <Package className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">CEO</p>
                  <p className="font-medium">{stock.ceo}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                  <MapPin className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Headquarters</p>
                  <p className="font-medium">{stock.country}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                  <Globe className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Website</p>
                  <p className="font-medium">
                    <a 
                      href={`https://${stock.website}`} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-primary hover:underline flex items-center"
                    >
                      {stock.website}
                      <ExternalLink className="h-3 w-3 ml-1" />
                    </a>
                  </p>
                </div>
              </div>
            </div>
            
            <div>
              <h3 className="text-lg font-medium mb-2">Key Investors</h3>
              <div className="flex flex-wrap gap-2">
                {stock.investors.map((investor, index) => (
                  <Badge key={index} variant="secondary">
                    {investor}
                  </Badge>
                ))}
              </div>
            </div>
            
            <Separator />
            
            <div>
              <h3 className="text-lg font-medium mb-4">IPO Potential</h3>
              <div className="grid grid-cols-3 gap-4">
                <div className="border rounded-lg p-4 text-center">
                  <p className="text-sm text-muted-foreground mb-1">Estimated Timeline</p>
                  <p className="font-bold">2023-2024</p>
                </div>
                <div className="border rounded-lg p-4 text-center">
                  <p className="text-sm text-muted-foreground mb-1">Market Readiness</p>
                  <p className="font-bold text-amber-500">Medium</p>
                </div>
                <div className="border rounded-lg p-4 text-center">
                  <p className="text-sm text-muted-foreground mb-1">Investor Interest</p>
                  <p className="font-bold text-emerald-500">High</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="flex gap-4 mt-2">
            <Button 
              className="flex-1" 
              onClick={() => !user && setLoginDialogOpen(true)}
            >
              Track Company
            </Button>
            <Button 
              variant="outline" 
              className="flex-1"
              onClick={() => !user && setLoginDialogOpen(true)}
            >
              Set IPO Alert
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      <LoginDialog 
        open={loginDialogOpen} 
        onOpenChange={setLoginDialogOpen} 
      />
    </>
  )
}