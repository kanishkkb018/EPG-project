import React from 'react';

const Growth = () => {
  const benefits = [
    {
      icon: "₹",
      title: "Low Ticket Size",
      description: "Start investing in private opportunities with just ₹10,000 and access high-growth potential today!"
    },
    {
      icon: "📊",
      title: "Research-driven",
      description: "Financial reports are extensively researched, analyzed, and documented by approved research analyst"
    },
    {
      icon: "⚡",
      title: "Fast & Simple",
      description: "Invest effortlessly in three simple steps: confirm, order, and pay for a smooth investment journey."
    }
  ];

  const stats = [
    {
            img: "https://i.pinimg.com/736x/07/7d/00/077d0011b0fa582958af578f6a7eb39c.jpg",
      icon: "🏆",
      value: "5+ Years",
      title: "Experience"
    },
    {
            img: "https://i.pinimg.com/736x/07/7d/00/077d0011b0fa582958af578f6a7eb39c.jpg",
      icon: "💰",
      value: "250Cr+",
      title: "Investment Enabled"
    },
    {
            img: "https://i.pinimg.com/736x/07/7d/00/077d0011b0fa582958af578f6a7eb39c.jpg",
      icon: "📈",
      value: "117%",
      title: "CAGR"
    },
    {
      img: "https://i.pinimg.com/736x/07/7d/00/077d0011b0fa582958af578f6a7eb39c.jpg",
      icon: "🚀",
      value: "15+",
      title: "Successful Exits"
    }
  ];

  return (
    <div className="py-20 bg-black">
      <div className="container mx-auto">
        <h2 className="text-3xl md:text-4xl max-w-5xl mx-auto font-semibold text-center mb-4">
        Start your journey to financial growth and freedom by investing in tomorrow’s leading companies.

        </h2>
        
        
        <div className="mt-20">
          <h2 className="sr-only">Our Track Record</h2>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <div key={index} className="bg-background rounded-xl p-6 border border-muted/20 text-center">
                <div className="mx-auto h-16 w-16 mb-4 flex items-center justify-center">
                  <img src={stat.img} alt="Investment icon" className="w-12 h-12" />
                </div>
                <div className="text-2xl font-bold bg-clip-text text-transparent bg-[radial-gradient(61.17%_178.53%_at_38.83%_-13.54%,#3B3B3B_0%,#AD8211_12.61%,#FFE6A4_50%,#AD8211_80%,#FFE6A4_100%)] mb-1">{stat.value}</div>
                <div className="text-sm text-gray-300">{stat.title}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Growth;
