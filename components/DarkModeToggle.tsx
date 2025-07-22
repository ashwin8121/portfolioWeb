"use client"

import { useState, useEffect } from "react"
import { useTheme } from "next-themes"
import { Moon, Sun } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function DarkModeToggle() {
  const [mounted, setMounted] = useState(false)
  const { theme, setTheme } = useTheme()

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return null
  }

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className="interactive relative overflow-hidden transition-all duration-300 hover:scale-110"
    >
      <div className="relative z-10">
        {theme === "dark" ? (
          <Sun className="h-5 w-5 text-yellow-500 transition-all duration-300" />
        ) : (
          <Moon className="h-5 w-5 text-blue-600 transition-all duration-300" />
        )}
      </div>

      {/* Soft glow effect */}
      <div
        className={`absolute inset-0 rounded-md opacity-0 transition-all duration-300 hover:opacity-20 ${
          theme === "dark"
            ? "bg-gradient-to-r from-yellow-400 to-orange-400"
            : "bg-gradient-to-r from-blue-400 to-purple-400"
        }`}
      />
    </Button>
  )
}
