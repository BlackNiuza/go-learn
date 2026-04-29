
import { useState, useEffect, useRef } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import SlideCover from './components/SlideCover'
import SlideIntro from './components/SlideIntro'
import SlideCharacters from './components/SlideCharacters'
import SlideGundams from './components/SlideGundams'
import SlideStory from './components/SlideStory'
import SlideThemes from './components/SlideThemes'
import SlideMusic from './components/SlideMusic'
import SlideEnding from './components/SlideEnding'

const TOTAL_SLIDES = 8

export default function App() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') nextSlide()
      if (e.key === 'ArrowLeft') prevSlide()
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [currentSlide])

  const nextSlide = () => {
    if (currentSlide < TOTAL_SLIDES - 1 && !isAnimating) {
      setIsAnimating(true)
      setTimeout(() => setIsAnimating(false), 500)
      setCurrentSlide((prev) => prev + 1)
    }
  }

  const prevSlide = () => {
    if (currentSlide > 0 && !isAnimating) {
      setIsAnimating(true)
      setTimeout(() => setIsAnimating(false), 500)
      setCurrentSlide((prev) => prev - 1)
    }
  }

  const slides = [
    <SlideCover key="cover" />,
    <SlideIntro key="intro" />,
    <SlideCharacters key="characters" />,
    <SlideGundams key="gundams" />,
    <SlideStory key="story" />,
    <SlideThemes key="themes" />,
    <SlideMusic key="music" />,
    <SlideEnding key="ending" />,
  ]

  return (
    <div className="relative w-full h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-purple-900 overflow-hidden">
      <ParticleBackground />
      
      <div className="relative z-10 w-full h-full flex items-center justify-center">
        <div 
          className="w-full h-full transition-all duration-500 ease-in-out"
          style={{ 
            opacity: isAnimating ? 0 : 1,
            transform: isAnimating ? 'translateX(-20px)' : 'translateX(0)'
          }}
        >
          {slides[currentSlide]}
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 flex items-center gap-6">
        <button
          onClick={prevSlide}
          disabled={currentSlide === 0}
          className="w-12 h-12 flex items-center justify-center bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-white hover:bg-white/20 transition-all duration-300 disabled:opacity-30 disabled:cursor-not-allowed"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        
        <div className="flex gap-2">
          {Array.from({ length: TOTAL_SLIDES }).map((_, idx) => (
            <div
              key={idx}
              onClick={() => {
                if (!isAnimating) {
                  setIsAnimating(true)
                  setTimeout(() => setIsAnimating(false), 500)
                  setCurrentSlide(idx)
                }
              }}
              className={`w-3 h-3 rounded-full transition-all duration-300 cursor-pointer ${
                idx === currentSlide ? 'bg-cyan-400 w-8 rounded' : 'bg-white/40 hover:bg-white/60'
              }`}
            />
          ))}
        </div>

        <button
          onClick={nextSlide}
          disabled={currentSlide === TOTAL_SLIDES - 1}
          className="w-12 h-12 flex items-center justify-center bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-white hover:bg-white/20 transition-all duration-300 disabled:opacity-30 disabled:cursor-not-allowed"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>

      <div className="absolute top-8 right-8 z-20 text-white/60 font-mono text-sm">
        0{currentSlide + 1} / 0{TOTAL_SLIDES}
      </div>
    </div>
  )
}

function ParticleBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    canvas.width = window.innerWidth
    canvas.height = window.innerHeight

    const particles: { x: number; y: number; size: number; speedX: number; speedY: number }[] = []
    const particleCount = 80

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 3 + 1,
        speedX: Math.random() * 0.5 - 0.25,
        speedY: Math.random() * 0.5 - 0.25,
      })
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]
        
        ctx.fillStyle = 'rgba(100, 255, 218, 0.4)'
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fill()
        
        p.x += p.speedX
        p.y += p.speedY
        
        if (p.x > canvas.width) p.x = 0
        if (p.x < 0) p.x = canvas.width
        if (p.y > canvas.height) p.y = 0
        if (p.y < 0) p.y = canvas.height
      }

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x
          const dy = particles[i].y - particles[j].y
          const distance = Math.sqrt(dx * dx + dy * dy)
          
          if (distance < 100) {
            ctx.strokeStyle = `rgba(100, 255, 218, ${0.2 * (1 - distance / 100)})`
            ctx.lineWidth = 0.5
            ctx.beginPath()
            ctx.moveTo(particles[i].x, particles[i].y)
            ctx.lineTo(particles[j].x, particles[j].y)
            ctx.stroke()
          }
        }
      }

      requestAnimationFrame(animate)
    }

    animate()

    const handleResize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return <canvas ref={canvasRef} className="absolute top-0 left-0 w-full h-full pointer-events-none" />
}
