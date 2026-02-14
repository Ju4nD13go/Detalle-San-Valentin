"use client"

import { useEffect, useState } from "react"
import { Heart } from "lucide-react"

const sections = [
  { id: "top", label: "Inicio" },
  { id: "carta", label: "Carta" },
  { id: "historia", label: "Historia" },
  { id: "galeria", label: "Galeria" },
  { id: "razones", label: "Razones" },
  { id: "promesas", label: "Promesas" },
]

export function NavDots() {
  const [activeSection, setActiveSection] = useState("top")

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id || "top")
          }
        })
      },
      { threshold: 0.3 }
    )

    sections.forEach((section) => {
      const el = document.getElementById(section.id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <nav
      className="fixed right-4 top-1/2 -translate-y-1/2 z-50 hidden md:flex flex-col gap-3"
      aria-label="Navegacion por secciones"
    >
      {sections.map((section) => (
        <a
          key={section.id}
          href={`#${section.id}`}
          className={`group relative flex items-center justify-end transition-all duration-300`}
          aria-label={`Ir a ${section.label}`}
        >
          <span
            className={`absolute right-8 text-xs font-serif tracking-wide whitespace-nowrap bg-card px-2 py-1 rounded-md border border-border shadow-sm opacity-0 group-hover:opacity-100 transition-opacity duration-200 ${
              activeSection === section.id ? "text-primary" : "text-muted-foreground"
            }`}
          >
            {section.label}
          </span>
          {activeSection === section.id ? (
            <Heart
              className="w-4 h-4 text-primary animate-pulse-glow"
              fill="hsl(346, 77%, 50%)"
            />
          ) : (
            <div className="w-2.5 h-2.5 rounded-full bg-muted-foreground/30 group-hover:bg-primary/50 transition-colors" />
          )}
        </a>
      ))}
    </nav>
  )
}
