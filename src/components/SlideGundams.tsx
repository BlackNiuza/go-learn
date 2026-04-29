
import { Cpu } from 'lucide-react'

const gundams = [
  {
    name: 'GN-001 Gundam Exia',
    nameJp: 'Close Combat',
    pilot: 'Setsuna F. Seiei',
    color: 'from-cyan-400 to-blue-600',
    feature: 'Close Combat',
  },
  {
    name: 'GN-002 Gundam Dynames',
    nameJp: 'Long Range',
    pilot: 'Lockon Stratos',
    color: 'from-green-400 to-teal-600',
    feature: 'Long Range Sniper',
  },
  {
    name: 'GN-003 Gundam Kyrios',
    nameJp: 'Variable',
    pilot: 'Allelujah Haptism',
    color: 'from-orange-400 to-red-600',
    feature: 'Variable Form',
  },
  {
    name: 'GN-004 Gundam Virtue',
    nameJp: 'Heavy Artillery',
    pilot: 'Tieria Erde',
    color: 'from-purple-400 to-pink-600',
    feature: 'Heavy Artillery',
  },
]

export default function SlideGundams() {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center px-8 py-12">
      <div className="text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
          Gundam Units
        </h2>
        <div className="w-32 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 mx-auto" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl w-full">
        {gundams.map((gundam, idx) => (
          <div
            key={idx}
            className="relative bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-8 overflow-hidden group hover:bg-white/10 transition-all duration-300"
          >
            <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${gundam.color}`} />
            
            <div className="flex items-center gap-4 mb-4">
              <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${gundam.color} flex items-center justify-center group-hover:rotate-12 transition-transform duration-300`}>
                <Cpu className="w-8 h-8 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">{gundam.name}</h3>
                <p className="text-cyan-300 text-sm">{gundam.nameJp}</p>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-white/60 text-sm">Pilot</span>
                <span className="text-white font-medium">{gundam.pilot}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-white/60 text-sm">Feature</span>
                <span className={`px-3 py-1 rounded-full text-xs font-bold text-white bg-gradient-to-r ${gundam.color}`}>
                  {gundam.feature}
                </span>
              </div>
            </div>

            <div className="absolute -right-4 -bottom-4 w-24 h-24 border-2 border-white/5 rotate-45 group-hover:rotate-60 transition-transform duration-500" />
          </div>
        ))}
      </div>
    </div>
  )
}

