"use client";


import React from 'react';
// import Navbar from '@/components/Navbar';
import Hero from '@/components/ui/Hero';
import InvestmentProcess from '@/components/ui/InvestmentProcess';
import UnlistedShares from '@/components/ui/UnlistedShares';
import NewsSection from '@/components/ui/NewsSection';
import Benefits from '@/components/ui/Benefits';
import StockTicker from '@/components/ui/StockTicker';
import { AppleCardsCarouselDemo } from '@/components/ui/article';
import StocksSection from '@/components/ui/StocksSection';
// import { Globe } from '@/components/magicui/globe';
import WorldSection from '@/components/ui/worldSection';
import { WorldMapDemo } from '@/components/ui/WorldMapDemo';
import Growth from '@/components/ui/growth';
import TradingViewWidget from "@/components/ui/TradingViewWidget";
import { GlowingEffectDemo } from '@/components/ui/GlowingEffectCard';
import Testimonials from '@/components/ui/testimonials';
import { MainLogoCarousel } from '@/components/ui/MainLogoCarousel';
import { ChevronRight, LineChart, Layers, TrendingUp, PieChart, Award, Sparkles, Globe, Users } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

const Index = () => {
  
  return (
    <div className="min-h-screen bg-background">
      <Hero />
      <MainLogoCarousel/>
      <div className="w-[40rem] relative mx-auto mb-0">
        <div className="absolute inset-x-20 top-0 bg-gradient-to-r from-transparent via-indigo-500 to-transparent h-[2px] w-3/4 blur-sm" />
        <div className="absolute inset-x-20 top-0 bg-gradient-to-r from-transparent via-indigo-500 to-transparent h-px w-3/4" />
        <div className="absolute inset-x-60 top-0 bg-gradient-to-r from-transparent via-sky-500 to-transparent h-[3px] w-1/4 blur-sm" />
        <div className="absolute inset-x-60 top-0 bg-gradient-to-r from-transparent via-sky-500 to-transparent h-px w-1/4" />
 </div>
      <GlowingEffectDemo/>
      <StockTicker />
      <UnlistedShares />
      {/* <StocksSection/> */}
      <InvestmentProcess />
      <Benefits />
      
      <Growth/>
      <div className='bg-[radial-gradient(61.17%_178.53%_at_38.83%_-13.54%,#3B3B3B_0%,#AD8211_12.61%,#FFE6A4_50%,#AD8211_80%,#FFE6A4_100%)] p-1 overflow-hidden bg-black' style={{ width: "100%", height: "80vh" }}>
      <TradingViewWidget />
      </div>
      <div className="w-[40rem] relative mx-auto -mt-1">
        <div className="absolute inset-x-20 top-0 bg-gradient-to-r from-transparent via-indigo-500 to-transparent h-[2px] w-3/4 blur-sm" />
        <div className="absolute inset-x-20 top-0 bg-gradient-to-r from-transparent via-indigo-500 to-transparent h-px w-3/4" />
        <div className="absolute inset-x-60 top-0 bg-gradient-to-r from-transparent via-sky-500 to-transparent h-[3px] w-1/4 blur-sm" />
        <div className="absolute inset-x-60 top-0 bg-gradient-to-r from-transparent via-sky-500 to-transparent h-px w-1/4" />
 </div>
<section className="bg-black py-12 md:py-16">
        <div className="container px-4 max-w-7xl mx-auto">
          <div className="text-center mb-10 md:mb-16">
            <h2 className="text-3xl font-bold tracking-tight mb-4">Our other services</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Get access to professional-grade stock analysis tools and insights that were previously only available to institutional investors.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
  <Card>
    <CardHeader>
      <LineChart className="h-8 w-8 mb-2 text-primary" />
      <CardTitle>Financial Planning</CardTitle>
      <CardDescription>Comprehensive financial roadmap</CardDescription>
    </CardHeader>
    <CardContent>
      <p className="text-sm text-muted-foreground">
        Income vs. expenses analysis<br />
        Cash flow forecasting<br />
        Goal-based planning (education, wedding, retirement)
      </p>
    </CardContent>
  </Card>

  <Card>
    <CardHeader>
      <PieChart className="h-8 w-8 mb-2 text-primary" />
      <CardTitle>Investment Management</CardTitle>
      <CardDescription>Customized investment portfolios</CardDescription>
    </CardHeader>
    <CardContent>
      <p className="text-sm text-muted-foreground">
        Asset allocation strategy<br />
        Mutual funds, equities, bonds, REITs, ETFs<br />
        Regular portfolio review and rebalancing
      </p>
    </CardContent>
  </Card>

  <Card>
    <CardHeader>
      <Layers className="h-8 w-8 mb-2 text-primary" />
      <CardTitle>Tax Planning</CardTitle>
      <CardDescription>Tax-efficient investment strategies</CardDescription>
    </CardHeader>
    <CardContent>
      <p className="text-sm text-muted-foreground">
        Capital gains/loss optimization<br />
        Year-round tax-saving advisory (80C, 80D, etc.)<br />
        Coordination with tax consultants/filing partners
      </p>
    </CardContent>
  </Card>

  <Card>
    <CardHeader>
      <TrendingUp className="h-8 w-8 mb-2 text-primary" />
      <CardTitle>Retirement Planning</CardTitle>
      <CardDescription>Retirement corpus calculation</CardDescription>
    </CardHeader>
    <CardContent>
      <p className="text-sm text-muted-foreground">
        NPS, EPF, PPF, annuity plans<br />
        Inflation-adjusted strategy<br />
        Drawdown strategies post-retirement
      </p>
    </CardContent>
  </Card>

  <Card>
    <CardHeader>
      <Sparkles className="h-8 w-8 mb-2 text-primary" />
      <CardTitle>Risk Management & Insurance Advisory</CardTitle>
      <CardDescription>Life and health insurance assessment</CardDescription>
    </CardHeader>
    <CardContent>
      <p className="text-sm text-muted-foreground">
        General insurance (property, vehicle, travel)<br />
        Coverage gap analysis<br />
        Term plans, ULIPs, critical illness, etc.
      </p>
    </CardContent>
  </Card>

  <Card>
    <CardHeader>
      <Award className="h-8 w-8 mb-2 text-primary" />
      <CardTitle>Estate Planning & Succession</CardTitle>
      <CardDescription>Will creation and management</CardDescription>
    </CardHeader>
    <CardContent>
      <p className="text-sm text-muted-foreground">
        Trust establishment<br />
        Inheritance and family wealth transfer<br />
        Legal and tax structuring of estates
      </p>
    </CardContent>
  </Card>

  <Card>
    <CardHeader>
      <TrendingUp className="h-8 w-8 mb-2 text-primary" />
      <CardTitle>Loan & Credit Advisory</CardTitle>
      <CardDescription>Home, personal & business loans</CardDescription>
    </CardHeader>
    <CardContent>
      <p className="text-sm text-muted-foreground">
        Interest rate negotiation<br />
        Credit score improvement guidance
      </p>
    </CardContent>
  </Card>

  <Card>
    <CardHeader>
      <Layers className="h-8 w-8 mb-2 text-primary" />
      <CardTitle>Real Estate Investment Advisory</CardTitle>
      <CardDescription>Property selection & evaluation</CardDescription>
    </CardHeader>
    <CardContent>
      <p className="text-sm text-muted-foreground">
        ROI and rental yield analysis<br />
        Legal due diligence & transaction support
      </p>
    </CardContent>
  </Card>

  <Card>
    <CardHeader>
      <PieChart className="h-8 w-8 mb-2 text-primary" />
      <CardTitle>Business Succession & Planning</CardTitle>
      <CardDescription>Structuring family-run businesses</CardDescription>
    </CardHeader>
    <CardContent>
      <p className="text-sm text-muted-foreground">
        Transition strategies<br />
        Valuation and exit planning
      </p>
    </CardContent>
  </Card>
</div>

        </div>
      </section>
      <WorldSection/>
      <NewsSection />
     <AppleCardsCarouselDemo/>  
     <Testimonials/>
    </div>
  );
};

export default Index;