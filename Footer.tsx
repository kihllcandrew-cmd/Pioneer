import { ChefHat, Apple } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="w-full bg-chef-cream py-8 px-4 sm:px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Logo Section */}
          <div className="flex items-center gap-4">
            <div className="relative">
              <ChefHat className="w-12 h-12 sm:w-14 sm:h-14 text-chef-dark-green" strokeWidth={1.5} />
            </div>
            <div className="flex flex-col">
              <span className="text-chef-dark-green font-display text-base sm:text-lg tracking-wider font-bold">
                MASTER CHEF
              </span>
              <span className="text-chef-dark-green font-display text-base sm:text-lg tracking-wider font-bold">
                GLOBAL INSTITUTE
              </span>
              <span className="text-chef-dark-green/70 text-sm italic">
                Learn. Cook. Inspire.
              </span>
            </div>
          </div>

          {/* Download Section */}
          <div className="flex flex-col items-center md:items-end gap-3">
            <span className="text-chef-dark-green text-sm font-medium tracking-wide">
              DOWNLOAD THE APP
            </span>
            <div className="flex gap-3">
              {/* App Store Button */}
              <button className="bg-black text-white rounded-lg px-4 py-2 flex items-center gap-2 hover:bg-gray-800 transition-colors">
                <Apple className="w-5 h-5" />
                <div className="flex flex-col items-start">
                  <span className="text-[8px] leading-none">Download on the</span>
                  <span className="text-sm font-semibold leading-tight">App Store</span>
                </div>
              </button>
              
              {/* Google Play Button */}
              <button className="bg-black text-white rounded-lg px-4 py-2 flex items-center gap-2 hover:bg-gray-800 transition-colors">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 0 1-.61-.92V2.734a1 1 0 0 1 .609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.198l2.807 1.626a1 1 0 0 1 0 1.73l-2.808 1.626L15.206 12l2.492-2.491zM5.864 2.658L16.8 8.99l-2.302 2.302-8.634-8.634z"/>
                </svg>
                <div className="flex flex-col items-start">
                  <span className="text-[8px] leading-none">GET IT ON</span>
                  <span className="text-sm font-semibold leading-tight">Google Play</span>
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* Colorful stripe at bottom */}
        <div className="mt-8 h-1 w-full flex">
          <div className="flex-1 bg-red-500" />
          <div className="flex-1 bg-yellow-500" />
          <div className="flex-1 bg-green-500" />
          <div className="flex-1 bg-blue-500" />
          <div className="flex-1 bg-purple-500" />
          <div className="flex-1 bg-orange-500" />
        </div>
      </div>
    </footer>
  );
}
