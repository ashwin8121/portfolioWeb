"use client"

import { useState } from "react"

interface InteractiveSkillTagProps {
  skill: string
  colorClasses: string
  index: number
}

export default function InteractiveSkillTag({ skill, colorClasses, index }: InteractiveSkillTagProps) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <span
      className={`relative cursor-pointer px-3 py-2 rounded-full text-sm font-medium border transition-all duration-500 ease-out interactive ${colorClasses}`}
      style={{
        transform: isHovered ? "scale(1.08) translateY(-4px)" : "scale(1) translateY(0)",
        boxShadow: isHovered
          ? "0 8px 20px rgba(0,0,0,0.08), 0 0 15px rgba(59,130,246,0.15)"
          : "0 1px 3px rgba(0,0,0,0.05)",
        zIndex: isHovered ? 10 : 1,
        transitionDelay: `${index * 20}ms`,
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Soft glow */}
      <div
        className="absolute inset-0 rounded-full opacity-0 transition-all duration-500 ease-out"
        style={{
          opacity: isHovered ? 0.15 : 0,
          background: "radial-gradient(circle, rgba(59,130,246,0.2) 0%, transparent 70%)",
        }}
      />

      {/* Text */}
      <span className="relative z-10">{skill}</span>

      {/* Gentle border animation */}
      <div
        className="absolute inset-0 rounded-full border border-blue-300/50 opacity-0 transition-all duration-500 ease-out"
        style={{
          opacity: isHovered ? 0.4 : 0,
          transform: isHovered ? "scale(1.05)" : "scale(1)",
        }}
      />
    </span>
  )
}
