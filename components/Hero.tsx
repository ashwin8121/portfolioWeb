"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowDown, Github, Linkedin, Mail, Twitter } from "lucide-react"
import { Button } from "@/components/ui/button"
import { portfolioConfig } from "@/lib/portfolio-config"
import InteractiveDots from "./InteractiveDots"

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false)
  const [mousePosition, setMousePosition] = useState({ x: 0.5, y: 0.5 })
  const [smoothMouse, setSmoothMouse] = useState({ x: 0.5, y: 0.5 })

  useEffect(() => {
    setIsVisible(true)
  }, [])

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = e.clientX / window.innerWidth
      const y = e.clientY / window.innerHeight
      setMousePosition({ x, y })
    }

    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  // Ultra smooth mouse following
  useEffect(() => {
    const animate = () => {
      setSmoothMouse((prev) => ({
        x: prev.x + (mousePosition.x - prev.x) * 0.03,
        y: prev.y + (mousePosition.y - prev.y) * 0.03,
      }))
    }

    const animationFrame = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(animationFrame)
  }, [mousePosition, smoothMouse])

  return (
    <section className="min-h-screen flex items-center justify-center relative pt-20 overflow-hidden bg-white dark:bg-gray-900 transition-colors duration-300">
      {/* Interactive Dots - only in Hero section */}
      <InteractiveDots />

      {/* Soft gradient background */}
      <div
        className="absolute inset-0 opacity-40 transition-all duration-[2000ms] ease-out"
        style={{
          background: `radial-gradient(circle at ${smoothMouse.x * 100}% ${smoothMouse.y * 100}%, 
            rgba(59, 130, 246, 0.08) 0%, 
            rgba(147, 51, 234, 0.05) 30%, 
            rgba(236, 72, 153, 0.03) 60%, 
            transparent 80%)`,
          zIndex: 2,
        }}
      />

      {/* Gentle background shapes */}
      <div className="absolute inset-0 overflow-hidden" style={{ zIndex: 2 }}>
        <div
          className="absolute w-72 h-72 bg-gradient-to-r from-blue-200/20 to-purple-200/15 rounded-full blur-3xl transition-all duration-[3000ms] ease-out"
          style={{
            transform: `translate(${(smoothMouse.x - 0.5) * 20}px, ${(smoothMouse.y - 0.5) * 15}px) rotate(${smoothMouse.x * 5}deg)`,
            left: "10%",
            top: "20%",
          }}
        />
        <div
          className="absolute w-96 h-96 bg-gradient-to-r from-purple-200/15 to-pink-200/10 rounded-full blur-3xl transition-all duration-[4000ms] ease-out"
          style={{
            transform: `translate(${(smoothMouse.x - 0.5) * -15}px, ${(smoothMouse.y - 0.5) * 20}px) rotate(${smoothMouse.x * -3}deg)`,
            right: "5%",
            bottom: "10%",
          }}
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative" style={{ zIndex: 10 }}>
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div
            className={`space-y-8 transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white leading-tight">
                Hi, I'm{" "}
                <span
                  className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 interactive cursor-pointer transition-all duration-700 hover:scale-105 inline-block"
                  style={{
                    filter: `hue-rotate(${smoothMouse.x * 10}deg)`,
                  }}
                >
                  {portfolioConfig.personal.name}
                </span>
              </h1>
              <h2 className="text-xl sm:text-2xl text-gray-600 dark:text-gray-300 font-medium">
                {portfolioConfig.personal.title}
              </h2>
              <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
                {portfolioConfig.personal.description}
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                asChild
                size="lg"
                className="bg-blue-600 hover:bg-blue-700 interactive transform hover:scale-105 transition-all duration-500 ease-out dark:bg-blue-500 dark:hover:bg-blue-600"
              >
                <Link href="#projects">View My Work</Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="interactive transform hover:scale-105 transition-all duration-500 ease-out bg-transparent dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800"
              >
                <Link href="#contact">Get In Touch</Link>
              </Button>
            </div>

            {/* Social Links */}
            <div className="flex space-x-6">
              {[
                { href: portfolioConfig.social.github, icon: Github },
                { href: portfolioConfig.social.linkedin, icon: Linkedin },
                { href: portfolioConfig.social.twitter, icon: Twitter },
                { href: `mailto:${portfolioConfig.personal.email}`, icon: Mail },
              ].map(({ href, icon: Icon }, index) => (
                <Link
                  key={index}
                  href={href}
                  className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-500 interactive transform hover:scale-110 hover:rotate-6"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Icon size={24} />
                </Link>
              ))}
            </div>
          </div>

          {/* Profile Image */}
          <div
            className={`flex justify-center lg:justify-end transition-all duration-1000 delay-300 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            <div
              className="relative interactive"
              style={{
                transform: `perspective(1000px) rotateX(${(smoothMouse.y - 0.5) * 2}deg) rotateY(${(smoothMouse.x - 0.5) * 2}deg)`,
                transition: "transform 1000ms ease-out",
              }}
            >
              <div className="w-80 h-80 rounded-full overflow-hidden border-8 border-white shadow-2xl transition-all duration-700 hover:shadow-3xl">
                <Image
                  src={portfolioConfig.personal.avatar || "/placeholder.svg"}
                  alt={portfolioConfig.personal.name}
                  width={320}
                  height={320}
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
                />
              </div>
              <div
                className="absolute -bottom-4 -right-4 w-24 h-24 bg-blue-600 rounded-full flex items-center justify-center shadow-lg transition-all duration-700 hover:bg-blue-700 hover:scale-110"
                style={{
                  transform: `translate(${(smoothMouse.x - 0.5) * 5}px, ${(smoothMouse.y - 0.5) * 5}px)`,
                  transition: "transform 800ms ease-out",
                }}
              >
                <ArrowDown className="text-white animate-bounce" size={32} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
