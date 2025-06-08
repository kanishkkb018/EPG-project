"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { BarChart3, BellIcon, CreditCard, Layers, LineChart, Menu, Search, UserIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ThemeToggle } from "@/components/theme-toggle"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { useAuth } from "./auth-provider"
import { cn } from "@/lib/utils"
import { UserMenu } from "./user-menu"

export default function Navbar() {
  const pathname = usePathname()
  const { user } = useAuth()

  const routes = [
    {
      name: "Dashboard",
      path: "/dashboard",
      icon: <BarChart3 className="h-4 w-4 mr-2" />,
    },
    // {
    //   name: "Stocks",
    //   path: "/stocks",
    //   icon: <LineChart className="h-4 w-4 mr-2" />,
    // },
    {
      name: "Unlisted",
      path: "/unlisted",
      icon: <Layers className="h-4 w-4 mr-2" />,
    },
    {
      name: "About Us",
      path: "/about",
      icon: <Layers className="h-4 w-4 mr-2" />,
    },
    // {
    //   name: "Watchlist",
    //   path: "/watchlist",
    //   icon: <CreditCard className="h-4 w-4 mr-2" />,
    // },
    {
      name: "Features",
      path: "/feature",
      icon: <CreditCard className="h-4 w-4 mr-2" />,
    },
    {
      name: "Info",
      path: "/blogs",
      icon: <CreditCard className="h-4 w-4 mr-2" />,
    }
  ]

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center px-4 sm:px-6">
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" size="icon" className="mr-4 md:hidden">
              <Menu className="h-4 w-4" />
              <span className="sr-only">Toggle Menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="pr-0">
            <div className="px-7 flex flex-col gap-4 mt-4">
              {routes.map((route) => (
                <Link
                  key={route.path}
                  href={route.path}
                  className={cn(
                    "flex items-center text-sm font-medium transition-colors hover:text-primary",
                    pathname === route.path
                      ? "text-primary"
                      : "text-muted-foreground"
                  )}
                >
                  {route.icon}
                  {route.name}
                </Link>
              ))}
            </div>
          </SheetContent>
        </Sheet>
        <Link href="/" className="flex items-center gap-2 mr-6">
          <LineChart className="h-6 w-6" />
          <span className="hidden font-bold sm:inline-block">EPG</span>
        </Link>
        <nav className="hidden md:flex items-center gap-6 text-sm">
          {routes.map((route) => (
            <Link
              key={route.path}
              href={route.path}
              className={cn(
                "transition-colors hover:text-primary flex items-center",
                pathname === route.path
                  ? "text-primary font-medium"
                  : "text-muted-foreground"
              )}
            >
              {route.icon}
              {route.name}
            </Link>
          ))}
        </nav>
        <div className="flex items-center ml-auto gap-4">
          <form className="hidden md:flex items-center relative w-40 lg:w-64">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search..."
              className="pl-8 bg-background w-full"
            />
          </form>
          <ThemeToggle />
          <Button variant="outline" size="icon" className="relative">
            <BellIcon className="h-4 w-4" />
            <span className="absolute top-0 right-0 h-2 w-2 rounded-full bg-destructive" />
          </Button>
          {user ? (
            <UserMenu />
          ) : (
            <Button asChild size="sm">
              <Link href="/login">Login</Link>
            </Button>
          )}
        </div>
      </div>
    </header>
  )
}