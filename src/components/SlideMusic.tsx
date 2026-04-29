
import { Music, Mic2 } from 'lucide-react'

const songs = [
  { name: 'DAYBREAK\'S BELL', artist: 'L\'Arc en Ciel', type: 'OP1' },
  { name: 'Wana', artist: 'The Back Horn', type: 'ED1' },
  { name: 'Ash Like Snow', artist: 'The Brilliant Green', type: 'OP2' },
  { name: 'Friends', artist: 'Stephanie', type: 'ED2' },
]

export default function SlideMusic() {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center px-8 py-12">
      <div className="text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
          Music & Cast
        </h2>
        <div className="w-32 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 mx-auto" />
      </div>

      <div className="max-w-5xl w-full grid md:grid-cols-2 gap-8">
        <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-8">
          <div className="flex items-center gap-3 mb-6">
            <Music className="w-6 h-6 text-cyan-400" />
            <h3 className="text-2xl font-bold text-white">Theme Songs</h3>
          </div>
          
          <div className="space-y-4">
            {songs.map((song, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between bg-white/5 rounded-xl p-4 hover:bg-white/10 transition-colors"
              >
                <div>
                  <p className="text-white font-medium">{song.name}</p>
                  <p className="text-white/60 text-sm">{song.artist}</p>
                </div>
                <span className="px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-xs">
                  {song.type}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-8">
          <div className="flex items-center gap-3 mb-6">
            <Mic2 className="w-6 h-6 text-purple-400" />
            <h3 className="text-2xl font-bold text-white">Voice Actors</h3>
          </div>
          
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-white/70">Setsuna F. Seiei</span>
              <span className="text-white font-medium">Miyano Mamoru</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-white/70">Lockon Stratos</span>
              <span className="text-white font-medium">Miki Shinichiro</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-white/70">Allelujah Haptism</span>
              <span className="text-white font-medium">Yoshino Hiroyuki</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-white/70">Tieria Erde</span>
              <span className="text-white font-medium">Kamiya Hiroshi</span>
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-white/10">
            <p className="text-white/60 text-sm">Music by: Kenji Kawai</p>
          </div>
        </div>
      </div>
    </div>
  )
}

