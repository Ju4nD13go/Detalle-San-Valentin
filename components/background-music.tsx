"use client"

import { useState, useRef, useEffect } from "react"
import { Music, Play, Pause, Volume2, VolumeX } from "lucide-react"

export function BackgroundMusic() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [hasInteracted, setHasInteracted] = useState(false)
  const audioRef = useRef<HTMLAudioElement>(null)

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = 0.3
    }
  }, [])

  const togglePlay = () => {
    if (!audioRef.current) return
    setHasInteracted(true)
    
    if (isPlaying) {
      audioRef.current.pause()
    } else {
      audioRef.current.play().catch(err => {
        console.log("Error al reproducir:", err)
      })
    }
    setIsPlaying(!isPlaying)
  }

  const toggleMute = () => {
    if (!audioRef.current) return
    audioRef.current.muted = !isMuted
    setIsMuted(!isMuted)
  }

  return (
    <>
      <audio
        ref={audioRef}
        loop
        src="/music/our-song.mp3"
        onEnded={() => setIsPlaying(false)}
      />

      <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-card/95 backdrop-blur-md border border-primary/20 rounded-full px-4 py-3 shadow-lg hover:shadow-xl transition-all duration-300">
        <Music className="w-4 h-4 text-primary animate-pulse" />
        
        <button
          onClick={togglePlay}
          className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 hover:bg-primary/20 transition-colors"
          aria-label={isPlaying ? "Pausar música" : "Reproducir música"}
        >
          {isPlaying ? (
            <Pause className="w-4 h-4 text-primary" fill="currentColor" />
          ) : (
            <Play className="w-4 h-4 text-primary ml-0.5" fill="currentColor" />
          )}
        </button>

        <button
          onClick={toggleMute}
          className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 hover:bg-primary/20 transition-colors"
          aria-label={isMuted ? "Activar sonido" : "Silenciar"}
        >
          {isMuted ? (
            <VolumeX className="w-4 h-4 text-primary" />
          ) : (
            <Volume2 className="w-4 h-4 text-primary" />
          )}
        </button>

        {!hasInteracted && (
          <span className="text-xs text-muted-foreground font-serif ml-1">
            Nuestra canción
          </span>
        )}
      </div>
    </>
  )
}
