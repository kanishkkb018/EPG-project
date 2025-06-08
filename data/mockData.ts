import { Post, Category } from '@/types/blog';

// Sample cover images for stock market theme
const coverImages = [
  'https://i.pinimg.com/1200x/f0/df/ce/f0dfce738671e1908eb0b9d5f7f833e4.jpg', // Stock market display
  'https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f', // Trading chart
  'https://images.unsplash.com/photo-1535320903710-d993d3d77d29', // Bull statue
  'https://images.unsplash.com/photo-1638913662380-9799def8ffb1', // Financial district
  'https://images.unsplash.com/photo-1604594849809-dfedbc827105', // Trading screen
  'https://images.unsplash.com/photo-1642543492481-44e81e3914a7', // Crypto trading
];

// Sample categories for financial markets
export const categories: Category[] = [
  { id: '1', name: 'Market Analysis', slug: 'market-analysis', count: 8 },
  { id: '2', name: 'Investment', slug: 'investment', count: 5 },
  { id: '3', name: 'Stocks', slug: 'stocks', count: 7 },
  { id: '4', name: 'Commodities', slug: 'commodities', count: 4 },
  { id: '5', name: 'Cryptocurrency', slug: 'cryptocurrency', count: 6 },
];

// Generate sample financial blog posts
export const generatePosts = (): Post[] => {
  const posts: Post[] = [
    {
      id: '1',
      title: 'The Art of Technical Analysis: Reading Market Patterns',
      excerpt: 'Discover how professional traders identify patterns and make informed decisions in volatile markets.',
      content: 'Technical analysis is the study of historical market data to forecast future price movements. Traders use various chart patterns, indicators, and oscillators to identify potential entry and exit points. Common patterns include head and shoulders, double tops and bottoms, and triangles. Moving averages, MACD, and RSI are among the most popular indicators used by professional traders. While no analysis method is perfect, combining technical analysis with fundamental research can significantly improve trading outcomes.',
      coverImage: coverImages[0] + '?w=1200&h=800',
      date: 'May 1, 2025',
      author: 'James Trader',
      category: 'Market Analysis',
      readTime: 6,
      featured: true,
    },
    {
      id: '2',
      title: 'Digital Transformation in Financial Markets',
      excerpt: 'How blockchain and AI are revolutionizing traditional stock exchanges and trading platforms.',
      content: 'The financial industry is undergoing a massive digital transformation. Blockchain technology is eliminating intermediaries and reducing transaction costs, while artificial intelligence is powering algorithmic trading systems that can analyze vast amounts of data in milliseconds. Smart contracts are automating compliance and settlement processes. Meanwhile, traditional exchanges are adapting by launching their own digital platforms and embracing these emerging technologies to remain competitive in an increasingly digital marketplace.',
      coverImage: coverImages[1] + '?w=1200&h=800',
      date: 'April 28, 2025',
      author: 'Emily Fintech',
      category: 'Technology',
      readTime: 8,
    },
    {
      id: '3',
      title: 'Emerging Markets: Opportunities and Risks',
      excerpt: 'A deep dive into investment prospects in developing economies across Asia and Latin America.',
      content: 'Emerging markets offer both significant growth potential and considerable risks for investors. Countries like India, Vietnam, and Brazil are experiencing rapid economic expansion, creating opportunities in sectors like technology, consumer goods, and infrastructure. However, political instability, currency fluctuations, and regulatory uncertainties pose serious challenges. Diversification and thorough research are essential when investing in these markets. Many financial advisors recommend limiting emerging market exposure to 10-20% of an investment portfolio.',
      coverImage: coverImages[2] + '?w=1200&h=800',
      date: 'April 24, 2025',
      author: 'Sophie Global',
      category: 'Investment',
      readTime: 5,
    },
    {
      id: '4',
      title: 'ESG Investing: The Future of Sustainable Finance',
      excerpt: 'How environmental, social, and governance factors are reshaping investment strategies worldwide.',
      content: 'ESG investing has moved from a niche strategy to a mainstream approach embraced by individual and institutional investors alike. Companies with strong environmental practices, positive social impact, and solid governance structures have demonstrated better long-term performance and resilience during market downturns. Investment firms are now integrating ESG metrics into their analysis processes, and regulators are developing standardized reporting frameworks. As climate change concerns grow, green bonds and renewable energy stocks are attracting unprecedented capital flows.',
      coverImage: coverImages[3] + '?w=1200&h=800',
      date: 'April 20, 2025',
      author: 'Robert Sustainable',
      category: 'Investment',
      readTime: 7,
    },
    {
      id: '5',
      title: 'Options Trading Strategies for Volatile Markets',
      excerpt: 'Advanced techniques to manage risk and generate income when market uncertainty is high.',
      content: 'Options trading offers sophisticated strategies for navigating volatile markets. Protective puts can shield portfolios from downside risk, while covered calls generate additional income on existing positions. Straddles and strangles allow investors to profit from large price movements regardless of direction. Iron condors and butterflies can capitalize on range-bound markets. However, options involve complex risks and are not suitable for all investors. Understanding concepts like implied volatility, time decay, and the Greeks is essential before implementing these strategies.',
      coverImage: coverImages[4] + '?w=1200&h=800',
      date: 'April 18, 2025',
      author: 'Anna Options',
      category: 'Stocks',
      readTime: 4,
    },
    {
      id: '6',
      title: 'Central Bank Policies: Impact on Global Markets',
      excerpt: 'How monetary decisions from the Fed, ECB, and other central banks influence asset prices worldwide.',
      content: 'Central bank policies have profound effects on financial markets across asset classes. Interest rate decisions directly impact bond yields, equity valuations, and currency exchange rates. Quantitative easing programs inject liquidity into markets, generally supporting asset prices but potentially creating bubbles. Forward guidance statements are closely analyzed by investors for clues about future policy directions. Understanding the complex relationship between inflation, employment data, and central bank responses is crucial for anticipating market movements and positioning portfolios accordingly.',
      coverImage: coverImages[5] + '?w=1200&h=800',
      date: 'April 15, 2025',
      author: 'Michael Economics',
      category: 'Market Analysis',
      readTime: 9,
    },
  ];

  for (let i = 7; i <= 14; i++) {
    const randomCategoryIndex = Math.floor(Math.random() * categories.length);
    const randomImageIndex = Math.floor(Math.random() * coverImages.length);
    const randomReadTime = Math.floor(Math.random() * 10) + 3;
    
    posts.push({
      id: i.toString(),
      title: `Stock Market Insights #${i}`,
      excerpt: 'Analysis and recommendations for navigating current market conditions.',
      content: 'Market volatility continues to present both challenges and opportunities for investors. Recent economic data suggests inflation pressures are moderating, which could influence central bank policies in the coming months. Technical indicators point to potential support levels around key indices, while sector rotation shows funds flowing into defensive industries. Analyst consensus remains cautiously optimistic about earnings growth, though guidance from major companies will be crucial for market direction.',
      coverImage: `${coverImages[randomImageIndex]}?w=1200&h=800&random=${i}`,
      date: `April ${15 - i}, 2025`,
      author: 'Financial Analyst',
      category: categories[randomCategoryIndex].name,
      readTime: randomReadTime,
    });
  }
  
  return posts;
};

export const posts = generatePosts();
