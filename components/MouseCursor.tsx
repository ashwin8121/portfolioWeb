"use client"

import { useState, useEffect } from "react"

export default function MouseCursor() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0 })
  const [isHovering, setIsHovering] = useState(false)

  useEffect(() => {
    const updateMousePosition = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }

    const handleMouseEnter = () => setIsHovering(true)
    const handleMouseLeave = () => setIsHovering(false)

    window.addEventListener("mousemove", updateMousePosition)

    // Add hover effects for interactive elements
    const interactiveElements = document.querySelectorAll("button, a, .interactive")
    interactiveElements.forEach((el) => {
      el.addEventListener("mouseenter", handleMouseEnter)
      el.addEventListener("mouseleave", handleMouseLeave)
    })

    return () => {
      window.removeEventListener("mousemove", updateMousePosition)
      interactiveElements.forEach((el) => {
        el.removeEventListener("mouseenter", handleMouseEnter)
        el.removeEventListener("mouseleave", handleMouseLeave)
      })
    }
  }, [])

  // Smooth cursor following with easing
  useEffect(() => {
    const updateCursorPosition = () => {
      setCursorPosition((prev) => ({
        x: prev.x + (mousePosition.x - prev.x) * 0.15,
        y: prev.y + (mousePosition.y - prev.y) * 0.15,
      }))
    }

    const animationFrame = requestAnimationFrame(updateCursorPosition)
    return () => cancelAnimationFrame(animationFrame)
  }, [mousePosition, cursorPosition])

  return (
    <>
      {/* Main cursor - soft and smooth */}
      <div
        className="fixed top-0 left-0 w-4 h-4 bg-gradient-to-br from-blue-400 to-purple-400 rounded-full pointer-events-none z-50 mix-blend-multiply transition-all duration-500 ease-out"
        style={{
          transform: `translate(${cursorPosition.x - 8}px, ${cursorPosition.y - 8}px) scale(${isHovering ? 2 : 1})`,
          opacity: 0.6,
        }}
      />

      {/* Outer ring - very soft */}
      <div
        className="fixed top-0 left-0 w-8 h-8 border border-blue-300 rounded-full pointer-events-none z-40 transition-all duration-700 ease-out"
        style={{
          transform: `translate(${cursorPosition.x - 16}px, ${cursorPosition.y - 16}px) scale(${isHovering ? 1.5 : 1})`,
          opacity: isHovering ? 0.4 : 0.2,
        }}
      />
    </>
  )
}
