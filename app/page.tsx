import { FloatingHearts } from "@/components/floating-hearts"
import { HeroSection } from "@/components/hero-section"
import { LoveLetter } from "@/components/love-letter"
import { LoveTimeline } from "@/components/love-timeline"
import { PhotoGallery } from "@/components/photo-gallery"
import { ReasonsLove } from "@/components/reasons-love"
import { PromisesSection } from "@/components/promises-section"
import { LoveFooter } from "@/components/love-footer"
import { NavDots } from "@/components/nav-dots"
import { BackgroundMusic } from "@/components/background-music"
import { TimeTogether } from "@/components/time-together"

export default function ValentinePage() {
  return (
    <main>
      <FloatingHearts />
      <NavDots />
      <BackgroundMusic />

      <div id="top">
        <HeroSection />
      </div>

      <LoveLetter />
      <LoveTimeline />
      <TimeTogether />
      <PhotoGallery />
      <ReasonsLove />
      <PromisesSection />
      <LoveFooter />
    </main>
  )
}
