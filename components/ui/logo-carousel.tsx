"use client"

import React, {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type SVGProps,
} from "react"
import { AnimatePresence, motion } from "motion/react"

// Define the structure for our logo objects
interface Logo {
  name: string
  id: number
  img: React.ComponentType<React.SVGProps<SVGSVGElement>>
}

// Utility function to randomly shuffle an array
// This is used to mix up the order of logos for a more dynamic display
const shuffleArray = <T,>(array: T[]): T[] => {
  const shuffled = [...array]
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }
  return shuffled
}

// Utility function to distribute logos across multiple columns
// This ensures each column has a balanced number of logos
const distributeLogos = (allLogos: Logo[], columnCount: number): Logo[][] => {
  const shuffled = shuffleArray(allLogos)
  const columns: Logo[][] = Array.from({ length: columnCount }, () => [])

  // Distribute logos evenly across columns
  shuffled.forEach((logo, index) => {
    columns[index % columnCount].push(logo)
  })

  // Ensure all columns have the same number of logos by filling shorter columns
  const maxLength = Math.max(...columns.map((col) => col.length))
  columns.forEach((col) => {
    while (col.length < maxLength) {
      col.push(shuffled[Math.floor(Math.random() * shuffled.length)])
    }
  })

  return columns
}

// Props for the LogoColumn component
interface LogoColumnProps {
  logos: Logo[]
  index: number
  currentTime: number
}

// LogoColumn component: Displays a single column of animated logos
const LogoColumn: React.FC<LogoColumnProps> = React.memo(
  ({ logos, index, currentTime }) => {
    const cycleInterval = 2000 // Time each logo is displayed (in milliseconds)
    const columnDelay = index * 200 // Stagger the start of each column's animation
    // Calculate which logo should be displayed based on the current time
    const adjustedTime =
      (currentTime + columnDelay) % (cycleInterval * logos.length)
    const currentIndex = Math.floor(adjustedTime / cycleInterval)

    // Memoize the current logo to prevent unnecessary re-renders
    const CurrentLogo = useMemo(
      () => logos[currentIndex].img,
      [logos, currentIndex]
    )

    return (
      // Framer Motion component for the column container
      <motion.div
        className="w-24 h-14 md:w-48 md:h-24 overflow-hidden relative"
        initial={{ opacity: 0, y: 50 }} // Start invisible and below final position
        animate={{ opacity: 1, y: 0 }} // Animate to full opacity and final position
        transition={{
          delay: index * 0.1, // Stagger the animation of each column
          duration: 0.5,
          ease: "easeOut",
        }}
      >
        {/* AnimatePresence enables animation of components that are removed from the DOM */}
        <AnimatePresence mode="wait">
          {/* Framer Motion component for each logo */}
          <motion.div
            key={`${logos[currentIndex].id}-${currentIndex}`}
            className="absolute inset-0 flex items-center justify-center"
            // Animation for when the logo enters
            initial={{ y: "10%", opacity: 0, filter: "blur(8px)" }}
            // Animation for when the logo is displayed
            animate={{
              y: "0%",
              opacity: 1,
              filter: "blur(0px)",
              transition: {
                type: "spring",
                stiffness: 300,
                damping: 20,
                mass: 1,
                bounce: 0.2,
                duration: 0.5,
              },
            }}
            // Animation for when the logo exits
            exit={{
              y: "-20%",
              opacity: 0,
              filter: "blur(6px)",
              transition: {
                type: "tween",
                ease: "easeIn",
                duration: 0.3,
              },
            }}
          >
            <CurrentLogo className="w-20 h-20 md:w-20 md:h-auto max-w-[80%] max-h-[80%] object-cover" />
          </motion.div>
        </AnimatePresence>
      </motion.div>
    )
  }
)

// Main LogoCarousel component
function LogoCarousel({ columnCount = 2 }: { columnCount?: number }) {
  const [logoSets, setLogoSets] = useState<Logo[][]>([])
  const [currentTime, setCurrentTime] = useState(0)

  // Memoize the array of logos to prevent unnecessary re-renders
  const allLogos: Logo[] = useMemo(
    () => [
      { name: "Apple", id: 1, img: AppleIcon },
      { name: "CEO Supabase", id: 2, img: SupabaseIcon },
      { name: "Vercel", id: 3, img: VercelIcon },
      { name: "Lowes", id: 4, img: LowesIcon },
      { name: "Ally", id: 5, img: AllyLogo },
      { name: "Pierre", id: 6, img: PierreIcon },
      { name: "BMW", id: 7, img: BMWIcon },
      { name: "Claude", id: 8, img: ClaudeAIIcon },
      { name: "Upstash", id: 11, img: UpstashIcon },
      { name: "Typescript", id: 12, img: TypeScriptIcon },
      { name: "Stripe", id: 13, img: StripeIcon },
      { name: "OpenAI", id: 14, img: OpenAIIconBlack },
    ],
    []
  )

  // Distribute logos across columns when the component mounts
  useEffect(() => {
    const distributedLogos = distributeLogos(allLogos, columnCount)
    setLogoSets(distributedLogos)
  }, [allLogos])

  // Function to update the current time (used for logo cycling)
  const updateTime = useCallback(() => {
    setCurrentTime((prevTime) => prevTime + 100)
  }, [])

  // Set up an interval to update the time every 100ms
  useEffect(() => {
    const intervalId = setInterval(updateTime, 100)
    return () => clearInterval(intervalId)
  }, [updateTime])

  // Render the logo columns
  return (
    <div className="flex space-x-4">
      {logoSets.map((logos, index) => (
        <LogoColumn
          key={index}
          logos={logos}
          index={index}
          currentTime={currentTime}
        />
      ))}
    </div>
  )
}

function AppleIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <div className="">
      <img className="w-44 " src="https://zerodha.com/static/images/logo.svg" alt="" />
    </div>
  )
}

function PierreIcon(props: SVGProps<SVGSVGElement>) {
  return (
   <div className="">
      <img className="w-44 " src="https://upstox.com/landing-page-assets/upstox-logo.svg" alt="" />
    </div>
  )
}

function BMWIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <div className="">
      <img className="w-44 " src="https://resources.groww.in/web-assets/img/website-logo/groww-logo-light.svg" alt="" />
    </div>
  )
}

function LowesIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <div className="">
      <img className="w-44 " src="https://res.cloudinary.com/db28konf2/image/upload/v1746998894/01c75460d59c9efb766ab30c0618de7a-removebg-preview_nqj3hq.png" alt="" />
    </div>
  )
}

function AllyLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <div className="">
      <img className="w-44 " src="https://www.icicidirect.com/Content/images/ICICI_logo.svg" alt="" />
    </div>
  )
}

function VercelIcon(props: SVGProps<SVGSVGElement>) {
  return (
     <div className="">
      <img className="w-44 " src="https://www.hdfcsec.com/Content/images/logo.png" alt="" />
    </div>
  )
}

const StripeIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 347 128" xmlns="http://www.w3.org/2000/svg" fill-rule="evenodd" clip-rule="evenodd" stroke-linejoin="round" stroke-miterlimit="2">
  <path fill="none" d="M0 0h346.6v127.4H0z"></path>
  <g fill-rule="nonzero">
    <path d="M149.8 99.3a8 8 0 004.5 1.2c2.5 0 4.6-1.3 4.6-4.2 0-4-9.4-4.5-9.4-9.8 0-3.3 3-5.4 6.5-5.4 1 0 2.6.2 4 .7l-.3 1.8c-.9-.5-2.3-.7-3.7-.7-2.1 0-4.4.9-4.4 3.5 0 4.1 9.3 4.1 9.3 10.1 0 4.1-3.5 5.8-6.7 5.8-2 0-3.5-.4-4.6-1l.2-2zM174.8 101.4c-1.3.6-3 .9-4.3.9-5 0-6.8-3.4-6.8-7.9s2.5-7.8 6.3-7.8c4.2 0 6 3.4 6 7.4v1h-10.3c0 3.1 1.7 5.7 5 5.7 1.3 0 3.2-.6 4.1-1.1v1.8zm-.9-8c0-2.6-1-5.2-3.8-5.2-2.7 0-4.4 2.7-4.4 5.2h8.2zM189.2 89c-1-.5-2.2-.8-3.2-.8-3.6 0-5.7 2.6-5.7 6.2 0 3.4 2 6.3 5.5 6.3 1.1 0 2.2-.3 3.3-.7l.2 1.7a11 11 0 01-3.8.6c-4.8 0-7.2-3.7-7.2-7.9 0-4.5 3-7.8 7.4-7.8 1.8 0 3 .4 3.6.6l-.1 1.8zM204 98.4c0 1.1 0 2.3.2 3.5h-1.8v-2.7c-.7 1.4-1.8 3-4.9 3-3.7 0-5-2.4-5-5.7V87h1.8v9c0 2.9 1 4.7 3.5 4.7 3.4 0 4.4-3 4.4-5.5V87h1.9v11.4zM208.7 90.3l-.1-3.3h1.8v2.9h.1c.7-1.7 2-3.3 3.8-3.3l1.3.2v2c-.4-.2-.9-.2-1.3-.2-3 0-3.7 3.2-3.7 6v7.3h-1.9V90.3zM220.3 83h-1.8v-2.5h1.8V83zm-1.8 4h1.8v15h-1.8V87zM231.4 88.6H228v9.6c0 1.4.5 2.5 2 2.5.7 0 1.2-.2 1.7-.4l.1 1.6c-.4.1-1.3.4-2.2.4-3.3 0-3.4-2.3-3.4-5v-8.7h-3V87h3v-3.6l1.8-.7V87h3.4v1.6zM236.6 83h-1.9v-2.5h1.9V83zm-1.9 4h1.9v15h-1.9V87zM251.2 101.4c-1.3.6-3 .9-4.3.9-5 0-6.8-3.4-6.8-7.9s2.5-7.8 6.3-7.8c4.2 0 6 3.4 6 7.4v1H242c0 3.1 1.7 5.7 5 5.7 1.3 0 3.2-.6 4.1-1.1v1.8zm-.9-8c0-2.6-1-5.2-3.8-5.2-2.7 0-4.4 2.7-4.4 5.2h8.2zM254.7 99.7c1.1.6 2.5 1 3.9 1 1.8 0 3.3-1 3.3-2.7 0-3.5-7.2-3-7.2-7.3 0-3 2.4-4 4.9-4 .8 0 2.4.1 3.7.6L263 89c-1-.4-2.3-.7-3.3-.7-1.9 0-3.2.6-3.2 2.5 0 2.8 7.3 2.4 7.3 7.3 0 3.2-3 4.3-5.2 4.3-1.4 0-2.9-.2-4.2-.7l.2-1.9z" fill="" className="blue"></path>
    <path d="M200.7 72.3c11 0 19.4-6.4 19.4-17.4 0-11-8.4-17.5-19.4-17.5-11 0-19.5 6.4-19.5 17.5 0 11 8.4 17.4 19.5 17.4m0-8c-5.4 0-7.6-4.5-7.6-9.4 0-5 2.2-9.4 7.6-9.4 5.3 0 7.5 4.4 7.5 9.4s-2.2 9.4-7.5 9.4" fill="#ed1d24" className="red"></path>
    <path d="M219 46.2h6.6v13.6c0 8 2.5 12.5 12.9 12.5 2.8 0 5-.3 7.2-.6l-.4-7.5c-1.1.2-2.4.5-3.5.5-3.7 0-4.6-2.1-4.6-6.1V46.2h8v-8h-8V26.6l-11.4 4v7.6H219v8zM285.7 71.6h11.5V55h.1l9.3 16.6h14L308 53.5l11.6-15.3h-12.7l-9.6 14h-.1V26.6l-11.5 4v41zM150.5 71.6H162V55h.2l9.2 16.6h14l-12.6-18.1 11.6-15.3h-12.6l-9.6 14h-.2V26.6l-11.5 3.9v41zM281.6 71.7c-.6-2.6-.7-5.3-.7-8V51.3c0-10.4-7.5-14-16-14-5 0-9.4.7-13.6 2.3l.2 8a22 22 0 0110.8-2.6c4.2 0 7.6 1.3 7.7 5.9-1.5-.3-3.6-.5-5.4-.5-6.3 0-17.5 1.2-17.5 11.6 0 7.3 6 10.6 12.7 10.6 4.8 0 8-1.9 10.7-6 0 1.7.3 3.4.3 5.2h10.8zM258 61c0-3.2 3.1-4.5 7-4.5l5 .2c0 4-2.8 8-7.2 8-2.7 0-4.8-1.3-4.8-3.7" fill="#ed1d24" className="red"></path>
    <path d="M27.3 63.7C27.3 36.8 52.6 15 83.8 15c31.3 0 56.6 21.7 56.6 48.6 0 26.8-25.3 48.6-56.6 48.6-31.2 0-56.5-21.8-56.5-48.6" fill="#003974"></path>
    <path d="M77 30.8L90 26.5v71L77 101.9V30.8z" fill="#ed1d24"></path>
    <path d="M126.3 68.7c-1.2 10.2-6.9 20.4-19.3 20.4-7.3 0-13-5-16.9-11v-7c5 2.4 9.5 5 15.1 5 6.9.2 13-2.4 15.6-7.4h5.5zm-41.5 6.4C79 82 73.5 89 63.2 89c-14.6 0-21.5-14.1-21.5-26 0-11.3 5.4-24.7 19.6-24.7 6.2 0 12.1 3.8 15.7 7.8v9.6c-3-2-9.6-4-14-4-9-.2-17 3.8-16.8 12.7.1 6 6.2 10.2 12.2 10.2 9.3 0 14.9-8.4 19.6-14.8l5.5-7.4c5.2-7.3 11.3-14 21.6-14 12.2 0 19 9.9 21 20h-5.6A13 13 0 00110 53c-9.6 0-15.3 8.8-20 15.3L84.7 75" fill="#fff"></path>
  </g>
</svg>
)

const TypeScriptIcon = (props: SVGProps<SVGSVGElement>) => (
  <div className="">
      <img className="w-44 " src="https://www.motilaloswal.com/media_15c0fcdc4deef99d8a791fee00d99b2066c8eb40a.svg?width=750&format=svg&optimize=medium" alt="" />
    </div>
)

const ClaudeAIIcon = (props: SVGProps<SVGSVGElement>) => (
  <div className="">
      <img className="w-44 " src="https://res.cloudinary.com/db28konf2/image/upload/v1746999535/download_ctit1c.svg" alt="" />
    </div>
)

function SupabaseIcon(props: SVGProps<SVGSVGElement>) {
  return (
   <div className="">
      <img className="w-44 " src="https://www.sharekhan.com/CmsApp/MediaGalary/images/sharekhan_logo-202207131537046949004.svg?0" alt="" />
    </div>
  )
}

function OpenAIIconBlack(props: SVGProps<SVGSVGElement>) {
  return (
    <div className="">
      <img className="w-44 " src="https://simplehai.axisdirect.in/templates/axisdirect/images/logo-unit.svg" alt="" />
    </div>
  )
}

function UpstashIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <div className="">
      <img className="w-44 " src="https://www.iiflcapital.com/_next/image?url=%2F_next%2Fstatic%2Fmedia%2FIIFL_Sec_Logo_Blue%402x.56b3c6f9.png&w=640&q=75" alt="" />
    </div>
  )
}



export { LogoCarousel }
export default LogoCarousel
