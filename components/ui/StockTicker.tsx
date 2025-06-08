"use client"

import { useState, useEffect } from "react"
// import Image from "next/image"
// import Link from "next/link"
import { motion } from "framer-motion"
import { ChevronLeft, ChevronRight, MessageCircle, TrendingUp } from "lucide-react"
import { Button } from "@/components/ui/button"
// import InvestmentCard from "./investment-card"
// import {BackgroundGradientAnimation} from "./background-gradient-animation"
import Threads from './threads';
import StockCarousel from "./StockCarousel"


export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0)

  const investments = [
    {
      logo: "/hdfc-life.png",
      investingPrice: "Rs. 210/-",
      listingPrice: "Rs. 311/-",
      bgColor: "bg-white",
    },
    {
      logo: "/cdsl.png",
      investingPrice: "Rs. 60/-",
      listingPrice: "Rs. 250/-",
      bgColor: "bg-white",
    },
    {
      logo: "/au-small-finance.png",
      investingPrice: "Rs. 175/-",
      listingPrice: "Rs. 525/-",
      bgColor: "bg-white",
    },
    {
      logo: "/placeholder.svg?height=100&width=100",
      investingPrice: "Rs. 150/-",
      listingPrice: "Rs. 400/-",
      bgColor: "bg-white",
    },
    {
      logo: "/reliance.png",
      investingPrice: "Rs. 320/-",
      listingPrice: "Rs. 580/-",
      bgColor: "bg-white",
    },
    {
      logo: "/tata-motors.png",
      investingPrice: "Rs. 95/-",
      listingPrice: "Rs. 275/-",
      bgColor: "bg-white",
    },
    {
      logo: "/icici-bank.png",
      investingPrice: "Rs. 180/-",
      listingPrice: "Rs. 430/-",
      bgColor: "bg-white",
    },
    {
      logo: "/infosys.png",
      investingPrice: "Rs. 240/-",
      listingPrice: "Rs. 520/-",
      bgColor: "bg-white",
    },
    {
      logo: "/bharti-airtel.png",
      investingPrice: "Rs. 135/-",
      listingPrice: "Rs. 390/-",
      bgColor: "bg-white",
    },
    {
      logo: "/sbi.png",
      investingPrice: "Rs. 110/-",
      listingPrice: "Rs. 340/-",
      bgColor: "bg-white",
    },
  ]

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev === Math.ceil(investments.length / 3) - 1 ? 0 : prev + 1))
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? Math.ceil(investments.length / 3) - 1 : prev - 1))
  }

  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide()
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  return (
    <main className="relative max-h-screen overflow-hidden  bg-gradient-to-br from-[#43e596] to-[#03301d]">
<img className="absolute inset-0 object-cover w-full h-full -z-0" src="https://res.cloudinary.com/kanishkkcloud18/image/upload/v1748215169/Kanishkk/oogljicrkpzehgtfit09.webp" alt="" />

      {/* <BackgroundGradientAnimation   /> */}
      {/* <div className="h-full" style={{ width: '100%', position: 'absolute' }}>
      <Threads
        amplitude={2.5}
        distance={0.6}
        enableMouseInteraction={true}
        color={[255, 230, 1]} // Golden color (RGB for gold)
      />
    </div> */}
      <div className="relative z-10">
        {/* <header className="container mx-auto px-4 py-6 flex items-center justify-between">
          <div className="flex items-center">
            <Image src="/kubergrow-logo.png" alt="KuberGrow Logo" width={150} height={40} className="h-10 w-auto" />
          </div>

          <nav className="hidden md:flex items-center space-x-8">
            <Link href="#" className="text-white hover:text-purple-200 transition-colors font-medium">
              UNLISTED SHARES
            </Link>
            <Link href="#" className="text-white hover:text-purple-200 transition-colors font-medium">
              ABOUT
            </Link>
            <Link href="#" className="text-white hover:text-purple-200 transition-colors font-medium">
              FEATURES
            </Link>
            <Link href="#" className="text-white hover:text-purple-200 transition-colors font-medium">
              BLOGS
            </Link>
            <Link href="#" className="text-white hover:text-purple-200 transition-colors font-medium">
              NEWS
            </Link>
            <Link href="#" className="text-white hover:text-purple-200 transition-colors font-medium">
              FAQ
            </Link>
            <Link href="#" className="text-white hover:text-purple-200 transition-colors font-medium">
              CHANNEL PARTNER
            </Link>
            <Link href="#" className="text-white hover:text-purple-200 transition-colors font-medium">
              CONTACT US
            </Link>
          </nav>

          <Button className="bg-white text-purple-900 hover:bg-purple-100 font-bold rounded-full px-8">LOGIN</Button>
        </header> */}

        <section className="container mx-auto px-4 py-16 md:py-28 flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 space-y-6 mb-10 md:mb-0 px-6">
            <motion.h1
              className="text-4xl md:text-6xl pb-1 bg-[radial-gradient(61.17%_178.53%_at_38.83%_-13.54%,#3B3B3B_0%,#AD8211_12.61%,#FFE6A4_50%,#AD8211_80%,#FFE6A4_100%)] bg-clip-text text-transparent font-semibold leading-normal"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              Buy Unlisted Stocks at your Fingertips
            </motion.h1>

            <motion.p
              className="text-lg text-purple-100  max-w-[34rem]"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Welcome to KuberGrow Financials, your premier destination for accessing early Private equity investment
              opportunities.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <Button className=" text-white bg-gradient-to-r from-[#FFE6A4] to-[#AD8211] hover:bg-purple-100 font-bold rounded-full px-6 py-4 text-md">
                GET STARTED <ChevronRight className="ml-2 h-5 w-5" />
              </Button>
            </motion.div>
          </div>

          {/* <div className="md:w-1/2 relative">
            <motion.div
              className="relative overflow-hidden h-[450px] w-full"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <div className="flex items-center justify-center h-full">
                <button
                  onClick={prevSlide}
                  className="absolute left-0 z-10 bg-white/10 hover:bg-white/20 rounded-full p-2 backdrop-blur-sm"
                  aria-label="Previous slide"
                >
                  <ChevronLeft className="h-6 w-6 text-white" />
                </button>

                <div className="flex overflow-hidden w-full max-w-[900px]">
                  <motion.div
                    className="flex transition-all duration-500"
                    animate={{
                      x: `${-currentSlide * (100 / 3)}%`,
                    }}
                    transition={{ duration: 0.5 }}
                  >
                    {investments.map((investment, index) => (
                      <div key={index} className="min-w-[33.333%] px-2">
                        <InvestmentCard {...investment} />
                      </div>
                    ))}
                  </motion.div>
                </div>

                <button
                  onClick={nextSlide}
                  className="absolute right-0 z-10 bg-white/10 hover:bg-white/20 rounded-full p-2 backdrop-blur-sm"
                  aria-label="Next slide"
                >
                  <ChevronRight className="h-6 w-6 text-white" />
                </button>
              </div>

              <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                {Array.from({ length: Math.ceil(investments.length / 3) }).map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    className={`w-2 h-2 rounded-full transition-colors ${
                      currentSlide === index ? "bg-white" : "bg-white/30"
                    }`}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>
            </motion.div>
          </div> */}
           <div className=" relative">
            {/* <div className="absolute -inset-1 bg-gradient-to-r from-rolex-green/20 to-blue-accent/20 blur-md"></div> */}
            {/* <div className="flex items-center justify-between mb-8 relative">
              <div className="flex items-center gap-2">
                <TrendingUp className="h-6 w-6 text-rolex-green" />
                <h2 className="text-2xl font-bold bg-gradient-to-r from-rolex-green to-blue-accent bg-clip-text text-transparent">
                  Best Performing Stocks
                </h2>
              </div>
              <Link 
                href="/stocks" 
                className="flex items-center gap-1 text-blue-accent hover:text-blue-accent/80 transition-colors"
              >
                View All
                <ChevronRight className="h-4 w-4" />
              </Link>
            </div> */}
            
            <StockCarousel />
          </div>
          
        </section>
      </div>

      {/* <div className="fixed bottom-6 right-6 z-20">
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 1.5, type: "spring" }}
          className="bg-green-500 text-white p-4 rounded-full shadow-lg cursor-pointer hover:bg-green-600 transition-colors"
        >
          <MessageCircle className="h-6 w-6" />
        </motion.div>
        <div className="absolute -top-12 right-0 bg-white text-gray-800 px-4 py-2 rounded-lg shadow-lg text-sm whitespace-nowrap">
          Need Help? Chat with us
        </div>
      </div> */}
    </main>
  )
}
