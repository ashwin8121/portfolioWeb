"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"

interface SoftParallaxProps {
  children: React.ReactNode
}

export default function SoftParallax({ children }: SoftParallaxProps) {
  const [mousePosition, setMousePosition] = useState({ x: 0.5, y: 0.5 })
  const [smoothPosition, setSmoothPosition] = useState({ x: 0.5, y: 0.5 })
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = e.clientX / window.innerWidth
      const y = e.clientY / window.innerHeight
      setMousePosition({ x, y })
    }

    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  // Smooth easing animation
  useEffect(() => {
    const animate = () => {
      setSmoothPosition((prev) => ({
        x: prev.x + (mousePosition.x - prev.x) * 0.02,
        y: prev.y + (mousePosition.y - prev.y) * 0.02,
      }))
    }

    const animationFrame = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(animationFrame)
  }, [mousePosition, smoothPosition])

  return (
    <div ref={containerRef} className="relative">
      {/* Soft floating background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div
          className="absolute w-96 h-96 bg-gradient-to-br from-blue-100/30 to-purple-100/20 dark:from-blue-900/20 dark:to-purple-900/15 rounded-full blur-3xl transition-all duration-[3000ms] ease-out"
          style={{
            transform: `translate(${(smoothPosition.x - 0.5) * 60}px, ${(smoothPosition.y - 0.5) * 40}px)`,
            left: "20%",
            top: "10%",
          }}
        />
        <div
          className="absolute w-80 h-80 bg-gradient-to-br from-purple-100/25 to-pink-100/15 dark:from-purple-900/20 dark:to-pink-900/15 rounded-full blur-3xl transition-all duration-[4000ms] ease-out"
          style={{
            transform: `translate(${(smoothPosition.x - 0.5) * -40}px, ${(smoothPosition.y - 0.5) * 60}px)`,
            right: "15%",
            top: "50%",
          }}
        />
        <div
          className="absolute w-64 h-64 bg-gradient-to-br from-blue-100/20 to-cyan-100/15 dark:from-blue-900/15 dark:to-cyan-900/10 rounded-full blur-3xl transition-all duration-[5000ms] ease-out"
          style={{
            transform: `translate(${(smoothPosition.x - 0.5) * 30}px, ${(smoothPosition.y - 0.5) * -30}px)`,
            left: "60%",
            bottom: "20%",
          }}
        />
      </div>

      {/* Gentle floating particles */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-10">
        {Array.from({ length: 12 }).map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-blue-200/40 dark:bg-blue-400/30 rounded-full transition-all duration-[2000ms] ease-out"
            style={{
              left: `${20 + i * 7}%`,
              top: `${15 + i * 6}%`,
              transform: `translate(${(smoothPosition.x - 0.5) * (10 + i * 2)}px, ${(smoothPosition.y - 0.5) * (8 + i * 1.5)}px)`,
              opacity: 0.3 + (i % 3) * 0.1,
            }}
          />
        ))}
      </div>

      <div className="relative z-20">{children}</div>
    </div>
  )
}
