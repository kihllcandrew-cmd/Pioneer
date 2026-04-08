import { Wheat, HeartPulse, Leaf, Scale } from 'lucide-react';

const benefits = [
  {
    icon: Wheat,
    title: 'WHOLE FOODS',
    subtitle: 'FOCUS',
  },
  {
    icon: HeartPulse,
    title: 'GUT HEALTH',
    subtitle: 'SUPPORT',
  },
  {
    icon: Leaf,
    title: 'ANTI-INFLAMMATORY',
    subtitle: 'INGREDIENTS',
  },
  {
    icon: Scale,
    title: 'BALANCED',
    subtitle: 'LIFESTYLE',
  },
];

export default function Nutrition() {
  return (
    <section className="w-full bg-chef-dark-green py-16 px-4 sm:px-6 lg:px-12 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-chef-dark-green via-chef-dark-green to-[#0f1a0f]" />
      
      {/* Food image on right side */}
      <div className="absolute right-0 top-0 w-1/3 h-full opacity-30">
        <img 
          src="/spaghetti-carbonara.jpg" 
          alt="Food decoration" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-chef-dark-green to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl text-white font-bold tracking-wide mb-4">
            NOURISH YOUR BODY. ELEVATE YOUR LIFE.
          </h2>
          <p className="text-white/70 text-sm sm:text-base max-w-2xl mx-auto">
            Science-backed nutrition and timeless culinary traditions for a healthier you.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
          {benefits.map((benefit, index) => (
            <div 
              key={index} 
              className="flex flex-col items-center text-center"
            >
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full border-2 border-white/30 flex items-center justify-center mb-4 hover:border-chef-gold/60 transition-colors">
                <benefit.icon 
                  className="w-7 h-7 sm:w-8 sm:h-8 text-white" 
                  strokeWidth={1.5}
                />
              </div>
              <h3 className="font-display text-xs sm:text-sm font-bold text-white tracking-wider">
                {benefit.title}
              </h3>
              <p className="text-xs text-white/60 tracking-wider">
                {benefit.subtitle}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
