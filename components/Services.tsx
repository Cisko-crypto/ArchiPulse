import React from 'react';
import { ViewState } from '../types';
import { Ruler, Cuboid, HardHat, Image as ImageIcon } from 'lucide-react';

interface ServicesProps {
  onOrderClick: (serviceId: string) => void;
}

export const Services: React.FC<ServicesProps> = ({ onOrderClick }) => {
  const services = [
    {
      id: '2d-plans',
      title: 'Plans 2D Architecturaux',
      description: 'Conception complète de plans de masse, façades, coupes et niveaux. Idéal pour permis de construire et exécution.',
      icon: <Ruler className="h-8 w-8 text-blue-400" />,
      price: 'À partir de 150€',
      features: ['Fichiers DWG/PDF', 'Respect des normes PLU', 'Modifications incluses']
    },
    {
      id: 'concrete',
      title: 'Plans Béton Armé',
      description: 'Étude structurelle détaillée, plans de ferraillage, fondations et calculs de charge pour assurer la solidité.',
      icon: <HardHat className="h-8 w-8 text-orange-400" />,
      price: 'À partir de 300€',
      features: ['Notes de calcul', 'Détails des armatures', 'Optimisation matériaux']
    },
    {
      id: '3d-modeling',
      title: 'Modélisation 3D',
      description: 'Transformation de vos plans 2D en maquette 3D volumétrique pour mieux appréhender les espaces.',
      icon: <Cuboid className="h-8 w-8 text-purple-400" />,
      price: 'À partir de 200€',
      features: ['Fichiers SKP/FBX/OBJ', 'Maquette blanche ou texturée', 'Visite virtuelle basique']
    },
    {
      id: 'rendering',
      title: 'Rendus Réalistes',
      description: 'Images de synthèse photoréalistes pour la promotion immobilière ou la validation de design intérieur.',
      icon: <ImageIcon className="h-8 w-8 text-pink-400" />,
      price: 'À partir de 100€ / vue',
      features: ['Éclairage réaliste', 'Texturing haute définition', 'Mise en situation']
    }
  ];

  return (
    <div className="py-20 bg-dark-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-base text-primary-500 font-semibold tracking-wide uppercase">Nos Expertises</h2>
          <p className="mt-2 text-3xl leading-8 font-display font-bold tracking-tight text-white sm:text-4xl">
            Des solutions techniques pour chaque étape
          </p>
          <p className="mt-4 max-w-2xl text-xl text-gray-400 mx-auto">
            De l'esquisse initiale aux plans d'exécution béton, nous couvrons l'intégralité du cycle de conception.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <div key={service.id} className="relative flex flex-col bg-dark-800 border border-white/10 rounded-2xl p-6 hover:bg-dark-800/80 transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-primary-500/10 group">
              <div className="flex-1">
                <div className="inline-flex items-center justify-center p-3 bg-dark-950 rounded-xl shadow-lg mb-6 group-hover:scale-110 transition-transform">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-6">
                  {service.description}
                </p>
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-sm text-gray-300">
                      <span className="w-1.5 h-1.5 bg-primary-500 rounded-full mr-2"></span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-auto pt-6 border-t border-white/5">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm text-gray-400">Tarif estimatif</span>
                  <span className="text-white font-bold">{service.price}</span>
                </div>
                <button
                  onClick={() => onOrderClick(service.id)}
                  className="w-full py-2 px-4 bg-white/5 hover:bg-primary-600 border border-white/10 hover:border-transparent rounded-lg text-white font-medium transition-all"
                >
                  Commander
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};