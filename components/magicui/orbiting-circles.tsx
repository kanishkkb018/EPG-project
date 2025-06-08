import { cn } from "@/lib/utils"
import React from "react"

export interface OrbitingCirclesProps extends React.HTMLAttributes<HTMLDivElement> {
  className?: string
  children?: React.ReactNode
  reverse?: boolean
  duration?: number
  delay?: number
  radius?: number
  path?: boolean
  iconSize?: number
  speed?: number
}

export function OrbitingCircles({
  className,
  children,
  reverse,
  duration = 20,
  radius = 140,
  path = true,
  iconSize = 30,
  speed = 1,
  ...props
}: OrbitingCirclesProps) {
  const calculatedDuration = duration / speed
  return (
    <div className="w-full h-full flex items-center justify-center">
      {path && (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          version="1.1"
          className="absolute inset-0 w-full h-full pointer-events-none"
        >
          <circle className="stroke-black/10 stroke-1 dark:stroke-white/30 " cx="50%" cy="50%" r={radius} fill="none" />
        </svg>
      )}
      {React.Children.map(children, (child, index) => {
        const angle = (360 / React.Children.count(children)) * index
        const radians = (angle * Math.PI) / 180
        const x = Math.cos(radians) * radius
        const y = Math.sin(radians) * radius

        return (
          <div
            style={{
              width: `${iconSize}px`,
              height: `${iconSize}px`,
              position: "absolute",
              left: `calc(50% + ${x}px - ${iconSize / 2}px)`,
              top: `calc(50% + ${y}px - ${iconSize / 2}px)`,
              animation: `${reverse ? "orbit-reverse" : "orbit"} ${calculatedDuration}s linear infinite`,
              transformOrigin: `calc(${-x}px + ${iconSize / 2}px) calc(${-y}px + ${iconSize / 2}px)`,
            }}
            className={cn(
              "flex items-center justify-center shadow-lg rounded-full  ",
              className,
            )}
            {...props}
          >
            {child}
          </div>
        )
      })}
    </div>
  )
}
