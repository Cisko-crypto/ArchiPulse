import React from 'react';
import { ProjectStatus } from '../types';
import { FileText, Download, MessageSquare, Clock } from 'lucide-react';

export const ClientDashboard: React.FC = () => {
  // Mock data
  const project: ProjectStatus = {
    id: 'PRJ-2024-001',
    name: 'Villa Saint-Tropez - Rénovation',
    status: 'En cours',
    progress: 65,
    lastUpdate: 'Il y a 2 heures'
  };

  const files = [
    { name: 'Plan_Masse_v2.dwg', date: '20 Oct 2023', size: '2.4 MB' },
    { name: 'Rendus_Exterieurs.pdf', date: '22 Oct 2023', size: '15.1 MB' },
    { name: 'Devis_Beton.pdf', date: '23 Oct 2023', size: '0.5 MB' },
  ];

  return (
    <div className="min-h-screen bg-dark-950 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8">
            <div>
                <h1 className="text-3xl font-display font-bold text-white">Espace Client</h1>
                <p className="text-gray-400">Bienvenue, Monsieur Dupont.</p>
            </div>
            <div className="mt-4 md:mt-0 flex gap-3">
                 <button className="px-4 py-2 bg-dark-800 border border-white/10 text-white rounded-lg hover:bg-dark-700 transition-colors text-sm">
                    Support
                 </button>
                 <button className="px-4 py-2 bg-red-500/10 border border-red-500/20 text-red-400 rounded-lg hover:bg-red-500/20 transition-colors text-sm">
                    Déconnexion
                 </button>
            </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Project Status */}
          <div className="lg:col-span-2 space-y-8">
            {/* Progress Card */}
            <div className="bg-dark-900 rounded-2xl p-6 border border-white/5 shadow-xl">
              <div className="flex justify-between items-start mb-6">
                <div>
                    <h3 className="text-lg font-bold text-white">{project.name}</h3>
                    <p className="text-sm text-primary-400 font-mono">{project.id}</p>
                </div>
                <span className="px-3 py-1 bg-blue-500/20 text-blue-400 rounded-full text-xs font-bold uppercase border border-blue-500/20">
                    {project.status}
                </span>
              </div>
              
              <div className="relative pt-1">
                <div className="flex mb-2 items-center justify-between">
                  <div>
                    <span className="text-xs font-semibold inline-block py-1 px-2 uppercase rounded-full text-blue-200 bg-blue-900/50">
                      Avancement global
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-semibold inline-block text-blue-200">
                      {project.progress}%
                    </span>
                  </div>
                </div>
                <div className="overflow-hidden h-2 mb-4 text-xs flex rounded bg-dark-700">
                  <div style={{ width: `${project.progress}%` }} className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-gradient-to-r from-primary-600 to-purple-600 transition-all duration-1000"></div>
                </div>
              </div>

              <div className="mt-6 flex items-center gap-2 text-sm text-gray-400">
                 <Clock size={16} /> Dernière mise à jour : {project.lastUpdate}
              </div>
            </div>

            {/* Timeline Mock */}
            <div className="bg-dark-900 rounded-2xl p-6 border border-white/5 shadow-xl">
                <h3 className="text-lg font-bold text-white mb-6">Historique récent</h3>
                <div className="space-y-6 border-l-2 border-dark-700 ml-3 pl-6">
                    <div className="relative">
                        <div className="absolute -left-[31px] bg-primary-500 h-4 w-4 rounded-full border-4 border-dark-900"></div>
                        <p className="text-white font-medium">Validation Plans R+1</p>
                        <p className="text-sm text-gray-500">Aujourd'hui, 10:30</p>
                    </div>
                    <div className="relative">
                        <div className="absolute -left-[31px] bg-gray-600 h-4 w-4 rounded-full border-4 border-dark-900"></div>
                        <p className="text-gray-300">Réception Étude de Sol</p>
                        <p className="text-sm text-gray-500">Hier, 14:15</p>
                    </div>
                     <div className="relative">
                        <div className="absolute -left-[31px] bg-gray-600 h-4 w-4 rounded-full border-4 border-dark-900"></div>
                        <p className="text-gray-300">Démarrage du projet</p>
                        <p className="text-sm text-gray-500">15 Oct 2023</p>
                    </div>
                </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
             {/* Files */}
             <div className="bg-dark-900 rounded-2xl p-6 border border-white/5 shadow-xl">
                <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                    <FileText className="text-purple-400" size={20}/> Documents
                </h3>
                <div className="space-y-4">
                    {files.map((file, idx) => (
                        <div key={idx} className="flex items-center justify-between p-3 bg-dark-800 rounded-lg group cursor-pointer hover:bg-dark-700 transition-colors">
                            <div className="overflow-hidden">
                                <p className="text-sm text-white truncate font-medium">{file.name}</p>
                                <p className="text-xs text-gray-500">{file.date} • {file.size}</p>
                            </div>
                            <Download size={18} className="text-gray-400 group-hover:text-white" />
                        </div>
                    ))}
                </div>
                <button className="w-full mt-4 py-2 border border-white/10 rounded-lg text-sm text-gray-300 hover:bg-white/5 transition-colors">
                    Voir tous les fichiers
                </button>
             </div>

             {/* Architect Contact */}
             <div className="bg-gradient-to-br from-primary-900/50 to-dark-900 rounded-2xl p-6 border border-primary-500/20">
                <h3 className="text-lg font-bold text-white mb-2">Votre Architecte</h3>
                <div className="flex items-center gap-4 mb-4">
                    <img src="https://picsum.photos/100/100?random=99" alt="Architect" className="w-12 h-12 rounded-full border-2 border-primary-500" />
                    <div>
                        <p className="text-white font-medium">Marie Laurent</p>
                        <p className="text-xs text-primary-300">Chef de projet Senior</p>
                    </div>
                </div>
                <button className="w-full flex items-center justify-center gap-2 py-2 bg-primary-600 hover:bg-primary-500 text-white rounded-lg transition-colors">
                    <MessageSquare size={16} /> Envoyer un message
                </button>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};