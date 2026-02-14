"use client"

import { useEffect, useState } from "react"
import { Calendar, Heart } from "lucide-react"

const startDate = new Date("2025-03-27")

interface TimeUnits {
  years: number
  months: number
  days: number
  hours: number
  minutes: number
  seconds: number
}

function calculateTimeTogether(): TimeUnits {
  const now = new Date()
  const diffMs = now.getTime() - startDate.getTime()

  const seconds = Math.floor(diffMs / 1000)
  const minutes = Math.floor(seconds / 60)
  const hours = Math.floor(minutes / 60)
  const days = Math.floor(hours / 24)
  const months = Math.floor(days / 30.44)
  const years = Math.floor(months / 12)

  return {
    years,
    months: months % 12,
    days: days % 30,
    hours: hours % 24,
    minutes: minutes % 60,
    seconds: seconds % 60,
  }
}

export function TimeTogether() {
  const [time, setTime] = useState<TimeUnits>(calculateTimeTogether())
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
    const interval = setInterval(() => {
      setTime(calculateTimeTogether())
    }, 1000)

    return () => clearInterval(interval)
  }, [])

  const totalDays = Math.floor(
    (new Date().getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24)
  )

  return (
    <section className="relative py-16 md:py-24 px-4 bg-gradient-to-b from-secondary/30 to-background">
      <div className="max-w-4xl mx-auto">
        <div
          className={`text-center mb-12 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="flex items-center justify-center gap-2 mb-3">
            <Calendar className="w-5 h-5 text-primary" />
            <span className="text-sm tracking-[0.3em] uppercase text-muted-foreground font-serif">
              Nuestro Tiempo Juntos
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl font-sans font-bold text-foreground text-balance">
            {totalDays} Días de Amor
          </h2>
        </div>

        <div
          className={`grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 transition-all duration-700 delay-200 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {time.years > 0 && (
            <div className="bg-card border border-primary/20 rounded-2xl p-6 text-center hover:border-primary/40 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/10">
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2 font-sans">
                {time.years}
              </div>
              <div className="text-sm text-muted-foreground font-serif">
                {time.years === 1 ? "Año" : "Años"}
              </div>
            </div>
          )}

          <div className="bg-card border border-primary/20 rounded-2xl p-6 text-center hover:border-primary/40 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/10">
            <div className="text-4xl md:text-5xl font-bold text-primary mb-2 font-sans">
              {time.months}
            </div>
            <div className="text-sm text-muted-foreground font-serif">
              {time.months === 1 ? "Mes" : "Meses"}
            </div>
          </div>

          <div className="bg-card border border-primary/20 rounded-2xl p-6 text-center hover:border-primary/40 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/10">
            <div className="text-4xl md:text-5xl font-bold text-primary mb-2 font-sans">
              {time.days}
            </div>
            <div className="text-sm text-muted-foreground font-serif">
              {time.days === 1 ? "Día" : "Días"}
            </div>
          </div>

          <div className="bg-card border border-primary/20 rounded-2xl p-6 text-center hover:border-primary/40 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/10">
            <div className="text-4xl md:text-5xl font-bold text-accent mb-2 font-sans">
              {time.hours}
            </div>
            <div className="text-sm text-muted-foreground font-serif">
              {time.hours === 1 ? "Hora" : "Horas"}
            </div>
          </div>

          <div className="bg-card border border-primary/20 rounded-2xl p-6 text-center hover:border-primary/40 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/10">
            <div className="text-4xl md:text-5xl font-bold text-accent mb-2 font-sans">
              {time.minutes}
            </div>
            <div className="text-sm text-muted-foreground font-serif">
              {time.minutes === 1 ? "Minuto" : "Minutos"}
            </div>
          </div>

          <div className="bg-card border border-primary/20 rounded-2xl p-6 text-center hover:border-primary/40 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/10">
            <div className="text-4xl md:text-5xl font-bold text-accent mb-2 font-sans animate-pulse">
              {time.seconds}
            </div>
            <div className="text-sm text-muted-foreground font-serif">
              {time.seconds === 1 ? "Segundo" : "Segundos"}
            </div>
          </div>
        </div>

        <div
          className={`mt-12 text-center transition-all duration-700 delay-400 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="inline-flex items-center gap-2 bg-card border border-primary/20 rounded-full px-6 py-3">
            <Heart className="w-5 h-5 text-primary animate-heartbeat" fill="hsl(346, 77%, 50%)" />
            <p className="text-muted-foreground font-serif text-sm md:text-base">
              Y cada segundo contigo vale más que mil años sin ti
            </p>
            <Heart className="w-5 h-5 text-primary animate-heartbeat" fill="hsl(346, 77%, 50%)" />
          </div>
        </div>
      </div>
    </section>
  )
}
