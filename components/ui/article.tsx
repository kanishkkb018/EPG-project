"use client";

import React, { useEffect, useState } from "react";
import { Carousel, Card } from "@/components/ui/apple-cards-carousel";
import Image from "next/image";

export function AppleCardsCarouselDemo() {
  const [articles, setArticles] = useState<{ title: string; category: string; src: string; content: JSX.Element }[]>([]);

  useEffect(() => {
    const fetchArticles = async () => {
      try {
        const res = await fetch(
          `https://gnews.io/api/v4/search?q=stock%20market%20india&country=in&lang=en&token=9c36a5b6f858e604b8b42a54b885e7a8`
        );
        const data = await res.json();

        const formatted = data.articles.slice(0, 50).map((item: any, index: number) => ({
          category: "Indian Market",
          title: item.title,
          src: item.image || "https://i.pinimg.com/736x/c1/b8/56/c1b856ee491196ca9134954ec77ebb48.jpg",
          content: (
            <div className="bg-[#F5F5F7] dark:bg-neutral-800 p-8 md:p-14 rounded-3xl mb-4">
              <p className="text-neutral-600 dark:text-neutral-400 text-base  md:text-2xl font-sans max-w-3xl mx-auto">
                <span className="font-bold text-neutral-700 dark:text-neutral-200">
                  {item.title}
                </span>{" "}
                {item.description || "Click to read more."}
              </p>
              {item.image && (
                <Image
                  src={item.image || "https://i.pinimg.com/736x/c1/b8/56/c1b856ee491196ca9134954ec77ebb48.jpg"}
                  alt="article"
                  height={1000}
                  width={1000}
                  className="md:w-1/2 md:h-1/2 h-full pt-5 rounded-md w-full mx-auto object-contain"
                />
              )}
            </div>
          ),
        }));
        setArticles(formatted);
      } catch (err) {
        console.error("Failed to fetch articles:", err);
      }
    };
    fetchArticles();
  }, []);

  const cards = articles.map((card, index) => (
    <Card key={card.title + index} card={card} index={index} />
  ));

  return (
    <div className="w-full h-full py-16">
      <h2 className="max-w-7xl pl-4 mx-auto text-xl md:text-5xl font-semibold bg-gradient-to-r from-[#FFE6A4] to-[#AD8211] bg-clip-text text-transparent font-sans">
        Articles about Latest Indian Market Trends
      </h2>
      <Carousel items={cards} />
    </div>
  );
}


// "use client";

// import React, { useEffect, useState } from "react";
// import { Carousel, Card } from "@/components/ui/apple-cards-carousel";

// export function AppleCardsCarouselDemo() {
//   const [articles, setArticles] = useState([]);

//   useEffect(() => {
//     const fetchArticles = async () => {
//       try {
//         const res = await fetch(
//           `https://finnhub.io/api/v1/news?category=general&token=d0g6o31r01qr6dbvqgggd0g6o31r01qr6dbvqgh0`
//         );
//         const data = await res.json();

//         const formatted = data.slice(0, 50).map((item: any, index: number) => ({
//           category: item.category || "Market Trend",
//           title: item.headline,
//           src: item.image || "https://via.placeholder.com/400",
//           content: (
//             <div className="bg-[#F5F5F7] dark:bg-neutral-800 p-8 md:p-14 rounded-3xl mb-4">
//               <p className="text-neutral-600 dark:text-neutral-400 text-base md:text-2xl font-sans max-w-3xl mx-auto">
//                 <span className="font-bold text-neutral-700 dark:text-neutral-200">
//                   {item.headline.slice(0, 1).toUpperCase()}
//                 </span>{" "}
//                 {item.summary || "Click to read more."}
//               </p>
//               {item.image && (
//                 <img
//                   src={item.image}
//                   alt="article"
//                   height="500"
//                   width="500"
//                   className="md:w-1/2 md:h-1/2 h-full w-full mx-auto object-contain"
//                 />
//               )}
//             </div>
//           ),
//         }));

//         setArticles(formatted);
//       } catch (err) {
//         console.error("Failed to fetch articles:", err);
//       }
//     };

//     fetchArticles();
//   }, []);

//   const cards = articles.map((card, index) => (
//     <Card key={card.title + index} card={card} index={index} />
//   ));

//   return (
//     <div className="w-full h-full py-20">
//       <h2 className="max-w-7xl pl-4 mx-auto text-xl md:text-5xl font-bold text-neutral-800 dark:text-neutral-200 font-sans">
//         Articles about latest market trends
//       </h2>
//       <Carousel items={cards} />
//     </div>
//   );
// }


// "use client";

// import React from "react";
// import { Carousel, Card } from "@/components/ui/apple-cards-carousel";

// export function AppleCardsCarouselDemo() {
//   const cards = data.map((card, index) => (
//     <Card key={card.src} card={card} index={index} />
//   ));

//   return (
//     <div className="w-full h-full py-20">
//       <h2 className="max-w-7xl pl-4 mx-auto text-xl md:text-5xl font-bold text-neutral-800 dark:text-neutral-200 font-sans">
//         Aricles about latest market trends
//       </h2>
//       <Carousel items={cards} />
//     </div>
//   );
// }

// const DummyContent = () => {
//   return (
//     <>
//       {[...new Array(1).fill(1)].map((_, index) => {
//         return (
//           <div
//             key={"dummy-content" + index}
//             className="bg-[#F5F5F7] dark:bg-neutral-800 p-8 md:p-14 rounded-3xl mb-4"
//           >
//             <p className="text-neutral-600 dark:text-neutral-400 text-base md:text-2xl font-sans max-w-3xl mx-auto">
//               <span className="font-bold text-neutral-700 dark:text-neutral-200">
//                 The first rule of Apple club is that you boast about Apple club.
//               </span>{" "}
//               Keep a journal, quickly jot down a grocery list, and take amazing
//               class notes. Want to convert those notes to text? No problem.
//               Langotiya jeetu ka mara hua yaar is ready to capture every
//               thought.
//             </p>
//             <img
//               src="https://assets.aceternity.com/macbook.png"
//               alt="Macbook mockup from Aceternity UI"
//               height="500"
//               width="500"
//               className="md:w-1/2 md:h-1/2 h-full w-full mx-auto object-contain"
//             />
//           </div>
//         );
//       })}
//     </>
//   );
// };

// const data = [
//   {
//     category: "today marker bullish?",
//     title: "let your luck speak",
//     src: "https://i.pinimg.com/736x/c1/b8/56/c1b856ee491196ca9134954ec77ebb48.jpg",
//     content: <DummyContent />,
//   },
//   {
//     category: "Productivity",
//     title: "Enhance your productivity.",
//     src: "https://i.pinimg.com/736x/f3/eb/aa/f3ebaa1b073e8103e6a61819bb998b81.jpg",
//     content: <DummyContent />,
//   },
//   {
//     category: "Product",
//     title: "Launching the new Apple Vision Pro.",
//     src: "https://i.pinimg.com/736x/d0/05/5b/d0055b2e711b05a48a4103a34b142b97.jpg",
//     content: <DummyContent />,
//   },
//   {
//     category: "Product",
//     title: "be smarter with your every investment.",
//     src: "https://i.pinimg.com/736x/43/ac/b6/43acb610f4a0dad8d18d0c7d5b8ca89f.jpg",
//     content: <DummyContent />,
//   },
//   {
//     category: "market",
//     title: "know when is the right time to invest in stocks",
//     src: "https://i.pinimg.com/736x/67/c2/98/67c298105511b083d9e68c1f8b602f64.jpg",
//     content: <DummyContent />,
//   },
 
// ];
