
import { User } from 'lucide-react'

const characters = [
  {
    name: 'Setsuna F. Seiei',
    nameJp: 'Main Character',
    role: 'Protagonist',
    color: 'from-cyan-500 to-blue-600',
    desc: 'Born in the Republic of Kuraz in the Middle East, was a child soldier. Cold personality, detests war.',
  },
  {
    name: 'Lockon Stratos',
    nameJp: 'Sniper',
    role: 'Sniper',
    color: 'from-green-500 to-teal-600',
    desc: 'Cheerful personality, the older brother of the team. Specializes in long-range sniping.',
  },
  {
    name: 'Allelujah Haptism',
    nameJp: 'Dual Personality',
    role: 'Dual Personality',
    color: 'from-yellow-500 to-orange-600',
    desc: 'Has a dual personality - the gentle Allelujah and the brutal Hallelujah.',
  },
  {
    name: 'Tieria Erde',
    nameJp: 'Strategist',
    role: 'Strategist',
    color: 'from-purple-500 to-pink-600',
    desc: 'Calm and wise, the brains of Celestial Being. Has absolute loyalty to the mission.',
  },
]

export default function SlideCharacters() {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center px-8 py-12">
      <div className="text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
          Main Characters
        </h2>
        <div className="w-32 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 mx-auto" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl w-full">
        {characters.map((char, idx) => (
          <div
            key={idx}
            className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all duration-300 hover:scale-105 group"
          >
            <div className="flex items-start gap-4">
              <div className={`w-20 h-20 rounded-full bg-gradient-to-br ${char.color} flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                <User className="w-10 h-10 text-white" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="text-xl font-bold text-white">{char.name}</h3>
                  <span className="px-3 py-1 bg-white/10 rounded-full text-xs text-white/70">
                    {char.role}
                  </span>
                </div>
                <p className="text-cyan-300 text-sm mb-3">{char.nameJp}</p>
                <p className="text-white/70 text-sm leading-relaxed">
                  {char.desc}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

