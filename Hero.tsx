// Phone mockup section - no additional icons needed

export default function Hero() {
  return (
    <section className="relative w-full bg-chef-dark-green overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img 
          src="/hero-food-bg.jpg" 
          alt="Fresh food background" 
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-chef-dark-green/80 via-chef-dark-green/60 to-chef-dark-green" />
      </div>

      {/* Content */}
      <div className="relative z-10 px-4 sm:px-6 lg:px-12 pt-8 pb-16">
        <div className="max-w-7xl mx-auto">
          {/* Hero Text */}
          <div className="text-center mb-12">
            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-white font-bold leading-tight mb-4">
              MASTER RECIPES.
              <br />
              EMBRACE CULTURES.
              <br />
              LIVE HEALTHY.
            </h1>
            <p className="text-white/80 text-base sm:text-lg font-body">
              Your global culinary journey starts here.
            </p>
          </div>

          {/* Phone Mockups */}
          <div className="flex flex-col lg:flex-row items-center justify-center gap-6 lg:gap-8">
            {/* Left Phone - Explore */}
            <div className="relative w-[260px] sm:w-[280px] flex-shrink-0 transform lg:-rotate-6 lg:translate-y-8">
              <div className="bg-black rounded-[2.5rem] p-2 shadow-2xl">
                <div className="bg-chef-dark-green rounded-[2rem] overflow-hidden aspect-[9/16]">
                  <img 
                    src="/phone-explore.jpg" 
                    alt="Explore cuisines app screen" 
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              {/* Phone notch */}
              <div className="absolute top-4 left-1/2 -translate-x-1/2 w-24 h-6 bg-black rounded-full" />
            </div>

            {/* Center Phone - Recipe Details (Main) */}
            <div className="relative w-[280px] sm:w-[300px] flex-shrink-0 z-10">
              <div className="bg-black rounded-[2.5rem] p-2 shadow-2xl shadow-black/50">
                <div className="bg-chef-dark-green rounded-[2rem] overflow-hidden aspect-[9/16]">
                  <img 
                    src="/phone-recipe.jpg" 
                    alt="Recipe details app screen" 
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              {/* Phone notch */}
              <div className="absolute top-4 left-1/2 -translate-x-1/2 w-28 h-6 bg-black rounded-full" />
            </div>

            {/* Right Phone - Progress */}
            <div className="relative w-[260px] sm:w-[280px] flex-shrink-0 transform lg:rotate-6 lg:translate-y-8">
              <div className="bg-black rounded-[2.5rem] p-2 shadow-2xl">
                <div className="bg-chef-dark-green rounded-[2rem] overflow-hidden aspect-[9/16]">
                  <img 
                    src="/phone-progress.jpg" 
                    alt="Progress tracking app screen" 
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              {/* Phone notch */}
              <div className="absolute top-4 left-1/2 -translate-x-1/2 w-24 h-6 bg-black rounded-full" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
