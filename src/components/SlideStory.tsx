
import { BookOpen } from 'lucide-react'

export default function SlideStory() {
  const seasons = [
    {
      number: 'Season 1',
      year: '2007',
      episodes: '1-25',
      desc: 'Celestial Being begins armed interventions. The four Gundam Meisters make their debut. From the Republic of Kuraz to the AEU, through the conflicts between the three great powers, the Innovators awaken...',
    },
    {
      number: 'Season 2',
      year: '2008-2009',
      episodes: '26-50',
      desc: 'Four years later, Celestial Being acts once again. Facing the brutal oppression of A-Laws, Setsuna and the others take up their Gundams once more. Finally, they advance towards the path of dialogue...',
    },
  ]

  return (
    <div className="w-full h-full flex flex-col items-center justify-center px-8 py-12">
      <div className="text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
          Story Overview
        </h2>
        <div className="w-32 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 mx-auto" />
      </div>

      <div className="max-w-4xl w-full space-y-8">
        {seasons.map((season, idx) => (
          <div key={idx} className="relative">
            {idx === 0 && (
              <div className="absolute left-16 top-24 bottom-0 w-0.5 bg-gradient-to-b from-cyan-400 to-purple-500 hidden md:block" />
            )}

            <div className="flex gap-8">
              <div className="hidden md:flex flex-col items-center">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-cyan-400 to-purple-500 flex items-center justify-center z-10">
                  <BookOpen className="w-6 h-6 text-white" />
                </div>
              </div>

              <div className="flex-1 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-all duration-300">
                <div className="flex flex-wrap items-center gap-4 mb-4">
                  <h3 className="text-2xl font-bold text-white">{season.number}</h3>
                  <span className="px-3 py-1 bg-cyan-500/20 text-cyan-300 rounded-full text-sm">
                    {season.year}
                  </span>
                  <span className="px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-sm">
                    {season.episodes}
                  </span>
                </div>
                <p className="text-white/70 leading-relaxed">
                  {season.desc}
                </p>
              </div>
            </div>
          </div>
        ))}

        <div className="bg-gradient-to-r from-cyan-500/10 to-purple-500/10 border border-white/10 rounded-2xl p-8 mt-8">
          <h4 className="text-xl font-bold text-white mb-4">Movie: Awakening of the Trailblazer</h4>
          <p className="text-white/70">
            Released in 2010. It tells the story of humanity's first contact with the alien life form ELS. Setsuna finally completes his dialogue with ELS, becoming a true Innovator and opening the way for communication between humans and extraterrestrials.
          </p>
        </div>
      </div>
    </div>
  )
}

