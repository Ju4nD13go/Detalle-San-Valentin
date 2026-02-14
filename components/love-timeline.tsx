"use client"

import { useEffect, useRef, useState } from "react"
import { Heart, Star, Sparkles, Music, Sun, Moon } from "lucide-react"

const timelineEvents = [
  {
    date: "11 de Enero, 2022",
    title: "El dia que todo comenzo por chat",
    description:
      "El dia que de casualidad, yo te escribi un mensaje por Facebook, nada cambio, pero si dio paso a esta historia.",
    icon: Heart,
    color: "text-primary",
    fillColor: "hsl(346, 77%, 50%)",
  },
  {
    date: "3 de Junio, 2022",
    title: "Nuestra primera cita",
    description:
      "El dia por fin nos vimos en persona, despues de haber durante 5 meses seguidos por chat, jajaja ese dia ha sido uno de los mejores de mi vida. Siento que ese dia marco un antes y un despues en mi vida, porque a partir de ese momento supe que queria estar contigo para siempre.",
    icon: Sparkles,
    color: "text-accent",
    fillColor: "hsl(38, 70%, 55%)",
  },
  {
    date: "22 de Julio, 2023",
    title: "El primer beso",
    description:
      "El dia en que por primera vez te besé, sentí que el mundo se detuvo. Tu beso fue el inicio de una nueva etapa de mi vida, donde cada segundo contigo es un regalo.",
    icon: Sun,
    color: "text-primary",
    fillColor: "hsl(346, 77%, 50%)",
  },
  {
    date: "4 de Diciembre, 2023",
    title: "Cuando fuimos al alumbrado por primera vez",
    description:
      "El dia en que por primera vez nos vimos en el alumbrado, senti que todo era perfecto.",
    icon: Star,
    color: "text-accent",
    fillColor: "hsl(38, 70%, 55%)",
  },
  {
    date: "27 de Marzo, 2025",
    title: "El dia en el decidimos ser novios",
    description:
      "El dia en el que decidimos ser novios, senti que mi vida se llenaba de alegria y amor. Desde ese momento supe que queria estar contigo para siempre, y que juntos podriamos superar cualquier obstaculo.",
    icon: Moon,
    color: "text-primary",
    fillColor: "hsl(346, 77%, 50%)",
  },
  {
    date: "14 de Febrero, 2026",
    title: "Nuestro primer San Valentin",
    description:
      "Hoy celebramos el amor mas puro y verdadero. Esta pagina es mi regalo para ti, una pequeña muestra de lo inmenso que es lo que siento.",
    icon: Music,
    color: "text-accent",
    fillColor: "hsl(38, 70%, 55%)",
  },
]

function TimelineItem({
  event,
  index,
}: {
  event: (typeof timelineEvents)[0]
  index: number
}) {
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.3 }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [])

  const isLeft = index % 2 === 0
  const Icon = event.icon

  return (
    <div ref={ref} className="relative flex items-center md:justify-center">
      {/* Mobile layout */}
      <div className="md:hidden flex gap-4 w-full">
        <div className="flex flex-col items-center">
          <div
            className={`w-12 h-12 rounded-full bg-card border-2 border-primary/30 flex items-center justify-center flex-shrink-0 transition-all duration-700 ${
              isVisible ? "scale-100 opacity-100" : "scale-0 opacity-0"
            }`}
          >
            <Icon className={`w-5 h-5 ${event.color}`} fill={event.fillColor} />
          </div>
          {index < timelineEvents.length - 1 && (
            <div className="w-0.5 h-full bg-border mt-2" />
          )}
        </div>
        <div
          className={`flex-1 pb-12 transition-all duration-700 delay-200 ${
            isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
          }`}
        >
          <span className="text-xs text-muted-foreground font-serif tracking-wider uppercase">
            {event.date}
          </span>
          <h3 className="text-lg font-sans font-bold text-foreground mt-1 mb-2">
            {event.title}
          </h3>
          <p className="text-muted-foreground font-serif leading-relaxed text-sm">
            {event.description}
          </p>
        </div>
      </div>

      {/* Desktop layout */}
      <div className="hidden md:grid md:grid-cols-[1fr_auto_1fr] md:gap-8 w-full">
        <div
          className={`${isLeft ? "text-right" : ""} transition-all duration-700 delay-200 ${
            isVisible
              ? "opacity-100 translate-x-0"
              : `opacity-0 ${isLeft ? "-translate-x-8" : "translate-x-8"}`
          }`}
        >
          {isLeft && (
            <div className="bg-card border border-border rounded-xl p-6 shadow-lg hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 hover:-translate-y-1">
              <span className="text-xs text-muted-foreground font-serif tracking-wider uppercase">
                {event.date}
              </span>
              <h3 className="text-xl font-sans font-bold text-foreground mt-1 mb-2">
                {event.title}
              </h3>
              <p className="text-muted-foreground font-serif leading-relaxed">
                {event.description}
              </p>
            </div>
          )}
        </div>

        <div className="flex flex-col items-center">
          <div
            className={`w-14 h-14 rounded-full bg-card border-2 border-primary/30 flex items-center justify-center transition-all duration-700 hover:scale-110 hover:border-primary/60 ${
              isVisible ? "scale-100 opacity-100" : "scale-0 opacity-0"
            }`}
          >
            <Icon className={`w-6 h-6 ${event.color}`} fill={event.fillColor} />
          </div>
          {index < timelineEvents.length - 1 && (
            <div
              className={`w-0.5 flex-1 mt-4 transition-all duration-1000 delay-500 ${
                isVisible ? "bg-primary/30" : "bg-transparent"
              }`}
              style={{ minHeight: "60px" }}
            />
          )}
        </div>

        <div
          className={`transition-all duration-700 delay-200 ${
            isVisible
              ? "opacity-100 translate-x-0"
              : `opacity-0 ${!isLeft ? "-translate-x-8" : "translate-x-8"}`
          }`}
        >
          {!isLeft && (
            <div className="bg-card border border-border rounded-xl p-6 shadow-lg hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 hover:-translate-y-1">
              <span className="text-xs text-muted-foreground font-serif tracking-wider uppercase">
                {event.date}
              </span>
              <h3 className="text-xl font-sans font-bold text-foreground mt-1 mb-2">
                {event.title}
              </h3>
              <p className="text-muted-foreground font-serif leading-relaxed">
                {event.description}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export function LoveTimeline() {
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
    <section id="historia" ref={ref} className="relative py-24 md:py-32 px-4 bg-secondary/30">
      <div className="max-w-4xl mx-auto">
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <span className="text-sm tracking-[0.3em] uppercase text-muted-foreground font-serif">
            Nuestra Historia
          </span>
          <h2 className="text-3xl md:text-5xl font-sans font-bold text-foreground mt-3 text-balance">
            El Viaje de Nuestro Amor
          </h2>
        </div>

        <div className="space-y-4 md:space-y-0">
          {timelineEvents.map((event, index) => (
            <TimelineItem key={index} event={event} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
