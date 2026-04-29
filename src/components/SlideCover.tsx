
import { useEffect, useState } from 'react'

export default function SlideCover() {
  const [showTitle, setShowTitle] = useState(false)
  const [showSubtitle, setShowSubtitle] = useState(false)

  useEffect(() => {
    setTimeout(() => setShowTitle(true), 300)
    setTimeout(() => setShowSubtitle(true), 800)
  }, [])

  return (
    <div className="w-full h-full flex flex-col items-center justify-center text-center px-8">
      <div 
        className={`transition-all duration-1000 ease-out transform ${
          showTitle ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <h1 className="text-5xl md:text-7xl font-black text-white mb-4 tracking-tighter">
          Mobile Suit
        </h1>
        <h1 className="text-6xl md:text-8xl font-black mb-2">
          <span className="text-cyan-400 drop-shadow-[0_0_20px_rgba(34,211,238,0.5)]">GUNDAM</span>
          <span className="text-white ml-2">00</span>
        </h1>
      </div>

      <div 
        className={`transition-all duration-1000 ease-out transform delay-300 ${
          showSubtitle ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <p className="text-lg md:text-xl text-cyan-200 mb-8 tracking-widest">
          2007 - 2009 | Sunrise
        </p>
        <div className="flex items-center justify-center gap-4">
          <div className="w-24 h-0.5 bg-gradient-to-r from-transparent to-cyan-400" />
          <p className="text-base md:text-lg text-white/70">Interactive Presentation</p>
          <div className="w-24 h-0.5 bg-gradient-to-l from-transparent to-cyan-400" />
        </div>
      </div>

      <div className="absolute bottom-32 animate-bounce">
        <p className="text-cyan-400/60 text-xs md:text-sm tracking-widest">CLICK TO START</p>
      </div>

      <div className="absolute top-20 left-20 w-32 h-32 border border-cyan-500/20 rotate-45" />
      <div className="absolute bottom-40 right-20 w-48 h-48 border border-purple-500/20 rounded-full" />
    </div>
  )
}
