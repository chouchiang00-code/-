import React from 'react';
import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { AIImage } from './AIImage';

const Hero: React.FC = () => {
  return (
    <div className="relative bg-xi-light pt-20 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="relative z-10 pb-8 bg-xi-light sm:pb-16 md:pb-20 lg:max-w-2xl lg:w-full lg:pb-28 xl:pb-32">
          
          <main className="mt-10 mx-auto max-w-7xl px-4 sm:mt-12 sm:px-6 md:mt-16 lg:mt-20 lg:px-8 xl:mt-28">
            <div className="sm:text-center lg:text-left">
              <div className="inline-flex items-center px-3 py-1 rounded-full border border-xi-green/20 bg-xi-green/5 text-xi-green text-xs font-medium mb-6">
                <span className="w-2 h-2 rounded-full bg-xi-green mr-2 animate-pulse"></span>
                数字科技赋能非遗传承
              </div>
              <h1 className="text-4xl tracking-tight font-extrabold text-xi-dark sm:text-5xl md:text-6xl font-serif">
                <span className="block xl:inline">山水富硒地</span>{' '}
                <span className="block text-xi-green xl:inline">薪火永相传</span>
              </h1>
              <p className="mt-3 text-base text-gray-500 sm:mt-5 sm:text-lg sm:max-w-xl sm:mx-auto md:mt-5 md:text-xl lg:mx-0 font-light">
                探索东方康养之道，体验土家非遗魅力。我们致力于将传统文化与现代数字技术融合，为您呈现一场跨越时空的沉浸式疗愈之旅。
              </p>
              <div className="mt-5 sm:mt-8 sm:flex sm:justify-center lg:justify-start">
                <div className="rounded-md shadow">
                  <Link
                    to="/digital"
                    className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-xi-green hover:bg-opacity-90 md:py-4 md:text-lg transition-all"
                  >
                    AI 创意工坊
                    <ChevronRight className="ml-2" size={20} />
                  </Link>
                </div>
                <div className="mt-3 sm:mt-0 sm:ml-3">
                  <Link
                    to="/heritage"
                    className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-xi-green bg-xi-green/10 hover:bg-xi-green/20 md:py-4 md:text-lg transition-all"
                  >
                    探索非遗
                  </Link>
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
      
      {/* Abstract Artistic Background Image */}
      <div className="lg:absolute lg:inset-y-0 lg:right-0 lg:w-1/2 bg-xi-sand h-full">
        <AIImage 
          prompt="Abstract chinese ink painting style landscape of Enshi mountains and clouds, minimalist, beige and green tones, high quality texture" 
          aspectRatio="4:3"
          className="h-56 w-full object-cover sm:h-72 md:h-96 lg:w-full lg:h-full opacity-90"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-xi-light to-transparent lg:via-xi-light/50"></div>
      </div>
    </div>
  );
};

export default Hero;