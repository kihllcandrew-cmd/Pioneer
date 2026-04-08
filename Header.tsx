import { ChefHat } from 'lucide-react';

export default function Header() {
  return (
    <header className="w-full bg-chef-dark-green py-4 px-4 sm:px-6 lg:px-12">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo Section */}
        <div className="flex items-center gap-3">
          <div className="relative">
            <ChefHat className="w-10 h-10 sm:w-12 sm:h-12 text-chef-gold" strokeWidth={1.5} />
          </div>
          <div className="flex flex-col">
            <span className="text-white font-display text-sm sm:text-base tracking-wider font-semibold">
              MASTER CHEF
            </span>
            <span className="text-white font-display text-sm sm:text-base tracking-wider font-semibold">
              GLOBAL INSTITUTE
            </span>
            <span className="text-chef-gold text-[10px] sm:text-xs tracking-wide">
              COOK THE WORLD. NOURISH YOUR LIFE.
            </span>
          </div>
        </div>

        {/* Right Badge */}
        <div className="hidden sm:flex flex-col items-end">
          <div className="border border-chef-gold/60 rounded-full px-4 py-2">
            <span className="text-chef-gold text-xs tracking-widest font-medium">
              COOK.
            </span>
            <span className="text-chef-gold text-xs tracking-widest font-medium ml-2">
              LEARN.
            </span>
            <span className="text-chef-gold text-xs tracking-widest font-medium ml-2">
              THRIVE.
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
