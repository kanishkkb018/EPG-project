"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { TrendingUp } from "lucide-react"

interface InvestmentCardProps {
  logo: string
  investingPrice: string
  listingPrice: string
  bgColor: string
}

export default function InvestmentCard({ logo, investingPrice, listingPrice, bgColor }: InvestmentCardProps) {
  // Calculate a fake percentage gain for visual effect
  const priceNumeric = Number.parseInt(investingPrice.replace(/[^0-9]/g, ""))
  const listingNumeric = Number.parseInt(listingPrice.replace(/[^0-9]/g, ""))
  const percentageGain = Math.round(((listingNumeric - priceNumeric) / priceNumeric) * 100)

  return (
    <motion.div
      className={`${bgColor} rounded-5xl shadow-xl overflow-hidden w-full h-full border border-purple-100/10 hover:shadow-purple-500/10 transition-all duration-300`}
      whileHover={{
        y: -5,
        boxShadow: "0 20px 25px -5px rgba(124, 58, 237, 0.1), 0 10px 10px -5px rgba(124, 58, 237, 0.04)",
      }}
    >
      <div className="p-6 flex justify-center items-center h-[120px] bg-gradient-to-b from-gray-50 to-white">
        <Image
          src={logo || "/placeholder.svg"}
          alt="Company Logo"
          width={100}
          height={100}
          className="h-16 w-auto object-contain"
        />
      </div>

      <div className="p-4 bg-gradient-to-br from-purple-900/5 to-purple-800/10">
        <div className="text-center mb-4">
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
            <TrendingUp className="w-3 h-3 mr-1" />+{percentageGain}% Gain
          </span>
        </div>

        <div className="space-y-3">
          <div className="bg-gradient-to-r from-purple-600 to-purple-700 text-white p-3 rounded-lg flex justify-between items-center">
            <span className="text-xs font-medium uppercase tracking-wider">Investing Price</span>
            <span className="font-bold text-lg">{investingPrice}</span>
          </div>

          <div className="bg-gradient-to-r from-purple-800 to-purple-900 text-white p-3 rounded-lg flex justify-between items-center">
            <span className="text-xs font-medium uppercase tracking-wider">Listing Price</span>
            <span className="font-bold text-lg">{listingPrice}</span>
          </div>
        </div>

        <div className="mt-4 pt-3 border-t border-purple-100/10">
          <button className="w-full py-2 bg-white text-purple-900 rounded-lg font-medium hover:bg-purple-50 transition-colors">
            Invest Now
          </button>
        </div>
      </div>
    </motion.div>
  )
}
