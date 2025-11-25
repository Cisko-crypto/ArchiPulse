import React from 'react';
import { ArrowRight, Box, Layers, PenTool } from 'lucide-react';
import { ViewState } from '../types';

interface HeroProps {
  onNavigate: (view: ViewState) => void;
}

export const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  return (
    <div className="relative overflow-hidden bg-dark-900">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 opacity-20">
         <div className="absolute -top-[20%] -right-[10%] w-[600px] h-[600px] rounded-full bg-primary-600 blur-[128px]"></div>
         <div className="absolute top-[40%] -left-[10%] w-[400px] h-[400px] rounded-full bg-purple-600 blur-[128px]"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16 text-center lg:pt-32 lg:text-left">
        <div className="lg:grid lg:grid-cols-2 lg:gap-8 items-center">
          
          {/* Text Content */}
          <div className="mb-12 lg:mb-0">
            <h1 className="text-4xl tracking-tight font-display font-bold text-white sm:text-5xl md:text-6xl lg:text-6xl">
              <span className="block xl:inline">Donnez vie à vos</span>{' '}
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-primary-400 via-white to-purple-400">
                projets architecturaux
              </span>
            </h1>
            <p className="mt-3 text-base text-gray-400 sm:mt-5 sm:text-lg sm:max-w-xl sm:mx-auto md:mt-5 md:text-xl lg:mx-0">
              Plans 2D techniques, modélisation 3D immersive et rendus photoréalistes. 
              ArchiPulse transforme vos idées en structures concrètes avec précision et créativité.
            </p>
            <div className="mt-5 sm:mt-8 sm:flex sm:justify-center lg:justify-start gap-4">
              <button
                onClick={() => onNavigate('ORDER')}
                className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700 md:py-4 md:text-lg md:px-10 transition-all hover:scale-105 shadow-[0_0_20px_rgba(37,99,235,0.4)]"
              >
                Commencer un projet
                <ArrowRight className="ml-2 h-5 w-5" />
              </button>
              <button
                onClick={() => onNavigate('PORTFOLIO')}
                className="mt-3 w-full flex items-center justify-center px-8 py-3 border border-white/10 text-base font-medium rounded-md text-primary-100 bg-white/5 hover:bg-white/10 md:py-4 md:text-lg md:px-10 transition-all sm:mt-0"
              >
                Voir le portfolio
              </button>
            </div>
          </div>

          {/* Visual/Image */}
          <div className="relative">
             <div className="relative rounded-lg shadow-2xl overflow-hidden border border-white/10 group">
                <img 
                  className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-105"
                  src="https://picsum.photos/800/600?grayscale"
                  alt="Modern Architecture"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-transparent to-transparent opacity-60"></div>
                
                {/* Floating Stats Cards */}
                <div className="absolute bottom-6 left-6 bg-dark-800/90 backdrop-blur border border-white/10 p-4 rounded-lg shadow-lg">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-primary-500/20 rounded-lg">
                            <Layers className="text-primary-400 h-6 w-6" />
                        </div>
                        <div>
                            <p className="text-xs text-gray-400 uppercase tracking-wide">Projets Livrés</p>
                            <p className="text-xl font-bold text-white">150+</p>
                        </div>
                    </div>
                </div>

                 <div className="absolute -top-6 -right-6 bg-white text-dark-900 p-4 rounded-lg shadow-xl hidden md:block animate-bounce" style={{ animationDuration: '3s' }}>
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-primary-100 rounded-lg">
                            <Box className="text-primary-600 h-6 w-6" />
                        </div>
                        <div>
                            <p className="text-xs text-gray-500 uppercase tracking-wide">Précision 3D</p>
                            <p className="text-xl font-bold">High Poly</p>
                        </div>
                    </div>
                </div>
             </div>
          </div>
        </div>
      </div>

      {/* Features Strip */}
      <div className="bg-dark-950/50 border-y border-white/5 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex items-center gap-4">
                <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-md bg-primary-600 text-white shadow-lg shadow-primary-500/30">
                    <PenTool className="h-6 w-6" />
                    </div>
                </div>
                <div>
                    <h3 className="text-lg font-medium text-white">Plans Techniques</h3>
                    <p className="mt-1 text-gray-400 text-sm">Normes ISO et respect des contraintes structurelles.</p>
                </div>
            </div>
            <div className="flex items-center gap-4">
                <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-md bg-primary-600 text-white shadow-lg shadow-primary-500/30">
                    <Box className="h-6 w-6" />
                    </div>
                </div>
                <div>
                    <h3 className="text-lg font-medium text-white">Modélisation BIM</h3>
                    <p className="mt-1 text-gray-400 text-sm">Maquettes numériques intelligentes pour vos chantiers.</p>
                </div>
            </div>
            <div className="flex items-center gap-4">
                <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-md bg-primary-600 text-white shadow-lg shadow-primary-500/30">
                    <Layers className="h-6 w-6" />
                    </div>
                </div>
                <div>
                    <h3 className="text-lg font-medium text-white">Rendus 4K</h3>
                    <p className="mt-1 text-gray-400 text-sm">Visualisation hyper-réaliste intérieure et extérieure.</p>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};