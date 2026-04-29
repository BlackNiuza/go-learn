
import { Heart, MessageCircle, Zap } from 'lucide-react'

const themes = [
  {
    icon: Zap,
    title: 'Eradication of War',
    desc: 'Celestial Being\'s original goal is to eliminate war through armed intervention. But along the way, they gradually discover that force alone cannot truly solve problems.',
    color: 'from-cyan-500 to-blue-600',
  },
  {
    icon: MessageCircle,
    title: 'Mutual Understanding',
    desc: 'The core theme of the series. From armed interventions in Season 1 to dialogue in Season 2, it ultimately expresses the importance of mutual understanding between people.',
    color: 'from-green-500 to-teal-600',
  },
  {
    icon: Heart,
    title: 'Love and Peace',
    desc: 'Transcending war and hatred, pursuing true peace. Setsuna ultimately chooses to resolve disputes through dialogue rather than battle, achieving a philosophical elevation.',
    color: 'from-purple-500 to-pink-600',
  },
]

export default function SlideThemes() {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center px-8 py-12">
      <div className="text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
          Themes & Philosophy
        </h2>
        <div className="w-32 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 mx-auto" />
      </div>

      <div className="max-w-4xl w-full space-y-8">
        {themes.map((theme, idx) => (
          <div
            key={idx}
            className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-all duration-300 group"
          >
            <div className="flex items-start gap-6">
              <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${theme.color} flex items-center justify-center shrink-0 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}>
                <theme.icon className="w-8 h-8 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white mb-3">{theme.title}</h3>
                <p className="text-white/70 leading-relaxed">
                  {theme.desc}
                </p>
              </div>
            </div>
          </div>
        ))}

        <div className="bg-gradient-to-r from-cyan-500/20 to-purple-500/20 border border-cyan-500/30 rounded-2xl p-10 text-center">
          <p className="text-2xl md:text-3xl text-cyan-300 italic font-light">
            "Dialogue, that is the answer"
          </p>
          <p className="text-white/60 mt-4">- Setsuna F. Seiei</p>
        </div>
      </div>
    </div>
  )
}

