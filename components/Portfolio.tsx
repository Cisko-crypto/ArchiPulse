import React, { useState } from 'react';
import { X, ZoomIn } from 'lucide-react';

export const Portfolio: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  // Using Picsum for placeholders, simulating architectural shots
  const projects = [
    { id: 1, cat: 'Résidentiel', title: 'Villa Moderne', img: 'https://picsum.photos/800/600?random=1' },
    { id: 2, cat: 'Intérieur', title: 'Loft Industriel', img: 'https://picsum.photos/800/800?random=2' },
    { id: 3, cat: 'Commercial', title: 'Siège Social Tech', img: 'https://picsum.photos/600/800?random=3' },
    { id: 4, cat: 'Rendu 3D', title: 'Appartement Haussmannien', img: 'https://picsum.photos/800/500?random=4' },
    { id: 5, cat: 'Béton', title: 'Structure Pont', img: 'https://picsum.photos/700/700?random=5' },
    { id: 6, cat: 'Extérieur', title: 'Jardin Paysager', img: 'https://picsum.photos/800/600?random=6' },
  ];

  return (
    <div className="bg-dark-950 py-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div>
            <h2 className="text-4xl font-display font-bold text-white">Nos Réalisations</h2>
            <p className="mt-2 text-gray-400">Une sélection de nos meilleurs projets 3D et techniques.</p>
          </div>
          <div className="flex gap-2 mt-4 md:mt-0">
            <span className="px-3 py-1 bg-primary-600 text-white text-xs rounded-full">Tout</span>
            <span className="px-3 py-1 bg-dark-800 text-gray-300 border border-white/10 text-xs rounded-full hover:bg-dark-700 cursor-pointer">Architecture</span>
            <span className="px-3 py-1 bg-dark-800 text-gray-300 border border-white/10 text-xs rounded-full hover:bg-dark-700 cursor-pointer">Design</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((proj) => (
            <div 
              key={proj.id} 
              className="group relative aspect-[4/3] rounded-xl overflow-hidden cursor-pointer bg-dark-800"
              onClick={() => setSelectedImage(proj.img)}
            >
              <img 
                src={proj.img} 
                alt={proj.title} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 opacity-90 group-hover:opacity-100"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-950/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <span className="text-primary-400 text-xs font-bold uppercase tracking-wider mb-1">{proj.cat}</span>
                <h3 className="text-white text-xl font-bold">{proj.title}</h3>
                <div className="absolute top-4 right-4 bg-white/10 backdrop-blur p-2 rounded-full">
                    <ZoomIn className="text-white w-5 h-5" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 backdrop-blur-sm p-4 animate-in fade-in duration-200">
          <button 
            className="absolute top-6 right-6 text-white hover:text-primary-500 transition-colors"
            onClick={() => setSelectedImage(null)}
          >
            <X size={40} />
          </button>
          <img 
            src={selectedImage} 
            alt="Full view" 
            className="max-w-full max-h-[90vh] rounded-lg shadow-2xl"
          />
        </div>
      )}
    </div>
  );
};