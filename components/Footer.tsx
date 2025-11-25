import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin, Hexagon } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-dark-950 border-t border-white/5 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Hexagon className="h-8 w-8 text-primary-500 stroke-[2.5]" />
              <span className="font-display font-bold text-xl tracking-tight">
                <span className="text-white">ARCHI</span>
                <span className="text-primary-500">PULSE</span>
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              La référence en conception architecturale et imagerie 3D. Nous transformons vos visions en réalité technique et esthétique.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-500 hover:text-white transition-colors"><Facebook size={20} /></a>
              <a href="#" className="text-gray-500 hover:text-white transition-colors"><Twitter size={20} /></a>
              <a href="#" className="text-gray-500 hover:text-white transition-colors"><Instagram size={20} /></a>
              <a href="#" className="text-gray-500 hover:text-white transition-colors"><Linkedin size={20} /></a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-white font-bold mb-4">Navigation</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li className="hover:text-primary-400 cursor-pointer transition-colors">Accueil</li>
              <li className="hover:text-primary-400 cursor-pointer transition-colors">Nos Services</li>
              <li className="hover:text-primary-400 cursor-pointer transition-colors">Portfolio</li>
              <li className="hover:text-primary-400 cursor-pointer transition-colors">Espace Client</li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-bold mb-4">Services</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li className="hover:text-primary-400 cursor-pointer transition-colors">Plans 2D & Permis</li>
              <li className="hover:text-primary-400 cursor-pointer transition-colors">Études Béton Armé</li>
              <li className="hover:text-primary-400 cursor-pointer transition-colors">Modélisation 3D / BIM</li>
              <li className="hover:text-primary-400 cursor-pointer transition-colors">Rendus Photoréalistes</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-bold mb-4">Contact</h3>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-primary-500 mt-0.5" />
                <span>12 Avenue de l'Architecture,<br/>75001 Paris, France</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-primary-500" />
                <span>+33 1 23 45 67 89</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-primary-500" />
                <span>contact@archipulse.fr</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-600 text-sm">© 2024 ArchiPulse. Tous droits réservés.</p>
          <div className="flex gap-6 text-sm text-gray-600">
            <span className="hover:text-white cursor-pointer">Mentions Légales</span>
            <span className="hover:text-white cursor-pointer">CGV</span>
            <span className="hover:text-white cursor-pointer">Confidentialité</span>
          </div>
        </div>
      </div>
    </footer>
  );
};