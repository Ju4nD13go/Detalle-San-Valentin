"use client"

import { useEffect, useState } from "react"
import { Heart } from "lucide-react"

export function HeroSection() {
  const [isVisible, setIsVisible] = useState(false)
  const [daysCount, setDaysCount] = useState(0)

  useEffect(() => {
    setIsVisible(true)
    const startDate = new Date("2025-03-27")
    const today = new Date()
    const diffTime = Math.abs(today.getTime() - startDate.getTime())
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    
    let count = 0
    const interval = setInterval(() => {
      count += Math.ceil(diffDays / 60)
      if (count >= diffDays) {
        count = diffDays
        clearInterval(interval)
      }
      setDaysCount(count)
    }, 30)

    return () => clearInterval(interval)
  }, [])

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-4 overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute top-10 left-10 w-64 h-64 rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute bottom-10 right-10 w-96 h-96 rounded-full bg-accent/10 blur-3xl" />
        <div className="absolute top-1/3 right-1/4 w-48 h-48 rounded-full bg-primary/5 blur-2xl" />
      </div>

      <div
        className={`relative z-10 text-center transition-all duration-1000 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <div className="flex items-center justify-center gap-3 mb-6">
          <Heart className="w-5 h-5 text-primary animate-pulse-glow" fill="hsl(346, 77%, 50%)" />
          <span className="text-sm tracking-[0.3em] uppercase text-muted-foreground font-serif">
            14 de Febrero, 2026
          </span>
          <Heart className="w-5 h-5 text-primary animate-pulse-glow" fill="hsl(346, 77%, 50%)" />
        </div>

        <h1 className="text-5xl md:text-7xl lg:text-8xl font-sans font-bold text-foreground mb-4 text-balance leading-tight">
          Para Ti,
          <br />
          <span className="animate-shimmer">Mi Amor</span>
        </h1>

        <p className="text-lg md:text-xl text-muted-foreground font-serif max-w-lg mx-auto mb-8 leading-relaxed">
          Cada segundo a tu lado es un regalo que atesoro con todo mi corazon
        </p>

        <div className="inline-flex flex-col items-center gap-2 bg-card/80 backdrop-blur-sm rounded-2xl px-8 py-6 border border-border shadow-lg">
          <span className="text-sm text-muted-foreground font-serif tracking-wide">Juntos desde el</span>
          <span className="text-2xl md:text-3xl font-sans font-bold text-primary">27 de Marzo, 2025</span>
          <div className="flex items-center gap-2 mt-1">
            <Heart className="w-4 h-4 text-primary animate-heartbeat" fill="hsl(346, 77%, 50%)" />
            <span className="text-lg font-serif text-foreground">
              <span className="font-sans font-bold text-accent text-2xl">{daysCount}</span> dias amandote
            </span>
            <Heart className="w-4 h-4 text-primary animate-heartbeat" fill="hsl(346, 77%, 50%)" />
          </div>
        </div>

        <div className="mt-12 animate-bounce">
          <a href="#carta" className="text-primary hover:text-primary/80 transition-colors" aria-label="Desplazarse hacia abajo">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="mx-auto">
              <path d="M7 13l5 5 5-5M7 6l5 5 5-5" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}
