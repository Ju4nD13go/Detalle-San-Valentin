"use client"

import { useEffect, useRef, useState } from "react"
import { Heart } from "lucide-react"

export function LoveFooter() {
  const [isVisible, setIsVisible] = useState(false)
  const [clickCount, setClickCount] = useState(0)
  const [floatingHearts, setFloatingHearts] = useState<{ id: number; x: number; y: number }[]>([])
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true)
      },
      { threshold: 0.3 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  const handleHeartClick = (e: React.MouseEvent) => {
    setClickCount((prev) => prev + 1)
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const id = Date.now()
    setFloatingHearts((prev) => [...prev, { id, x, y }])
    setTimeout(() => {
      setFloatingHearts((prev) => prev.filter((h) => h.id !== id))
    }, 1000)
  }

  return (
    <footer
      ref={ref}
      className="relative py-24 md:py-32 px-4 overflow-hidden"
    >
      <div className="absolute inset-0" aria-hidden="true">
        <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-64 h-64 rounded-full bg-accent/10 blur-3xl" />
      </div>

      <div
        className={`relative z-10 max-w-2xl mx-auto text-center transition-all duration-700 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <div
          className="relative inline-block cursor-pointer mb-8"
          onClick={handleHeartClick}
          role="button"
          aria-label="Toca el corazon para enviar amor"
          tabIndex={0}
        >
          <Heart
            className="w-20 h-20 md:w-24 md:h-24 text-primary animate-heartbeat"
            fill="hsl(346, 77%, 50%)"
          />
          {floatingHearts.map((h) => (
            <span
              key={h.id}
              className="absolute pointer-events-none animate-float-up"
              style={{ left: h.x - 10, top: h.y - 10 }}
            >
              <Heart className="w-5 h-5 text-primary" fill="hsl(346, 77%, 50%)" />
            </span>
          ))}
          {clickCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-primary text-primary-foreground text-xs font-sans font-bold rounded-full w-6 h-6 flex items-center justify-center">
              {clickCount}
            </span>
          )}
        </div>

        <h2 className="text-3xl md:text-5xl font-sans font-bold text-foreground mb-4 text-balance">
          Te Amo Infinitamente
        </h2>

        <p className="text-muted-foreground font-serif text-lg leading-relaxed mb-8 max-w-lg mx-auto">
          Eres lo mejor que me ha pasado en la vida. Gracias por existir, gracias por amarme, 
          gracias por ser tu. Feliz San Valentin, mi amor.
        </p>

        <div className="flex items-center justify-center gap-2 text-muted-foreground font-serif text-sm">
          <span>Hecho con</span>
          <Heart className="w-4 h-4 text-primary animate-pulse-glow" fill="hsl(346, 77%, 50%)" />
          <span>para la persona mas hermosa del mundo</span>
        </div>

        <p className="mt-4 text-xs text-muted-foreground/50 font-serif">
          27.03.2025 — Por siempre
        </p>
      </div>
    </footer>
  )
}
