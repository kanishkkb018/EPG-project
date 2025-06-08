import React from 'react';

interface FeatureProps {
  number: string;
  title: string;
  description: React.ReactNode;
  image: string;
}

const FeatureSection = () => {
  
  const features: FeatureProps[] = [
    {
      number: "1",
      title: "Multiple Returns",
      description: (
        <>
          <div className="mb-4">
            <span className="font-semibold">High-Yield Potential</span> – Investing in pre-IPO shares provides higher returns compared to post-IPO investments, allowing you to profit from early-stage growth.
          </div>
          <div>
            <span className="font-semibold">Exclusive Market Access</span> – Get early access to high-performing companies before they go public and witness multifold returns on your investments.
          </div>
        </>
      ),
      image: "https://res.cloudinary.com/db28konf2/image/upload/v1746626044/download_3_jjvoon.png"
    },
    {
      number: "2",
      title: "100% Certainty Of Allotment",
      description: (
        <>
          <div className="mb-4">
            <span className="font-semibold">Guaranteed Allocation</span> – No bidding, no uncertainty—your investments are directly allotted, ensuring you don't miss out on lucrative opportunities.
          </div>
          <div>
            <span className="font-semibold">No IPO Subscription Hurdles</span> – Unlike IPOs, where allotments are uncertain, we ensure 100% confirmed allotment of pre-IPO and unlisted shares & Private Equities.
          </div>
        </>
      ),
      image: "https://res.cloudinary.com/db28konf2/image/upload/v1746627747/afa866dbeaecddb9d20538058505bb69-removebg-preview_ib3gjj.png"
    },
    {
      number: "3",
      title: "Discounted Prices",
      description: (
        <>
          <div className="mb-4">
            <span className="font-semibold">Buy Shares Below Market Value</span> – Gain access to pre-IPO shares at discounted rates, significantly increasing your profit margins.
          </div>
          <div>
            <span className="font-semibold">Leverage Early Investment Benefits</span> – Investing at a lower price before the stock goes public allows you to maximize your potential gains.
          </div>
        </>
      ),
      image: "https://res.cloudinary.com/db28konf2/image/upload/v1746628474/loyalty-program-concept_74855-6543-removebg-preview_ldklji.png"
    },
    {
      number: "4",
      title: "Short-Term Investment",
      description: (
        <>
          <div className="mb-4">
            <span className="font-semibold">Quick Profit Potential</span> – Unlike traditional stock investments that require long-term commitments, pre-IPO investments & private equity can yield significant returns in a short period.
          </div>
          <div>
            <span className="font-semibold">Flexibility to Exit</span> – Investors can liquidate their holdings based on market conditions, offering greater financial flexibility.
          </div>
        </>
      ),
      image: "https://res.cloudinary.com/db28konf2/image/upload/v1746628851/global-stock-market-concept-illustration_114360-19030-removebg-preview_q9xogy.png"
    },
    {
      number: "5",
      title: "No Upper Limit",
      description: (
        <>
          <div className="mb-4">
            <span className="font-semibold">Freedom to Scale Your Investments</span> – Unlike IPOs, which impose limits on retail investors, pre-IPO investments & private equity have no upper limit, allowing high-net-worth individuals (HNIs) and institutional investors to invest as much as they desire.
          </div>
          <div>
            <span className="font-semibold">Maximize Your Portfolio Growth</span> – Invest in multiple companies without restrictions, diversifying your portfolio for higher profitability.
          </div>
        </>
      ),
      image: "https://res.cloudinary.com/db28konf2/image/upload/v1746640975/overcome-concept-illustration_114360-6528-removebg-preview_ld7hcj.png"
    },
  ];




  return (
    <div className="py-20 ">
      <div className="container mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">Unveiling Our Exclusive Features</h2>
        <p className="text-lg text-center text-gray-300 mb-16 max-w-3xl mx-auto">
          At KuberGrow Financials, we provide investors with a secure, high-growth, and transparent investment platform to access pre-IPO and unlisted shares & Private Equities. Our exclusive features ensure maximum profitability, guaranteed allotment, and risk-free transactions, making us the go-to choice for smart investors looking to capitalize on early-stage opportunities.
        </p>
        
        <div className="space-y-16">
          {features.map((feature, index) => (
            <div key={index} className="grid md:grid-cols-2 gap-8 items-center">
              {index % 2 === 0 ? (
                <>
                  <div className="feature-card">
                    <span className="feature-number">{feature.number}</span>
                    <h3 className="text-3xl font-bold mb-4">{feature.title}</h3>
                    <div className="text-gray-300">{feature.description}</div>
                  </div>
                  <div className="flex justify-center">
                    <img src={feature.image} alt={feature.title} className="rounded-lg  max-h-80 hover-scale" />
                  </div>
                </>
              ) : (
                <>
                  <div className="flex justify-center md:order-1 order-2">
                    <img src={feature.image} alt={feature.title} className="rounded-lg max-h-80 hover-scale" />
                  </div>
                  <div className="feature-card md:order-2 order-1">
                    <span className="feature-number">{feature.number}</span>
                    <h3 className="text-3xl font-bold mb-4">{feature.title}</h3>
                    <div className="text-gray-300">{feature.description}</div>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FeatureSection;


// "use client"

// import { useState, useEffect } from 'react';

// interface FeatureProps {
//   number: string;
//   title: string;
//   description: React.ReactNode;
//   image: string;
// }

// const suggestionsItems = [
//   { icon: <span>🔍</span>, label: "Search" },
//   { icon: <span>📁</span>, label: "Open File" },
//   { icon: <span>⚙️</span>, label: "Settings" },
// ];

// const settingsItems = [
//   { icon: <span>🔒</span>, label: "Privacy" },
//   { icon: <span>🌐</span>, label: "Language" },
//   { icon: <span>🔔</span>, label: "Notifications" },
// ];

// const FeatureSection = () => {

//   const [isOpen, setIsOpen] = useState(false);
//   const [position, setPosition] = useState({ x: 0, y: 0 });
//   const [hue1, setHue1] = useState(Math.floor(Math.random() * 240) + 120);
//   const [hue2, setHue2] = useState(hue1 - 80 + Math.floor(Math.random() * 60) - 30);
//   const [selectedItem, setSelectedItem] = useState(null);

//   useEffect(() => {
//     document.documentElement.style.setProperty('--hue1', hue1.toString());
//     document.documentElement.style.setProperty('--hue2', hue2.toString());
//   }, [hue1, hue2]);

//   const handleContextMenu = (e: React.MouseEvent) => {
//     e.preventDefault();
//     const menuWidth = 275;
//     const menuHeight = 275;
//     const x = e.clientX + menuWidth > window.innerWidth - 30 
//       ? window.innerWidth - menuWidth - 30 
//       : e.clientX;
//     const y = e.clientY + menuHeight > window.innerHeight - 20 
//       ? window.innerHeight - menuHeight - 20 
//       : e.clientY;
    
//     setPosition({ x, y });
//     setIsOpen(true);
//   };

//   const handleClick = (e: React.MouseEvent) => {
//     if (!(e.target as Element).closest('#menu') && !(e.target as Element).matches('input[type="range"]')) {
//       setIsOpen(false);
//     }
//   };



//   const features: FeatureProps[] = [
//     {
//       number: "1",
//       title: "Multiple Returns",
//       description: (
//         <>
//           <div className="mb-4">
//             <span className="font-semibold">High-Yield Potential</span> – Investing in pre-IPO shares provides higher returns compared to post-IPO investments, allowing you to profit from early-stage growth.
//           </div>
//           <div>
//             <span className="font-semibold">Exclusive Market Access</span> – Get early access to high-performing companies before they go public and witness multifold returns on your investments.
//           </div>
//         </>
//       ),
//       image: "/lovable-uploads/6ad528dd-89bf-4360-a413-94949e933c1c.png"
//     },
//     {
//       number: "2",
//       title: "100% Certainty Of Allotment",
//       description: (
//         <>
//           <div className="mb-4">
//             <span className="font-semibold">Guaranteed Allocation</span> – No bidding, no uncertainty—your investments are directly allotted, ensuring you don't miss out on lucrative opportunities.
//           </div>
//           <div>
//             <span className="font-semibold">No IPO Subscription Hurdles</span> – Unlike IPOs, where allotments are uncertain, we ensure 100% confirmed allotment of pre-IPO and unlisted shares & Private Equities.
//           </div>
//         </>
//       ),
//       image: "/lovable-uploads/7acfc023-cfc4-4c6e-8c46-1c6845476054.png"
//     },
//     {
//       number: "3",
//       title: "Discounted Prices",
//       description: (
//         <>
//           <div className="mb-4">
//             <span className="font-semibold">Buy Shares Below Market Value</span> – Gain access to pre-IPO shares at discounted rates, significantly increasing your profit margins.
//           </div>
//           <div>
//             <span className="font-semibold">Leverage Early Investment Benefits</span> – Investing at a lower price before the stock goes public allows you to maximize your potential gains.
//           </div>
//         </>
//       ),
//       image: "/lovable-uploads/29b6d4e7-6c02-48d4-b4db-9243bd293057.png"
//     },
//     {
//       number: "4",
//       title: "Short-Term Investment",
//       description: (
//         <>
//           <div className="mb-4">
//             <span className="font-semibold">Quick Profit Potential</span> – Unlike traditional stock investments that require long-term commitments, pre-IPO investments & private equity can yield significant returns in a short period.
//           </div>
//           <div>
//             <span className="font-semibold">Flexibility to Exit</span> – Investors can liquidate their holdings based on market conditions, offering greater financial flexibility.
//           </div>
//         </>
//       ),
//       image: "/lovable-uploads/1955878c-ad06-46c5-a0d4-aade163cca01.png"
//     },
//     {
//       number: "5",
//       title: "No Upper Limit",
//       description: (
//         <>
//           <div className="mb-4">
//             <span className="font-semibold">Freedom to Scale Your Investments</span> – Unlike IPOs, which impose limits on retail investors, pre-IPO investments & private equity have no upper limit, allowing high-net-worth individuals (HNIs) and institutional investors to invest as much as they desire.
//           </div>
//           <div>
//             <span className="font-semibold">Maximize Your Portfolio Growth</span> – Invest in multiple companies without restrictions, diversifying your portfolio for higher profitability.
//           </div>
//         </>
//       ),
//       image: "/lovable-uploads/c11a7851-1c08-4ac3-b2de-85d77c0a617c.png"
//     },
//   ];




//   return (
//     <div className="py-20 bg-hero-pattern">
//       <div className="container mx-auto">
//         <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">Unveiling Our Exclusive Features</h2>
//         <p className="text-lg text-center text-gray-300 mb-16 max-w-3xl mx-auto">
//           At KuberGrow Financials, we provide investors with a secure, high-growth, and transparent investment platform to access pre-IPO and unlisted shares & Private Equities. Our exclusive features ensure maximum profitability, guaranteed allotment, and risk-free transactions, making us the go-to choice for smart investors looking to capitalize on early-stage opportunities.
//         </p>
        
//         <div className="space-y-16">
//           {features.map((feature, index) => (
//             <div key={index} className="grid md:grid-cols-2 gap-8 items-center">
//               {index % 2 === 0 ? (
//                 <>
//                   <div className="feature-card">
//                     <span className="feature-number">{feature.number}</span>
//                     <h3 className="text-3xl font-bold mb-4">{feature.title}</h3>
//                     <div className="text-gray-300">{feature.description}</div>
//                   </div>
//                   <div className="flex justify-center">
//                     <img src={feature.image} alt={feature.title} className="rounded-lg shadow-2xl max-h-80 hover-scale" />
//                   </div>
//                 </>
//               ) : (
//                 <>
//                   <div className="flex justify-center md:order-1 order-2">
//                     <img src={feature.image} alt={feature.title} className="rounded-lg shadow-2xl max-h-80 hover-scale" />
//                   </div>
//                   <div className="feature-card md:order-2 order-1">
//                     <span className="feature-number">{feature.number}</span>
//                     <h3 className="text-3xl font-bold mb-4">{feature.title}</h3>
//                     <div className="text-gray-300">{feature.description}</div>
//                   </div>
//                 </>
//               )}
//             </div>
//           ))}
//         </div>
//       </div>
//       <div 
//       className="min-h-screen bg-[#08090d] p-[2svw]" 
//       onContextMenu={handleContextMenu}
//       onClick={handleClick}
//       style={{
//         backgroundImage: `
//           url(https://assets.codepen.io/13471/abstract-light.jpg),
//           linear-gradient(to right, hsl(${hue2} 50% 75%), hsl(${hue1} 50% 75%)
//         `,
//         backgroundSize: 'cover',
//         backgroundPosition: 'center',
//         backgroundBlendMode: 'hard-light'
//       }}
//     >
//       <header className="flex flex-col gap-2">
//         <h1 className="text-xl font-bold text-white/70">Neon Glass Context menu</h1>
//         <p className="text-sm text-white/40">Right-click to open</p>
//       </header>

//       <footer className="dark mt-auto max-w-[calc(96svw-200px)] flex flex-wrap gap-2">
//         <h2 className="w-full text-sm text-white/70">Pick your own colors!</h2>
//         <input
//           type="range"
//           min="0"
//           max="360"
//           value={hue1}
//           onChange={(e) => setHue1(Number(e.target.value))}
//           className="w-80"
//         />
//         <input
//           type="range"
//           min="0"
//           max="360"
//           value={hue2}
//           onChange={(e) => setHue2(Number(e.target.value))}
//           className="w-80"
//         />
//       </footer>

//       {isOpen && (
//         <aside
//           id="menu"
//           className="fixed rounded-[22px] border p-4 backdrop-blur-[12px]"
//           style={{
//             left: position.x,
//             top: position.y,
//             borderColor: `hsl(${hue2}, 12%, 20%)`,
//             background: `
//               linear-gradient(235deg, hsl(${hue1} 50% 10% / 0.8), hsl(${hue1} 50% 10% / 0) 33%),
//               linear-gradient(45deg, hsl(${hue2} 50% 10% / 0.8), hsl(${hue2} 50% 10% / 0) 33%),
//               linear-gradient(hsl(220deg 25% 4.8% / 0.66))
//             `,
//             boxShadow: `hsl(${hue2} 50% 2%) 0px 10px 16px -8px, hsl(${hue2} 50% 4%) 0px 20px 36px -14px`
//           }}
//         >
//           {/* Glow and Shine elements */}
//           <div className="inner flex flex-col gap-2 text-[0.875rem] text-[#737985]">
//             <label className="grid grid-cols-1">
//               <input
//                 type="text"
//                 placeholder="type a command or search"
//                 className="rounded bg-white/5 px-8 py-2 text-white/70 backdrop-blur-sm"
//               />
//               <svg
//                 className="ml-2 h-5 w-5 opacity-50"
//                 // ... search icon SVG
//               />
//             </label>

//             <MenuSection title="Suggestions" items={suggestionsItems} />
//             <hr className="my-2 opacity-66" />
//             <MenuSection title="Settings" items={settingsItems} />
//           </div>
//         </aside>
//       )}

    
//     </div>
//     </div>
//   );
// };

// const MenuSection = ({ title, items }: { title: string; items: { icon: React.ReactNode; label: string }[] }) => (
//   <section className="flex flex-col gap-2">
//     <header className="px-2 text-[0.75rem] font-light">{title}</header>
//     <ul className="list-none p-0">
//       {items.map((item, index) => (
//         <li
//           key={index}
//           className="flex items-center gap-2 rounded px-2 py-1 text-white/70"
//         >
//           {item.icon}
//           {item.label}
//         </li>
//       ))}
//     </ul>
//   </section>
// );

// export default FeatureSection;
