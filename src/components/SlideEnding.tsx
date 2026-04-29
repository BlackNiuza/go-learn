
import { Star } from 'lucide-react'

export default function SlideEnding() {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center px-8 text-center">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute text-cyan-400/20"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
            }}
          >
            <Star className="w-4 h-4 animate-pulse" />
          </div>
        ))}
      </div>

      <div className="relative z-10">
        <h2 className="text-5xl md:text-7xl font-black text-white mb-6">
          Thank You!
        </h2>
        
        <div className="w-48 h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent mx-auto mb-8" />

        <p className="text-xl md:text-2xl text-cyan-200 mb-8 tracking-wide">
          Mobile Suit Gundam 00
        </p>

        <div className="space-y-4 mb-12">
          <p className="text-white/70">
            "Our goal is - Eradication of War!"
          </p>
          <p className="text-cyan-400 text-lg italic">
            "Dialogue, that is the answer"
          </p>
        </div>

        <div className="bg-gradient-to-r from-cyan-500/10 to-purple-500/10 border border-white/10 rounded-2xl p-8 max-w-xl mx-auto">
          <p className="text-white/80 leading-relaxed">
            Gundam 00 is not just a mecha anime, but a profound work about war, peace, and mutual understanding between people. It makes us think - what is true peace?
          </p>
        </div>
      </div>

      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex gap-2">
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className="w-2 h-2 rounded-full bg-cyan-400 animate-bounce"
            style={{ animationDelay: `${i * 0.2}s` }}
          />
        ))}
      </div>
    </div>
  )
}

