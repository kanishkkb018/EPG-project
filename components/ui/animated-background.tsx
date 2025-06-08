"use client"

import { useEffect, useRef } from "react"
import { motion } from "framer-motion"

export default function AnimatedBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // Set canvas dimensions
    const setCanvasDimensions = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    setCanvasDimensions()
    window.addEventListener("resize", setCanvasDimensions)

    // Create gradient background
    const createGradient = () => {
      const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height)
      gradient.addColorStop(0, "#1a1155")
      gradient.addColorStop(1, "#4a1b6d")
      return gradient
    }

    // Create circles
    const circles: Circle[] = []

    class Circle {
      x: number
      y: number
      radius: number
      color: string
      alpha: number
      speed: number

      constructor() {
        this.x = Math.random() * canvas!.width
        this.y = Math.random() * canvas!.height
        this.radius = Math.random() * 100 + 50
        this.color = "#ffffff"
        this.alpha = Math.random() * 0.05 + 0.02
        this.speed = Math.random() * 0.2 + 0.1
      }

      draw() {
        if (!ctx) return
        ctx.beginPath()
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(255, 255, 255, ${this.alpha})`
        ctx.fill()
      }

      update() {
        this.y -= this.speed

        if (this.y + this.radius < 0) {
          this.y = canvas!.height + this.radius
          this.x = Math.random() * canvas!.width
        }
      }
    }

    // Create initial circles
    for (let i = 0; i < 15; i++) {
      circles.push(new Circle())
    }

    // Animation loop
    const animate = () => {
      ctx.fillStyle = createGradient()
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      circles.forEach((circle) => {
        circle.draw()
        circle.update()
      })

      requestAnimationFrame(animate)
    }

    animate()

    return () => {
      window.removeEventListener("resize", setCanvasDimensions)
    }
  }, [])

  return (
    <>
      <canvas ref={canvasRef} className="absolute top-0 left-0 w-full h-full z-0" />
      <motion.div
        className="absolute top-0 left-0 w-full h-full z-1 bg-gradient-to-br from-[#1a1155]/80 to-[#4a1b6d]/80"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      />
    </>
  )
}
