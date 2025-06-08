"use client";

import React, { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { MagicCard } from "@/components/ui/magicCard";
import { motion, AnimatePresence } from "framer-motion";

const UnlistedShares = () => {
  const shares = [
    {
      name: "Infosys",
      logo: "https://i.pinimg.com/736x/97/83/22/9783222e98b0d5141519b41e7203ff9a.jpg",
      sector: "IT Services",
      isin: "INE009A01021",
      depositories: ["NSDL", "CDSL"],
    },
    {
      name: "HDFC Bank",
      logo: "https://i.pinimg.com/736x/cc/15/74/cc1574e6b15ed8aa8a7759c2c9220429.jpg",
      sector: "Banking",
      isin: "INE040A01034",
      depositories: ["NSDL", "CDSL"],
    },
    {
      name: "Tata Motors",
      logo: "https://i.pinimg.com/736x/17/04/32/1704328ab598666b72c03be5b3ad9ed3.jpg",
      sector: "Automobile",
      isin: "INE155A01022",
      depositories: ["NSDL", "CDSL"],
    },
    {
      name: "Adani Green Energy",
      logo: "https://i.pinimg.com/736x/9e/de/d1/9eded17e1e27b4b3a773239a523967fe.jpg",
      sector: "Renewable Energy",
      isin: "INE364U01010",
      depositories: ["NSDL", "CDSL"],
    },
    {
      name: "Zomato",
      logo: "https://i.pinimg.com/736x/1f/e4/43/1fe443aae65a1d11c4af663182295e3b.jpg",
      sector: "Food Delivery",
      isin: "INE758T01015",
      depositories: ["NSDL", "CDSL"],
    },
    {
      name: "Indian Oil Corporation",
      logo: "https://i.pinimg.com/736x/df/ed/aa/dfedaafb53583f8382b5f54203e1bc9d.jpg",
      sector: "Oil & Gas",
      isin: "INE242A01010",
      depositories: ["NSDL", "CDSL"],
    },
  ];
  
  const [index, setIndex] = useState(0);
  const itemsPerPage = 3;

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % Math.ceil(shares.length / itemsPerPage));
    }, 4000); // Move every 4s
    return () => clearInterval(interval);
  }, []);

  const visibleShares = shares.slice(
    index * itemsPerPage,
    index * itemsPerPage + itemsPerPage
  );

  return (
    <div className="py-20 overflow-hidden">
      <h2 className="text-4xl md:text-5xl font-semibold text-center mb-6 bg-[radial-gradient(61.17%_178.53%_at_38.83%_-13.54%,#3B3B3B_0%,#888787_12.61%,#FFFFFF_50%,#888787_80%,#3B3B3B_100%)] bg-clip-text text-transparent">
        Best Sellers
      </h2>
      <p className="text-center text-gray-300 mb-16 max-w-3xl mx-auto">
        Explore our top picks of unlisted shares available through our platform:
      </p>

      <div className="w-full max-w-6xl mx-auto overflow-hidden">
        <motion.div
          key={index}
          initial={{ x: "100%", opacity: 0 }}
          animate={{ x: "0%", opacity: 1 }}
          exit={{ x: "-100%", opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {visibleShares.map((share, idx) => (
            <motion.div
              key={idx}
              // whileHover={{ scale: 1.05 }}
              className="group relative w-full h-fit my-auto"
            >
              <MagicCard className="bg-transparent rounded-3xl transition-all duration-500 ease-in-out group-hover:shadow-xl">
                <div className="bg-transparent h-[70vh] border-none rounded-2xl flex flex-col items-center relative overflow-hidden p-4">
                  {/* Hover background */}
                  <div className="absolute inset-0 z-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-b from-[#00b960ea]  to-[#03512b] rounded-2xl" />

                  <div className="z-10 rounded-lg p-4 mb-6 w-36 h-36 flex items-center justify-center">
                    <img
                      src={share.logo}
                      alt={share.name}
                      className=" max-w-full rounded-[4px] object-cover"
                    />
                  </div>
                  <h3 className="text-2xl z-10 font-bold mb-1 bg-gradient-to-r from-[#FFE6A4] to-[#AD8211] bg-clip-text text-transparent">
                    {share.name}
                  </h3>
                  <p className="text-sm z-10 text-gray-300 mb-1">
                    ISIN: {share.isin}
                  </p>
                  <p className="text-sm text-gray-300 mb-1">
                    Sector: {share.sector}
                  </p>
                  <p className="text-sm text-gray-300 mb-6">
                    Depository: {share.depositories.join(", ")}
                  </p>
                  <Button className="bg-gradient-to-r from-[#FFE6A4] to-[#AD8211] z-10 rounded-full hover:opacity-90">
                    Invest Now
                  </Button>
                </div>
              </MagicCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default UnlistedShares;
