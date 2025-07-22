"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"

interface ParallaxContainerProps {
  children: React.ReactNode
}

export default function ParallaxContainer({ children }: ParallaxContainerProps) {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect()
        const x = (e.clientX - rect.left) / rect.width
        const y = (e.clientY - rect.top) / rect.height
        setMousePosition({ x, y })
      }
    }

    const container = containerRef.current
    if (container) {
      container.addEventListener("mousemove", handleMouseMove)
      return () => container.removeEventListener("mousemove", handleMouseMove)
    }
  }, [])

  return (
    <div ref={containerRef} className="relative">
      {/* Floating background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div
          className="absolute w-96 h-96 bg-blue-100 rounded-full opacity-20 blur-3xl transition-transform duration-1000 ease-out"
          style={{
            transform: `translate(${mousePosition.x * 100}px, ${mousePosition.y * 100}px)`,
            left: "10%",
            top: "20%",
          }}
        />
        <div
          className="absolute w-80 h-80 bg-purple-100 rounded-full opacity-20 blur-3xl transition-transform duration-1500 ease-out"
          style={{
            transform: `translate(${mousePosition.x * -80}px, ${mousePosition.y * 120}px)`,
            right: "10%",
            top: "60%",
          }}
        />
        <div
          className="absolute w-64 h-64 bg-pink-100 rounded-full opacity-20 blur-3xl transition-transform duration-2000 ease-out"
          style={{
            transform: `translate(${mousePosition.x * 60}px, ${mousePosition.y * -60}px)`,
            left: "60%",
            bottom: "20%",
          }}
        />
      </div>

      {/* Floating dots */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-10">
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-blue-300 rounded-full opacity-30 transition-transform duration-1000 ease-out"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              transform: `translate(${mousePosition.x * ((i % 3) + 1) * 20}px, ${mousePosition.y * ((i % 3) + 1) * 20}px)`,
              transitionDelay: `${i * 50}ms`,
            }}
          />
        ))}
      </div>

      <div className="relative z-20">{children}</div>
    </div>
  )
}
