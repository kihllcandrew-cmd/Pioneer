import { Globe, Video, Apple, Calendar, Trophy } from 'lucide-react';

const features = [
  {
    icon: Globe,
    title: 'GLOBAL RECIPES',
    subtitle: 'from 100+ Countries',
    color: 'text-chef-olive',
  },
  {
    icon: Video,
    title: 'STEP-BY-STEP',
    subtitle: 'Video & Voice Guidance',
    color: 'text-chef-olive',
  },
  {
    icon: Apple,
    title: 'NUTRITION GUIDE',
    subtitle: 'Eat for Longevity',
    color: 'text-chef-olive',
  },
  {
    icon: Calendar,
    title: 'MEAL PLANNER',
    subtitle: 'Personalized for You',
    color: 'text-chef-olive',
  },
  {
    icon: Trophy,
    title: 'SKILL TRACKS',
    subtitle: 'Beginner to Master',
    color: 'text-chef-olive',
  },
];

export default function Features() {
  return (
    <section className="w-full bg-chef-cream py-12 px-4 sm:px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 lg:gap-8">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="flex flex-col items-center text-center group"
            >
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-white shadow-lg flex items-center justify-center mb-4 group-hover:shadow-xl transition-shadow">
                <feature.icon 
                  className={`w-8 h-8 sm:w-10 sm:h-10 ${feature.color}`} 
                  strokeWidth={1.5}
                />
              </div>
              <h3 className="font-display text-sm sm:text-base font-bold text-chef-dark-green tracking-wide">
                {feature.title}
              </h3>
              <p className="text-xs sm:text-sm text-chef-dark-green/70 mt-1">
                {feature.subtitle}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
