import React from 'react';

export type Stock = {
  id: string
  ticker: string
  name: string
  sector: string
  price: number
  change: number
  marketCap: number
  pe: number
  dividend: number
  volume: number
  high52: number
  low52: number
  logo?: string
  description: string
  performance: {
    daily: number
    weekly: number
    monthly: number
    quarterly: number
    yearly: number
  }
  news: {
    id: string
    title: string
    source: string
    date: string
    url: string
  }[]
  financials: {
    revenue: number[]
    profit: number[]
    quarters: string[]
  }
  recommendations: {
    buy: number
    hold: number
    sell: number
  }
  targetPrice: {
    low: number
    average: number
    high: number
  }
}

export type UnlistedStock = {
  id: string
  name: string
  sector: string
  foundedYear: number
  funding: number
  employees: number
  valuation: number
  investors: string[]
  description: string
  stage: 'Seed' | 'Series A' | 'Series B' | 'Series C' | 'Series D' | 'Pre-IPO'
  country: string
  ceo: string
  website: string
  logo?: string
}

// Generate mock data for stocks
export const stocks: Stock[] = [
  {
    id: '1',
    ticker: 'AAPL',
    name: 'Apple Inc.',
    sector: 'Technology',
    price: 187.68,
    change: 1.43,
    marketCap: 2940000000000,
    pe: 28.7,
    dividend: 0.5,
    volume: 58000000,
    high52: 199.62,
    low52: 143.90,
    logo: 'https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg',
    description: 'Apple Inc. designs, manufactures, and markets smartphones, personal computers, tablets, wearables, and accessories worldwide.',
    performance: {
      daily: 0.76,
      weekly: 2.34,
      monthly: -1.53,
      quarterly: 7.86,
      yearly: 12.45
    },
    news: [
      {
        id: 'n1',
        title: 'Apple Launches New iPhone 15 with Revolutionary Camera System',
        source: 'TechCrunch',
        date: '2023-10-15',
        url: '#'
      },
      {
        id: 'n2',
        title: 'Apple Reports Record Q3 Earnings, Beating Estimates',
        source: 'CNBC',
        date: '2023-09-28',
        url: '#'
      },
      {
        id: 'n3',
        title: 'Apple Vision Pro Pre-Orders Exceed Expectations',
        source: 'Bloomberg',
        date: '2023-09-15',
        url: '#'
      }
    ],
    financials: {
      revenue: [94.8, 96.7, 89.5, 94.0, 81.8],
      profit: [24.2, 28.3, 22.9, 25.0, 19.9],
      quarters: ['Q3 2023', 'Q2 2023', 'Q1 2023', 'Q4 2022', 'Q3 2022']
    },
    recommendations: {
      buy: 28,
      hold: 10,
      sell: 2
    },
    targetPrice: {
      low: 162.00,
      average: 201.50,
      high: 240.00
    }
  },
  {
    id: '2',
    ticker: 'MSFT',
    name: 'Microsoft Corporation',
    sector: 'Technology',
    price: 382.70,
    change: 4.25,
    marketCap: 2850000000000,
    pe: 33.4,
    dividend: 0.8,
    volume: 24000000,
    high52: 398.06,
    low52: 289.66,
    logo: 'https://upload.wikimedia.org/wikipedia/commons/9/96/Microsoft_logo_%282012%29.svg',
    description: 'Microsoft Corporation develops, licenses, and supports software, services, devices, and solutions worldwide.',
    performance: {
      daily: 1.12,
      weekly: 3.76,
      monthly: 2.05,
      quarterly: 8.92,
      yearly: 31.78
    },
    news: [
      {
        id: 'n1',
        title: 'Microsoft Cloud Revenue Soars in Latest Quarter',
        source: 'WSJ',
        date: '2023-10-19',
        url: '#'
      },
      {
        id: 'n2',
        title: 'Microsoft Expands AI Integration across Product Suite',
        source: 'Reuters',
        date: '2023-10-05',
        url: '#'
      },
      {
        id: 'n3',
        title: 'Microsoft Teams Hits 300 Million Active Users',
        source: 'The Verge',
        date: '2023-09-22',
        url: '#'
      }
    ],
    financials: {
      revenue: [56.2, 52.9, 51.7, 50.1, 49.4],
      profit: [20.1, 18.3, 17.4, 16.7, 16.5],
      quarters: ['Q3 2023', 'Q2 2023', 'Q1 2023', 'Q4 2022', 'Q3 2022']
    },
    recommendations: {
      buy: 35,
      hold: 5,
      sell: 0
    },
    targetPrice: {
      low: 340.00,
      average: 410.00,
      high: 450.00
    }
  },
  {
    id: '3',
    ticker: 'AMZN',
    name: 'Amazon.com, Inc.',
    sector: 'Consumer Cyclical',
    price: 178.42,
    change: -1.54,
    marketCap: 1840000000000,
    pe: 62.5,
    dividend: 0,
    volume: 47000000,
    high52: 185.10,
    low52: 101.26,
    logo: 'https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg',
    description: 'Amazon.com, Inc. engages in the retail sale of consumer products and subscriptions through online and physical stores in North America and internationally.',
    performance: {
      daily: -0.86,
      weekly: 1.23,
      monthly: 4.56,
      quarterly: 12.34,
      yearly: 65.78
    },
    news: [
      {
        id: 'n1',
        title: 'Amazon AWS Growth Accelerates as Businesses Embrace Cloud',
        source: 'CNBC',
        date: '2023-10-18',
        url: '#'
      },
      {
        id: 'n2',
        title: 'Amazon Expands Same-Day Delivery to More Markets',
        source: 'Bloomberg',
        date: '2023-10-02',
        url: '#'
      },
      {
        id: 'n3',
        title: 'Amazon Prime Membership Prices to Increase in 2024',
        source: 'Reuters',
        date: '2023-09-19',
        url: '#'
      }
    ],
    financials: {
      revenue: [134.4, 127.4, 116.4, 149.2, 121.2],
      profit: [10.6, 9.9, 0.3, 14.3, 2.9],
      quarters: ['Q3 2023', 'Q2 2023', 'Q1 2023', 'Q4 2022', 'Q3 2022']
    },
    recommendations: {
      buy: 40,
      hold: 3,
      sell: 0
    },
    targetPrice: {
      low: 150.00,
      average: 195.00,
      high: 230.00
    }
  },
  {
    id: '4',
    ticker: 'GOOGL',
    name: 'Alphabet Inc.',
    sector: 'Technology',
    price: 146.47,
    change: 2.31,
    marketCap: 1850000000000,
    pe: 25.1,
    dividend: 0,
    volume: 26000000,
    high52: 153.78,
    low52: 103.28,
    logo: 'https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg',
    description: 'Alphabet Inc. provides various products and platforms in the United States, Europe, the Middle East, Africa, the Asia-Pacific, Canada, and Latin America.',
    performance: {
      daily: 1.6,
      weekly: 3.29,
      monthly: 5.76,
      quarterly: 9.45,
      yearly: 40.19
    },
    news: [
      {
        id: 'n1',
        title: 'Google Unveils Latest AI Advancements at Developer Conference',
        source: 'The Verge',
        date: '2023-10-16',
        url: '#'
      },
      {
        id: 'n2',
        title: 'Google Cloud Growth Outpaces Azure and AWS',
        source: 'TechCrunch',
        date: '2023-10-01',
        url: '#'
      },
      {
        id: 'n3',
        title: 'Alphabet Increases Share Buyback Program by $70 Billion',
        source: 'CNBC',
        date: '2023-09-15',
        url: '#'
      }
    ],
    financials: {
      revenue: [76.7, 74.6, 69.8, 76.0, 69.1],
      profit: [19.7, 18.4, 15.1, 13.6, 16.0],
      quarters: ['Q3 2023', 'Q2 2023', 'Q1 2023', 'Q4 2022', 'Q3 2022']
    },
    recommendations: {
      buy: 38,
      hold: 6,
      sell: 1
    },
    targetPrice: {
      low: 125.00,
      average: 160.00,
      high: 190.00
    }
  },
  {
    id: '5',
    ticker: 'TSLA',
    name: 'Tesla, Inc.',
    sector: 'Automotive',
    price: 248.48,
    change: -5.32,
    marketCap: 789000000000,
    pe: 71.2,
    dividend: 0,
    volume: 108000000,
    high52: 299.29,
    low52: 138.80,
    logo: 'https://upload.wikimedia.org/wikipedia/commons/e/e8/Tesla_logo.png',
    description: 'Tesla, Inc. designs, develops, manufactures, leases, and sells electric vehicles, and energy generation and storage systems in the United States, China, and internationally.',
    performance: {
      daily: -2.1,
      weekly: -4.67,
      monthly: 8.93,
      quarterly: 17.82,
      yearly: 35.46
    },
    news: [
      {
        id: 'n1',
        title: 'Tesla Cybertruck Production Ramps Up as Deliveries Begin',
        source: 'Reuters',
        date: '2023-10-17',
        url: '#'
      },
      {
        id: 'n2',
        title: 'Tesla Launches New Energy Storage Products for Homes and Businesses',
        source: 'Bloomberg',
        date: '2023-10-03',
        url: '#'
      },
      {
        id: 'n3',
        title: 'Tesla FSD Beta Expands to More Countries in Europe',
        source: 'Electrek',
        date: '2023-09-20',
        url: '#'
      }
    ],
    financials: {
      revenue: [24.9, 24.3, 21.3, 21.5, 16.9],
      profit: [2.3, 2.5, 1.7, 3.3, 1.9],
      quarters: ['Q3 2023', 'Q2 2023', 'Q1 2023', 'Q4 2022', 'Q3 2022']
    },
    recommendations: {
      buy: 22,
      hold: 12,
      sell: 6
    },
    targetPrice: {
      low: 150.00,
      average: 240.00,
      high: 350.00
    }
  },
  {
    id: '6',
    ticker: 'META',
    name: 'Meta Platforms, Inc.',
    sector: 'Technology',
    price: 341.49,
    change: 3.78,
    marketCap: 876000000000,
    pe: 30.8,
    dividend: 0,
    volume: 21000000,
    high52: 361.90,
    low52: 167.85,
    logo: 'https://upload.wikimedia.org/wikipedia/commons/7/7b/Meta_Platforms_Inc._logo.svg',
    description: 'Meta Platforms, Inc. develops products that enable people to connect and share with friends and family through mobile devices, personal computers, virtual reality headsets, and wearables worldwide.',
    performance: {
      daily: 1.12,
      weekly: 3.45,
      monthly: 5.67,
      quarterly: 15.89,
      yearly: 93.42
    },
    news: [
      {
        id: 'n1',
        title: 'Meta Reports Strong Ad Revenue Recovery in Latest Quarter',
        source: 'WSJ',
        date: '2023-10-19',
        url: '#'
      },
      {
        id: 'n2',
        title: "Meta's Threads Platform Reaches 150 Million Users",
        source: 'TechCrunch',
        date: '2023-10-05',
        url: '#'
      },
      {
        id: 'n3',
        title: 'Meta Unveils New AR Glasses with Advanced AI Features',
        source: 'The Verge',
        date: '2023-09-25',
        url: '#'
      }
    ],
    financials: {
      revenue: [34.2, 32.0, 28.6, 32.2, 27.7],
      profit: [11.6, 9.5, 5.7, 4.7, 4.4],
      quarters: ['Q3 2023', 'Q2 2023', 'Q1 2023', 'Q4 2022', 'Q3 2022']
    },
    recommendations: {
      buy: 36,
      hold: 8,
      sell: 1
    },
    targetPrice: {
      low: 290.00,
      average: 375.00,
      high: 435.00
    }
  }
];

// Generate mock data for unlisted stocks
export const unlistedStocks: UnlistedStock[] = [
  {
    id: 'u1',
    name: 'Stripe',
    sector: 'Fintech',
    foundedYear: 2010,
    funding: 2200000000,
    employees: 4000,
    valuation: 95000000000,
    investors: ['Sequoia Capital', 'Andreessen Horowitz', 'GV', 'Tiger Global'],
    description: 'Stripe is a technology company that builds economic infrastructure for the internet. Businesses of every size use the company\'s software to accept payments and manage their operations online.',
    stage: 'Pre-IPO',
    country: 'United States',
    ceo: 'Patrick Collison',
    website: 'stripe.com',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/b/ba/Stripe_Logo%2C_revised_2016.svg'
  },
  {
    id: 'u2',
    name: 'SpaceX',
    sector: 'Aerospace',
    foundedYear: 2002,
    funding: 7700000000,
    employees: 12000,
    valuation: 150000000000,
    investors: ['Founders Fund', 'Fidelity', 'Google', 'Baillie Gifford'],
    description: 'Space Exploration Technologies Corp. is an American aerospace manufacturer and space transportation services company that designs, manufactures, and launches advanced rockets and spacecraft.',
    stage: 'Pre-IPO',
    country: 'United States',
    ceo: 'Elon Musk',
    website: 'spacex.com',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/3/36/SpaceX-Logo-Xonly.svg'
  },
  {
    id: 'u3',
    name: 'Instacart',
    sector: 'Delivery',
    foundedYear: 2012,
    funding: 2700000000,
    employees: 3000,
    valuation: 24000000000,
    investors: ['D1 Capital Partners', 'Sequoia Capital', 'Andreessen Horowitz', 'T. Rowe Price'],
    description: 'Instacart is an American company that operates a grocery delivery and pick-up service in the United States and Canada via a website and mobile app.',
    stage: 'Pre-IPO',
    country: 'United States',
    ceo: 'Fidji Simo',
    website: 'instacart.com',
    logo: 'https://d2guulkeunn7d8.cloudfront.net/assets/beetstrap/brand/3b2d9b49b1b9f187777b1246a8b3630b14db6c8b/instacart-logo-color.svg'
  },
  {
    id: 'u4',
    name: 'ByteDance',
    sector: 'Technology',
    foundedYear: 2012,
    funding: 8000000000,
    employees: 100000,
    valuation: 220000000000,
    investors: ['Sequoia Capital China', 'General Atlantic', 'SoftBank', 'KKR'],
    description: 'ByteDance Ltd. is a Chinese multinational internet technology company that operates several content platforms including TikTok, Toutiao, and more.',
    stage: 'Pre-IPO',
    country: 'China',
    ceo: 'Liang Rubo',
    website: 'bytedance.com',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/0/07/ByteDance_logo_%282023%29.svg'
  },
  {
    id: 'u5',
    name: 'Canva',
    sector: 'Software',
    foundedYear: 2013,
    funding: 579000000,
    employees: 2500,
    valuation: 40000000000,
    investors: ['Blackbird Ventures', 'Sequoia Capital', 'T. Rowe Price', 'Felicis Ventures'],
    description: 'Canva is an Australian graphic design platform that allows users to create social media graphics, presentations, posters and other visual content.',
    stage: 'Series D',
    country: 'Australia',
    ceo: 'Melanie Perkins',
    website: 'canva.com',
    logo: 'https://static.canva.com/static/images/canva_logo_100x100@2x.png'
  },
  {
    id: 'u6',
    name: 'Klarna',
    sector: 'Fintech',
    foundedYear: 2005,
    funding: 3700000000,
    employees: 4000,
    valuation: 6700000000,
    investors: ['Sequoia Capital', 'Silver Lake', 'Atomico', 'Commonwealth Bank of Australia'],
    description: 'Klarna Bank AB is a Swedish fintech company that provides online financial services such as payments for online storefronts and direct payments along with post-purchase payments.',
    stage: 'Pre-IPO',
    country: 'Sweden',
    ceo: 'Sebastian Siemiatkowski',
    website: 'klarna.com',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/a/a1/Klarna-Logo.svg'
  }
];

export function getStocks() {
  return stocks;
}

export function getStockByTicker(ticker: string) {
  return stocks.find(stock => stock.ticker === ticker);
}

export function getStockById(id: string) {
  return stocks.find(stock => stock.id === id);
}

export function getUnlistedStocks() {
  return unlistedStocks;
}

export function getUnlistedStockById(id: string) {
  return unlistedStocks.find(stock => stock.id === id);
}