import React, { useState } from 'react';
import { ViewState } from '../types';
import { Menu, X, User, Hexagon } from 'lucide-react';

interface HeaderProps {
  currentView: ViewState;
  onNavigate: (view: ViewState) => void;
}

export const Header: React.FC<HeaderProps> = ({ currentView, onNavigate }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems: { label: string; view: ViewState }[] = [
    { label: 'Accueil', view: 'HOME' },
    { label: 'Services', view: 'SERVICES' },
    { label: 'Portfolio', view: 'PORTFOLIO' },
    { label: 'Commander', view: 'ORDER' },
    { label: 'Contact', view: 'CONTACT' },
  ];

  const handleNav = (view: ViewState) => {
    onNavigate(view);
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 bg-dark-900/90 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div 
            className="flex-shrink-0 flex items-center cursor-pointer gap-2 group"
            onClick={() => handleNav('HOME')}
          >
            <Hexagon className="h-8 w-8 text-primary-500 group-hover:text-primary-400 transition-colors stroke-[2.5]" />
            <span className="font-display font-bold text-2xl tracking-tight transition-colors">
              <span className="text-white">ARCHI</span>
              <span className="text-primary-500 group-hover:text-primary-400">PULSE</span>
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              {navItems.map((item) => (
                <button
                  key={item.view}
                  onClick={() => handleNav(item.view)}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                    currentView === item.view
                      ? 'text-white bg-white/10 border border-white/5'
                      : 'text-gray-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <button
                onClick={() => handleNav('CLIENT_AREA')}
                className="ml-4 flex items-center gap-2 px-4 py-2 rounded-full bg-primary-600 text-white text-sm font-medium hover:bg-primary-500 transition-all shadow-[0_0_15px_rgba(37,99,235,0.3)]"
              >
                <User size={16} />
                Espace Client
              </button>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="-mr-2 flex md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-700 focus:outline-none"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-dark-800 border-b border-white/10">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navItems.map((item) => (
              <button
                key={item.view}
                onClick={() => handleNav(item.view)}
                className={`block w-full text-left px-3 py-2 rounded-md text-base font-medium ${
                  currentView === item.view
                    ? 'text-white bg-white/10'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {item.label}
              </button>
            ))}
             <button
                onClick={() => handleNav('CLIENT_AREA')}
                className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-primary-400 hover:bg-white/10"
              >
                Espace Client
              </button>
          </div>
        </div>
      )}
    </nav>
  );
};