"use client"

import { useState, useEffect } from "react"

interface TrailPoint {
  x: number
  y: number
  id: number
}

export default function MouseTrail() {
  const [trail, setTrail] = useState<TrailPoint[]>([])

  useEffect(() => {
    let mouseTrailId = 0

    const handleMouseMove = (e: MouseEvent) => {
      const newPoint: TrailPoint = {
        x: e.clientX,
        y: e.clientY,
        id: mouseTrailId++,
      }

      setTrail((prevTrail) => {
        const newTrail = [newPoint, ...prevTrail.slice(0, 19)] // Keep only last 20 points
        return newTrail
      })
    }

    window.addEventListener("mousemove", handleMouseMove)

    // Clean up old trail points
    const interval = setInterval(() => {
      setTrail((prevTrail) => prevTrail.slice(0, 15))
    }, 50)

    return () => {
      window.removeEventListener("mousemove", handleMouseMove)
      clearInterval(interval)
    }
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none z-30">
      {trail.map((point, index) => (
        <div
          key={point.id}
          className="absolute w-2 h-2 bg-blue-400 rounded-full transition-all duration-300 ease-out"
          style={{
            left: point.x - 4,
            top: point.y - 4,
            opacity: ((trail.length - index) / trail.length) * 0.6,
            transform: `scale(${(trail.length - index) / trail.length})`,
          }}
        />
      ))}
    </div>
  )
}
