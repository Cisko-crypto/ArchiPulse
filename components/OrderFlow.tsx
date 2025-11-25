import React, { useState } from 'react';
import { OrderFormState, AiAdviceStatus } from '../types';
import { getArchitecturalAdvice } from '../services/geminiService';
import { Send, Loader2, CheckCircle, Sparkles, FileText, Upload } from 'lucide-react';

export const OrderFlow: React.FC<{ preSelectedService?: string }> = ({ preSelectedService }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<OrderFormState>({
    serviceType: preSelectedService || '2d-plans',
    projectDescription: '',
    surfaceArea: 100,
    budget: 'standard'
  });

  const [aiAdvice, setAiAdvice] = useState<string>('');
  const [aiStatus, setAiStatus] = useState<AiAdviceStatus>(AiAdviceStatus.IDLE);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleAiConsultation = async () => {
    if (!formData.projectDescription) return;
    
    setAiStatus(AiAdviceStatus.LOADING);
    const advice = await getArchitecturalAdvice(
      formData.projectDescription,
      formData.serviceType,
      formData.surfaceArea
    );
    setAiAdvice(advice);
    setAiStatus(AiAdviceStatus.SUCCESS);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(3); // Success step
  };

  return (
    <div className="min-h-screen bg-dark-950 py-12 px-4 sm:px-6 lg:px-8 flex justify-center items-start">
      <div className="max-w-4xl w-full">
        
        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-between relative">
             <div className="absolute left-0 top-1/2 w-full h-0.5 bg-dark-800 -z-10"></div>
             {[1, 2, 3].map((s) => (
                <div key={s} className={`flex flex-col items-center justify-center bg-dark-950 px-4`}>
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm border-2 transition-all ${step >= s ? 'border-primary-500 bg-primary-500 text-white' : 'border-gray-700 bg-dark-800 text-gray-500'}`}>
                        {s}
                    </div>
                    <span className="text-xs mt-2 text-gray-400 font-medium">
                        {s === 1 ? 'Projet' : s === 2 ? 'Analyse IA' : 'Confirmation'}
                    </span>
                </div>
             ))}
          </div>
        </div>

        <div className="bg-dark-900 shadow-2xl rounded-2xl border border-white/5 overflow-hidden">
          
          {/* Step 1: Project Details */}
          {step === 1 && (
            <form onSubmit={(e) => { e.preventDefault(); setStep(2); }} className="p-8 space-y-6">
              <div className="text-center mb-8">
                <h2 className="text-2xl font-bold text-white">Détails du Projet</h2>
                <p className="text-gray-400">Décrivez vos besoins pour obtenir un devis précis.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-300">Type de Service</label>
                  <select
                    name="serviceType"
                    value={formData.serviceType}
                    onChange={handleInputChange}
                    className="mt-1 block w-full bg-dark-800 border-white/10 rounded-lg text-white py-3 px-4 focus:ring-primary-500 focus:border-primary-500"
                  >
                    <option value="2d-plans">Plans 2D</option>
                    <option value="concrete">Plans Béton Armé</option>
                    <option value="3d-modeling">Modélisation 3D</option>
                    <option value="rendering">Rendu Réaliste</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300">Surface (m²)</label>
                  <input
                    type="number"
                    name="surfaceArea"
                    value={formData.surfaceArea}
                    onChange={handleInputChange}
                    className="mt-1 block w-full bg-dark-800 border-white/10 rounded-lg text-white py-3 px-4 focus:ring-primary-500 focus:border-primary-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300">Description du projet</label>
                <textarea
                  name="projectDescription"
                  rows={4}
                  value={formData.projectDescription}
                  onChange={handleInputChange}
                  placeholder="Ex: Maison contemporaine sur terrain en pente, besoin de 3 chambres..."
                  className="mt-1 block w-full bg-dark-800 border-white/10 rounded-lg text-white py-3 px-4 focus:ring-primary-500 focus:border-primary-500"
                  required
                />
              </div>

               <div>
                <label className="block text-sm font-medium text-gray-300">Fichiers de référence (Croquis, Plan cadastral)</label>
                <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-dashed border-gray-700 rounded-lg hover:border-primary-500 transition-colors cursor-pointer bg-dark-800/50">
                  <div className="space-y-1 text-center">
                    <Upload className="mx-auto h-12 w-12 text-gray-400" />
                    <div className="flex text-sm text-gray-400">
                      <label htmlFor="file-upload" className="relative cursor-pointer rounded-md font-medium text-primary-500 hover:text-primary-400">
                        <span>Télécharger un fichier</span>
                        <input id="file-upload" name="file-upload" type="file" className="sr-only" />
                      </label>
                    </div>
                    <p className="text-xs text-gray-500">PNG, JPG, PDF jusqu'à 10MB</p>
                  </div>
                </div>
              </div>

              <div className="flex justify-end pt-4">
                <button
                  type="submit"
                  className="bg-primary-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-primary-500 transition-colors flex items-center gap-2"
                >
                  Suivant <Send size={18} />
                </button>
              </div>
            </form>
          )}

          {/* Step 2: AI Analysis & Confirmation */}
          {step === 2 && (
            <div className="p-8">
               <div className="text-center mb-6">
                <h2 className="text-2xl font-bold text-white flex items-center justify-center gap-2">
                    <Sparkles className="text-purple-400" /> Analyse Architecturale IA
                </h2>
                <p className="text-gray-400">Laissez notre IA analyser la faisabilité de votre demande avant validation.</p>
              </div>

              <div className="bg-dark-800 rounded-xl p-6 border border-white/10 mb-6 min-h-[200px] flex flex-col justify-center">
                {aiStatus === AiAdviceStatus.IDLE && (
                    <div className="text-center">
                        <p className="text-gray-400 mb-4">Cliquez ci-dessous pour générer une pré-étude de votre projet.</p>
                        <button 
                            onClick={handleAiConsultation}
                            className="bg-purple-600 hover:bg-purple-500 text-white px-6 py-2 rounded-lg font-medium transition-all"
                        >
                            Lancer l'analyse IA
                        </button>
                    </div>
                )}
                {aiStatus === AiAdviceStatus.LOADING && (
                    <div className="flex flex-col items-center justify-center text-primary-400">
                        <Loader2 className="animate-spin h-8 w-8 mb-2" />
                        <p>Analyse des contraintes et estimation en cours...</p>
                    </div>
                )}
                {aiStatus === AiAdviceStatus.SUCCESS && (
                    <div className="prose prose-invert max-w-none">
                        <div dangerouslySetInnerHTML={{ __html: aiAdvice }} className="text-sm text-gray-300 space-y-2" />
                    </div>
                )}
              </div>

              <div className="flex justify-between items-center pt-4 border-t border-white/10">
                <button onClick={() => setStep(1)} className="text-gray-400 hover:text-white transition-colors">
                    Retour
                </button>
                <button
                  onClick={handleSubmit}
                  className="bg-green-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-green-500 transition-colors flex items-center gap-2 shadow-lg shadow-green-900/20"
                >
                  Confirmer la commande <CheckCircle size={18} />
                </button>
              </div>
            </div>
          )}

          {/* Step 3: Success */}
          {step === 3 && (
            <div className="p-12 text-center">
              <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="h-10 w-10 text-green-500" />
              </div>
              <h2 className="text-3xl font-bold text-white mb-4">Demande Reçue !</h2>
              <p className="text-gray-300 mb-8 max-w-md mx-auto">
                Votre projet a été enregistré. Un architecte ArchiPulse va étudier votre dossier et vous contacter sous 24h.
              </p>
              <div className="bg-dark-800 p-4 rounded-lg inline-block text-left mb-8">
                <p className="text-sm text-gray-400">Numéro de suivi :</p>
                <p className="text-lg font-mono text-primary-400 font-bold">ARC-{Math.floor(Math.random() * 10000)}</p>
              </div>
              <div>
                 <button 
                    onClick={() => window.location.reload()}
                    className="text-primary-400 hover:text-primary-300 font-medium"
                 >
                    Retour à l'accueil
                 </button>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};