
import { Info, Globe, Clock, Users } from 'lucide-react'

export default function SlideIntro() {
  const features = [
    {
      icon: Info,
      title: 'Series Info',
      content: '50 episodes + Movie',
      color: 'from-cyan-500 to-blue-500',
    },
    {
      icon: Globe,
      title: 'Setting',
      content: 'Anno Domini 2307',
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: Clock,
      title: 'Broadcast',
      content: '2007-2009',
      color: 'from-orange-500 to-red-500',
    },
    {
      icon: Users,
      title: 'Studio',
      content: 'Sunrise',
      color: 'from-green-500 to-teal-500',
    },
  ]

  return (
    <div className="w-full h-full flex flex-col items-center justify-center px-8 py-12">
      <div className="text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
          Introduction
        </h2>
        <div className="w-32 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 mx-auto" />
      </div>

      <div className="max-w-4xl w-full">
        <p className="text-lg md:text-xl text-white/80 leading-relaxed mb-12 text-center">
          The story takes place in the future, Anno Domini 2307. Fossil fuels have been exhausted, and humanity has mastered a new energy source - solar power. However, this has not brought peace, and the three great powers of the world continue to fight. At this time, a private armed organization with Gundams - Celestial Being - appears, and they begin armed interventions with the goal of "eradicating war..."
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {features.map((feature, idx) => (
            <div
              key={idx}
              className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 text-center hover:bg-white/10 transition-all duration-300 hover:scale-105"
            >
              <div className={`w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br ${feature.color} flex items-center justify-center`}>
                <feature.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-white font-bold text-lg mb-2">{feature.title}</h3>
              <p className="text-white/60 text-sm">{feature.content}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-gradient-to-r from-cyan-500/10 to-purple-500/10 border border-cyan-500/20 rounded-2xl p-8">
          <p className="text-cyan-300 text-lg italic text-center">
            "I am Setsuna F. Seiei, Gundam Meister!"
          </p>
        </div>
      </div>
    </div>
  )
}

