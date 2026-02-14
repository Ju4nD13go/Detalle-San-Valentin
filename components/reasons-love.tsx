"use client"

import { useEffect, useRef, useState } from "react"
import { Heart } from "lucide-react"

const reasons = [
  "Tu sonrisa ilumina hasta el dia mas oscuro",
  "Tu risa es la melodia mas hermosa del mundo",
  "Haces que cada momento sea especial",
  "Tu abrazo es mi lugar seguro",
  "Me haces querer ser mejor persona cada dia",
  "Contigo aprendi lo que es el amor verdadero",
  "Tu mirada me hace sentir la persona mas afortunada",
  "Eres la primera persona en quien pienso al despertar",
  "Tu bondad es infinita y me inspira",
  "Cada dia contigo es un regalo",
  "Me complementas de la manera mas perfecta",
  "Eres mi hogar, sin importar donde estemos",
]

export function ReasonsLove() {
  const [isVisible, setIsVisible] = useState(false)
  const [revealedCards, setRevealedCards] = useState<Set<number>>(new Set())
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [])

  const toggleCard = (index: number) => {
    setRevealedCards((prev) => {
      const newSet = new Set(prev)
      if (newSet.has(index)) {
        newSet.delete(index)
      } else {
        newSet.add(index)
      }
      return newSet
    })
  }

  return (
    <section id="razones" ref={ref} className="relative py-24 md:py-32 px-4 bg-secondary/30">
      <div className="max-w-5xl mx-auto">
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <span className="text-sm tracking-[0.3em] uppercase text-muted-foreground font-serif">
            Porque Te Amo
          </span>
          <h2 className="text-3xl md:text-5xl font-sans font-bold text-foreground mt-3 text-balance">
            12 Razones Para Amarte
          </h2>
          <p className="text-muted-foreground font-serif mt-4 max-w-md mx-auto">
            Toca cada corazon para descubrir una razon...
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {reasons.map((reason, index) => (
            <button
              key={index}
              onClick={() => toggleCard(index)}
              className={`relative aspect-square rounded-xl transition-all duration-700 cursor-pointer group ${
                isVisible
                  ? "opacity-100 scale-100"
                  : "opacity-0 scale-75"
              } ${
                revealedCards.has(index)
                  ? "bg-card border border-primary/30 shadow-lg shadow-primary/10"
                  : "bg-primary/10 border border-primary/20 hover:bg-primary/15 hover:border-primary/40 hover:shadow-md"
              }`}
              style={{ transitionDelay: `${index * 80}ms` }}
              aria-label={
                revealedCards.has(index)
                  ? reason
                  : `Razon ${index + 1} - Toca para revelar`
              }
            >
              {revealedCards.has(index) ? (
                <div className="absolute inset-0 flex items-center justify-center p-4 animate-fade-in-up">
                  <p className="text-foreground font-serif text-sm md:text-base text-center leading-relaxed">
                    {reason}
                  </p>
                </div>
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
                  <Heart
                    className="w-8 h-8 md:w-10 md:h-10 text-primary group-hover:animate-heartbeat transition-transform"
                    fill="hsl(346, 77%, 50%)"
                  />
                  <span className="text-2xl font-sans font-bold text-primary/60">
                    {index + 1}
                  </span>
                </div>
              )}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
