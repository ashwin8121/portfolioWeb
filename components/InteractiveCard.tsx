"use client"

import type React from "react"

import { useState, useRef } from "react"

interface InteractiveCardProps {
  children: React.ReactNode
  className?: string
}

export default function InteractiveCard({ children, className = "" }: InteractiveCardProps) {
  const [mousePosition, setMousePosition] = useState({ x: 0.5, y: 0.5 })
  const [isHovering, setIsHovering] = useState(false)
  const cardRef = useRef<HTMLDivElement>(null)

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!cardRef.current) return

    const rect = cardRef.current.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width
    const y = (e.clientY - rect.top) / rect.height

    setMousePosition({ x, y })
  }

  const handleMouseEnter = () => {
    setIsHovering(true)
  }

  const handleMouseLeave = () => {
    setIsHovering(false)
    setMousePosition({ x: 0.5, y: 0.5 })
  }

  return (
    <div
      ref={cardRef}
      className={`relative overflow-hidden transition-all duration-700 ease-out ${className}`}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: isHovering
          ? `perspective(1000px) rotateX(${(mousePosition.y - 0.5) * 4}deg) rotateY(${(mousePosition.x - 0.5) * 4}deg) translateZ(8px)`
          : "perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)",
      }}
    >
      {/* Soft spotlight effect */}
      <div
        className="absolute inset-0 opacity-0 transition-all duration-700 ease-out pointer-events-none"
        style={{
          opacity: isHovering ? 0.06 : 0,
          background: `radial-gradient(circle at ${mousePosition.x * 100}% ${mousePosition.y * 100}%, rgba(59, 130, 246, 0.3) 0%, transparent 60%)`,
        }}
      />

      {/* Gentle glowing border */}
      <div
        className="absolute inset-0 rounded-lg opacity-0 transition-all duration-700 ease-out pointer-events-none"
        style={{
          opacity: isHovering ? 0.3 : 0,
          background: `linear-gradient(135deg, transparent 0%, rgba(59, 130, 246, 0.1) ${mousePosition.x * 100}%, transparent 100%)`,
        }}
      />

      <div className="relative z-10">{children}</div>
    </div>
  )
}
