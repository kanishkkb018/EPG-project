"use client";
import { ThreeDMarquee } from "./3d-marquee";

export default function ThreeDMarqueeDemoSecond() {
  const images = [
    "https://i.pinimg.com/736x/90/af/90/90af9038ecf9f97df6362d5f5fa915c0.jpg",
    "https://i.pinimg.com/736x/fe/c0/44/fec0442916041ac02ee24cc7d64873ea.jpg",
    "https://i.pinimg.com/736x/3d/9c/29/3d9c297e87452a9edc6d8ee0ca58594d.jpg",
    "https://i.pinimg.com/736x/a4/4b/b7/a44bb717042fe4f9fbc839e406f0204f.jpg",
    "https://i.pinimg.com/736x/5d/2d/3e/5d2d3ee267f2a262962301eb8c5355b6.jpg",
    "https://i.pinimg.com/736x/59/14/63/59146327390e21e369f3c7eab7d8d8f0.jpg",
    "https://assets.aceternity.com/layout-grid.png",
    "https://assets.aceternity.com/flip-text.png",
    "https://i.pinimg.com/736x/59/14/63/59146327390e21e369f3c7eab7d8d8f0.jpg",
    "https://assets.aceternity.com/carousel.webp",
    "https://assets.aceternity.com/placeholders-and-vanish-input.png",
    "https://assets.aceternity.com/shooting-stars-and-stars-background.png",
    "https://assets.aceternity.com/signup-form.png",
    "https://i.pinimg.com/736x/59/14/63/59146327390e21e369f3c7eab7d8d8f0.jpg",
    "https://assets.aceternity.com/spotlight-new.webp",
    "https://assets.aceternity.com/cloudinary_bkp/Spotlight_ar5jpr.png",
    "https://assets.aceternity.com/cloudinary_bkp/Parallax_Scroll_pzlatw_anfkh7.png",
    "https://assets.aceternity.com/tabs.png",
    "https://i.pinimg.com/736x/fe/c0/44/fec0442916041ac02ee24cc7d64873ea.jpg",
    "https://i.pinimg.com/736x/90/af/90/90af9038ecf9f97df6362d5f5fa915c0.jpg",
    "https://i.pinimg.com/736x/92/6e/1d/926e1d36e4b12c27d5f0511a023a8107.jpg",
    "https://assets.aceternity.com/hover-border-gradient.png",
    "https://assets.aceternity.com/cloudinary_bkp/Infinite_Moving_Cards_evhzur.png",
    "https://assets.aceternity.com/cloudinary_bkp/Lamp_hlq3ln.png",
    "https://assets.aceternity.com/macbook-scroll.png",
    "https://assets.aceternity.com/cloudinary_bkp/Meteors_fye3ys.png",
    "https://assets.aceternity.com/cloudinary_bkp/Moving_Border_yn78lv.png",
    "https://i.pinimg.com/736x/59/14/63/59146327390e21e369f3c7eab7d8d8f0.jpg",
    "https://i.pinimg.com/736x/5d/2d/3e/5d2d3ee267f2a262962301eb8c5355b6.jpg",
    "https://assets.aceternity.com/wobble-card.png",
    "https://i.pinimg.com/736x/92/6e/1d/926e1d36e4b12c27d5f0511a023a8107.jpg",
  ];
  return (
    <div className="relative mx-auto  flex h-screen bg-black/20 w-full max-w-full min-w-full flex-col items-center justify-center overflow-hidden rounded-3xl">
      <h2 className="relative z-20 mx-auto max-w-4xl text-center text-2xl font-semi  bold text-balance bg-[radial-gradient(61.17%_178.53%_at_38.83%_-13.54%,#3B3B3B_0%,#AD8211_12.61%,#FFE6A4_50%,#AD8211_80%,#FFE6A4_100%)] bg-clip-text text-transparent md:text-4xl lg:text-6xl">
  Your financial future is built one{" "}
  <span className="relative z-20 inline-block rounded-xl bg-[#000]/40 px-4 py-1 text-[#186841] decoration-[6px] underline-offset-[16px] backdrop-blur-sm">
    decision
  </span>{" "}
  at a time.
</h2>
<p className="relative z-20 mx-auto max-w-2xl py-8 text-center text-sm text-neutral-200 md:text-base">
  Investing isn’t just about money—it’s about creating freedom. Every trade,
  every stock, every move you make brings you closer to the life you envision.
</p>

      <div className="relative z-20 flex flex-wrap items-center justify-center gap-4 pt-4">
        <button className="rounded-md bg-blue-800 px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-sky-700 focus:ring-2 focus:ring-sky-500 focus:ring-offset-2 focus:ring-offset-black focus:outline-none">
          Join the club
        </button>
        <button className="rounded-md border border-white/20 bg-white/10 px-6 py-2.5 text-sm font-medium text-white backdrop-blur-sm transition-colors hover:bg-white/20 focus:ring-2 focus:ring-white/20 focus:ring-offset-2 focus:ring-offset-black focus:outline-none">
          Read more
        </button>
      </div>

      {/* overlay */}
      <div className="absolute inset-0 z-10 h-full w-full bg-black/80 dark:bg-black/40" />
      <ThreeDMarquee
        className="pointer-events-none absolute inset-0 h-full w-full"
        images={images}
      />
    </div>
  );
}



// import React from 'react';
// import { Button } from '@/components/ui/button';
// import { ArrowRight } from 'lucide-react';

// const Hero = () => {
//   return (
//     <div className="relative bg-hero-pattern py-16 md:py-24">
//       <div className="container mx-auto grid md:grid-cols-2 gap-12 items-center">
//         <div className="space-y-6 max-w-lg animate-fade-in">
//           <h1 className="text-4xl md:text-6xl font-bold">
//             Buy Unlisted Stocks at your Fingertips
//           </h1>
//           <p className="text-lg text-gray-300 leading-relaxed">
//             Welcome to KuberGrow Financials, your premier destination for accessing early Private equity investment opportunities.
//           </p>
//           <Button className="rounded-full px-8 py-6 bg-gradient-to-r from-brand-purple to-brand-pink text-white text-lg hover:opacity-90">
//             GET STARTED <ArrowRight className="ml-2 h-5 w-5" />
//           </Button>
//         </div>
//         <div className="flex justify-center">
//           <div className="grid grid-cols-2 gap-4">
//             {['BSE', 'ICICI', 'DMart', 'Tata'].map((company, index) => (
//               <div key={index} className="bg-white/10 backdrop-blur-md rounded-xl p-4 shadow-lg border border-white/20">
//                 <div className="text-sm text-blue-300 mb-2">INVESTING PRICE</div>
//                 <div className="text-lg font-bold mb-1">₹{Math.floor(Math.random() * 1000) + 400}/-</div>
//                 <div className="text-sm text-blue-300 mb-2">LISTING PRICE</div>
//                 <div className="text-lg font-bold">₹{Math.floor(Math.random() * 2000) + 1000}/-</div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Hero;
