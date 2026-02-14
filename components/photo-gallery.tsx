"use client"

import { useEffect, useRef, useState, useCallback } from "react"
import Image from "next/image"
import { Heart, ChevronLeft, ChevronRight, X } from "lucide-react"

const photos = [
  {
    src: "/images/couple-1.jpeg",
    alt: "Nuestro paseo juntos",
    caption: "Cada paso a tu lado es una aventura",
  },
  {
    src: "/images/couple-2.jpeg",
    alt: "Bajo las estrellas",
    caption: "Contigo hasta las estrellas brillan mas",
  },
  {
    src: "/images/couple-3.jpeg",
    alt: "Nuestro beso",
    caption: "Un beso tuyo vale mas que mil palabras",
  },
  {
    src: "/images/couple-4.jpeg",
    alt: "Viendo el atardecer",
    caption: "Mejor nos tapamos la cara para que no se note lo mucho que te amo",
  },
  {
    src: "/images/couple-5.jpeg",
    alt: "Bailando juntos",
    caption: "Escape de la realidad, solo tu y yo en nuestro propio mundo",
  },
  {
    src: "/images/couple-6.jpeg",
    alt: "Nuestras manos",
    caption: "El concierto de nuestro cantante favorito, momento magico que nunca olvidare",
  },
  {
    src: "/images/couple-7.jpeg",
    alt: "Riendo juntos",
    caption: "Celebracion de nuestro primer mes juntos, un dia lleno de risas y amor que siempre recordare con cariño",
  },
  {
    src: "/images/couple-8.jpeg",
    alt: "Abrazados",
    caption: "En tus brazos encontre mi hogar",
  },
  {
    src: "/images/couple-9.jpeg",
    alt: "Mirando al futuro",
    caption: "Primer beso del año nuevo, un momento lleno de esperanza y amor para el futuro que construiremos juntos",
  },
  {
    src: "/images/couple-10.jpeg",
    alt: "Nuestro amor",
    caption: "Un beso junto al sonido de las olas, un momento magico que siempre atesorare",
  },
]

export function PhotoGallery() {
  const [isVisible, setIsVisible] = useState(false)
  const [selectedPhoto, setSelectedPhoto] = useState<number | null>(null)
  const [hoveredPhoto, setHoveredPhoto] = useState<number | null>(null)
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

  const navigatePhoto = useCallback(
    (direction: "prev" | "next") => {
      if (selectedPhoto === null) return
      if (direction === "prev") {
        setSelectedPhoto(selectedPhoto === 0 ? photos.length - 1 : selectedPhoto - 1)
      } else {
        setSelectedPhoto(selectedPhoto === photos.length - 1 ? 0 : selectedPhoto + 1)
      }
    },
    [selectedPhoto]
  )

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedPhoto === null) return
      if (e.key === "Escape") setSelectedPhoto(null)
      if (e.key === "ArrowLeft") navigatePhoto("prev")
      if (e.key === "ArrowRight") navigatePhoto("next")
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [selectedPhoto, navigatePhoto])

  return (
    <section id="galeria" ref={ref} className="relative py-24 md:py-32 px-4">
      <div className="max-w-6xl mx-auto">
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <span className="text-sm tracking-[0.3em] uppercase text-muted-foreground font-serif">
            Nuestros Recuerdos
          </span>
          <h2 className="text-3xl md:text-5xl font-sans font-bold text-foreground mt-3 text-balance">
            Momentos que Atesoro
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {photos.map((photo, index) => (
            <button
              key={index}
              onClick={() => setSelectedPhoto(index)}
              onMouseEnter={() => setHoveredPhoto(index)}
              onMouseLeave={() => setHoveredPhoto(null)}
              className={`group relative aspect-[4/5] rounded-xl overflow-hidden cursor-pointer transition-all duration-700 ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-12"
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
              aria-label={`Ver foto: ${photo.alt}`}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
                sizes="(max-width: 768px) 50vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <p className="text-card font-serif text-sm md:text-base leading-relaxed">
                  {photo.caption}
                </p>
              </div>
              {hoveredPhoto === index && (
                <div className="absolute top-3 right-3">
                  <Heart
                    className="w-6 h-6 text-primary animate-heartbeat"
                    fill="hsl(346, 77%, 50%)"
                  />
                </div>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {selectedPhoto !== null && (
        <div
          className="fixed inset-0 z-[100] bg-foreground/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedPhoto(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Visor de fotos"
        >
          <button
            onClick={(e) => {
              e.stopPropagation()
              setSelectedPhoto(null)
            }}
            className="absolute top-4 right-4 text-card hover:text-card/70 transition-colors z-10"
            aria-label="Cerrar visor"
          >
            <X className="w-8 h-8" />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation()
              navigatePhoto("prev")
            }}
            className="absolute left-4 text-card hover:text-card/70 transition-colors z-10"
            aria-label="Foto anterior"
          >
            <ChevronLeft className="w-10 h-10" />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation()
              navigatePhoto("next")
            }}
            className="absolute right-4 text-card hover:text-card/70 transition-colors z-10"
            aria-label="Siguiente foto"
          >
            <ChevronRight className="w-10 h-10" />
          </button>

          <div
            className="relative w-full max-w-3xl aspect-[3/4] md:aspect-[4/3] rounded-2xl overflow-hidden animate-fade-in-up"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={photos[selectedPhoto].src}
              alt={photos[selectedPhoto].alt}
              fill
              className="object-cover"
              sizes="90vw"
              priority
            />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-foreground/80 to-transparent p-6">
              <p className="text-card font-serif text-lg md:text-xl text-center leading-relaxed">
                {photos[selectedPhoto].caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
