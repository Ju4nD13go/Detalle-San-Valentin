"use client"

import { useEffect, useRef, useState } from "react"
import { Heart, Infinity, Shield, Compass, Star, Smile } from "lucide-react"

const promises = [
  {
    icon: Heart,
    title: "Amarte sin condiciones",
    text: "Prometo amarte en los dias de sol y en los de tormenta, sin importar que.",
  },
  {
    icon: Shield,
    title: "Proteger tu corazon",
    text: "Tu corazon es mi tesoro mas valioso, y lo cuidare con mi vida entera.",
  },
  {
    icon: Smile,
    title: "Hacerte sonreir",
    text: "Me dedicare cada dia a ser la razon de tu sonrisa mas bonita.",
  },
  {
    icon: Compass,
    title: "Caminar a tu lado",
    text: "A donde sea que la vida nos lleve, siempre caminaremos juntos.",
  },
  {
    icon: Star,
    title: "Sonar contigo",
    text: "Juntos construiremos los suenos mas hermosos y los haremos realidad.",
  },
  {
    icon: Infinity,
    title: "Para siempre",
    text: "Mi amor por ti no tiene fecha de vencimiento. Es infinito, como tu.",
  },
]

export function PromisesSection() {
  const [isVisible, setIsVisible] = useState(false)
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

  return (
    <section id="promesas" ref={ref} className="relative py-24 md:py-32 px-4">
      <div className="max-w-5xl mx-auto">
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <span className="text-sm tracking-[0.3em] uppercase text-muted-foreground font-serif">
            De Mi Corazon Al Tuyo
          </span>
          <h2 className="text-3xl md:text-5xl font-sans font-bold text-foreground mt-3 text-balance">
            Mis Promesas de Amor
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {promises.map((promise, index) => {
            const Icon = promise.icon
            return (
              <div
                key={index}
                className={`group bg-card border border-border rounded-xl p-6 transition-all duration-700 hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-2 hover:border-primary/30 ${
                  isVisible
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-12"
                }`}
                style={{ transitionDelay: `${index * 120}ms` }}
              >
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-sans font-bold text-foreground mb-2">
                  {promise.title}
                </h3>
                <p className="text-muted-foreground font-serif leading-relaxed">
                  {promise.text}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
