"use client"

import { useEffect, useRef, useState } from "react"
import { Heart } from "lucide-react"

export function LoveLetter() {
  const [isOpen, setIsOpen] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.2 }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section id="carta" ref={ref} className="relative py-24 md:py-32 px-4">
      <div className="max-w-3xl mx-auto">
        <div
          className={`text-center mb-12 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <Heart className="w-8 h-8 text-primary mx-auto mb-4 animate-heartbeat" fill="hsl(346, 77%, 50%)" />
          <h2 className="text-3xl md:text-5xl font-sans font-bold text-foreground text-balance">
            Mi Carta Para Ti
          </h2>
        </div>

        {/* Envelope */}
        <div
          className={`relative mx-auto max-w-2xl transition-all duration-700 delay-300 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {!isOpen ? (
            <button
              onClick={() => setIsOpen(true)}
              className="group w-full cursor-pointer"
              aria-label="Abrir carta de amor"
            >
              <div className="relative bg-primary/10 border-2 border-primary/30 rounded-2xl p-12 md:p-16 text-center transition-all duration-300 hover:bg-primary/15 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/10 hover:scale-[1.02] active:scale-[0.98]">
                <div className="absolute top-4 right-4 flex gap-1">
                  {[0, 1, 2].map((i) => (
                    <div key={i} className="animate-sparkle" style={{ animationDelay: `${i * 0.6}s` }}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="hsl(38, 70%, 55%)">
                        <polygon points="12,2 15,10 24,10 17,15 19,24 12,19 5,24 7,15 0,10 9,10" />
                      </svg>
                    </div>
                  ))}
                </div>
                
                <svg
                  width="64"
                  height="64"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="hsl(346, 77%, 50%)"
                  strokeWidth="1.5"
                  className="mx-auto mb-6 group-hover:animate-wiggle"
                >
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="M22 4L12 13 2 4" />
                </svg>
                
                <p className="text-xl md:text-2xl font-sans font-bold text-foreground mb-2">
                  Tienes una carta especial
                </p>
                <p className="text-muted-foreground font-serif">
                  Toca para abrir con todo mi amor...
                </p>
              </div>
            </button>
          ) : (
            <div className="animate-fade-in-up">
              <div className="bg-card border border-border rounded-2xl p-8 md:p-12 shadow-2xl shadow-primary/5 relative overflow-hidden">
                {/* Decorative corner elements */}
                <div className="absolute top-4 left-4 text-primary/20">
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                  </svg>
                </div>
                <div className="absolute bottom-4 right-4 text-primary/20">
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                  </svg>
                </div>

                <div className="relative z-10 space-y-6 text-foreground font-serif leading-relaxed text-base md:text-lg">
                  <p className="text-muted-foreground italic text-sm">San Valentin, 2026</p>
                  
                  <p className="text-xl md:text-2xl font-sans font-bold text-primary">
                    Mi amor hermoso,
                  </p>

                  <p>
                    Hoy, en este dia tan especial, quiero que sepas lo inmensamente agradecido que
                    estoy con la vida por haberte puesto en mi camino. Desde aquel{" "}
                    <strong className="text-primary">27 de marzo de 2025</strong>, mi mundo cambio
                    por completo. Encontre en ti no solo a mi pareja, sino a mi mejor amiga, mi
                    confidente, mi refugio y mi razon para sonreir cada manana.
                  </p>

                  <p>
                    Cada momento contigo es un tesoro que guardo en lo mas profundo de mi corazon.
                    Tu risa es mi melodia favorita, tus ojos son el cielo donde quiero perderme
                    todos los dias, y tu abrazo es el lugar mas seguro del universo. No existen
                    palabras suficientes para describir lo que siento por ti.
                  </p>

                  <p>
                    Gracias por ser exactamente como eres. Por tu paciencia infinita, por tu amor
                    incondicional, por hacer de los dias grises los mas coloridos. Gracias por
                    elegirme cada dia, por caminar a mi lado, por sonar juntos un futuro lleno de
                    aventuras y de amor.
                  </p>

                  <p>
                    Quiero que sepas que cada dia te amo mas que el anterior, y que no importa lo
                    que traiga el mañana, siempre voy a estar ahi para ti. Eres mi persona favorita
                    en todo el universo, y prometo cuidar de tu corazon como el tesoro mas valioso
                    que existe.
                  </p>

                  <p className="text-lg md:text-xl font-sans italic text-primary">
                    Te amo hoy, mañana y siempre. Feliz San Valentin, mi vida.
                  </p>

                  <div className="flex items-center gap-3 pt-4">
                    <Heart className="w-5 h-5 text-primary animate-heartbeat" fill="hsl(346, 77%, 50%)" />
                    <span className="font-sans font-bold text-foreground">Con todo mi amor, para siempre tuyo</span>
                    <Heart className="w-5 h-5 text-primary animate-heartbeat" fill="hsl(346, 77%, 50%)" />
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
