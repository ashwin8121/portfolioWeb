"use client"

import { useState, useEffect, useMemo } from "react"
import { useTheme } from "next-themes"

interface Dot {
  id: number
  x: number
  y: number
  baseSize: number
  lightColor: string
  darkColor: string
}

export default function InteractiveDots() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [windowSize, setWindowSize] = useState({ width: 0, height: 0 })
  const [mounted, setMounted] = useState(false)
  const { theme } = useTheme()

  // Generate dots only once when component mounts
  const dots = useMemo(() => {
    const dotArray: Dot[] = []
    const lightColors = [
      "rgba(59, 130, 246, 0.4)", // blue - reduced opacity
      "rgba(147, 51, 234, 0.4)", // purple - reduced opacity
      "rgba(236, 72, 153, 0.4)", // pink - reduced opacity
      "rgba(34, 197, 94, 0.4)", // green - reduced opacity
      "rgba(249, 115, 22, 0.4)", // orange - reduced opacity
      "rgba(99, 102, 241, 0.4)", // indigo - reduced opacity
      "rgba(168, 85, 247, 0.4)", // violet - reduced opacity
    ]

    const darkColors = [
      "rgba(96, 165, 250, 0.5)", // lighter blue for dark mode - reduced opacity
      "rgba(167, 85, 247, 0.5)", // lighter purple for dark mode - reduced opacity
      "rgba(244, 114, 182, 0.5)", // lighter pink for dark mode - reduced opacity
      "rgba(74, 222, 128, 0.5)", // lighter green for dark mode - reduced opacity
      "rgba(251, 146, 60, 0.5)", // lighter orange for dark mode - reduced opacity
      "rgba(129, 140, 248, 0.5)", // lighter indigo for dark mode - reduced opacity
      "rgba(196, 181, 253, 0.5)", // lighter violet for dark mode - reduced opacity
    ]

    // Create dots
    for (let i = 0; i < 300; i++) {
      const colorIndex = Math.floor(Math.random() * lightColors.length)
      dotArray.push({
        id: i,
        x: Math.random() * 100, // percentage
        y: Math.random() * 100, // percentage
        baseSize: Math.random() * 4 + 3, // 3-7px
        lightColor: lightColors[colorIndex],
        darkColor: darkColors[colorIndex],
      })
    }

    return dotArray
  }, [])

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }

    const handleResize = () => {
      setWindowSize({ width: window.innerWidth, height: window.innerHeight })
    }

    // Set initial window size
    setWindowSize({ width: window.innerWidth, height: window.innerHeight })

    window.addEventListener("mousemove", handleMouseMove)
    window.addEventListener("resize", handleResize)

    return () => {
      window.removeEventListener("mousemove", handleMouseMove)
      window.removeEventListener("resize", handleResize)
    }
  }, [])

  const calculateDotStyle = (dot: Dot) => {
    if (windowSize.width === 0 || windowSize.height === 0)
      return {
        opacity: 0.3, // Reduced base opacity
        backgroundColor: theme === "dark" ? dot.darkColor : dot.lightColor,
      }

    const dotX = (dot.x / 100) * windowSize.width
    const dotY = (dot.y / 100) * windowSize.height

    // Calculate distance from mouse to dot
    const distance = Math.sqrt(Math.pow(mousePosition.x - dotX, 2) + Math.pow(mousePosition.y - dotY, 2))

    // Effect radius - dots within this distance will be affected
    const effectRadius = 200
    const maxScale = 4
    const maxOpacity = 0.8 // Reduced max opacity

    const currentColor = theme === "dark" ? dot.darkColor : dot.lightColor

    if (distance > effectRadius) {
      return {
        transform: `scale(1) translateZ(0px)`,
        opacity: 0.3, // Reduced base opacity
        backgroundColor: currentColor,
      }
    }

    // Calculate effect intensity (1 = at mouse position, 0 = at effect radius)
    const intensity = 1 - distance / effectRadius

    // Calculate scale and opacity based on intensity
    const scale = 1 + intensity * (maxScale - 1)
    const opacity = 0.3 + intensity * (maxOpacity - 0.3)

    // Calculate 3D translation for depth effect
    const translateZ = intensity * 20

    // Calculate slight movement towards mouse for magnetic effect
    const pullStrength = intensity * 0.3
    const deltaX = (mousePosition.x - dotX) * pullStrength
    const deltaY = (mousePosition.y - dotY) * pullStrength

    return {
      transform: `scale(${scale}) translate(${deltaX}px, ${deltaY}px) translateZ(${translateZ}px)`,
      opacity: opacity,
      backgroundColor: currentColor,
      boxShadow: intensity > 0.5 ? `0 0 ${intensity * 15}px ${currentColor}` : "none", // Reduced glow
    }
  }

  // Don't render until mounted to avoid hydration issues
  if (!mounted) {
    return null
  }

  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden"
      style={{ zIndex: 1 }} // Lower z-index so text appears on top
    >
      {dots.map((dot) => (
        <div
          key={dot.id}
          className="absolute rounded-full transition-all duration-300 ease-out"
          style={{
            left: `${dot.x}%`,
            top: `${dot.y}%`,
            width: `${dot.baseSize}px`,
            height: `${dot.baseSize}px`,
            ...calculateDotStyle(dot),
          }}
        />
      ))}
    </div>
  )
}
