import React, { useState } from 'react';
import { ViewState } from './types';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { Portfolio } from './components/Portfolio';
import { OrderFlow } from './components/OrderFlow';
import { ClientDashboard } from './components/ClientDashboard';
import { Footer } from './components/Footer';

function App() {
  const [currentView, setCurrentView] = useState<ViewState>('HOME');
  const [selectedService, setSelectedService] = useState<string | undefined>(undefined);

  const handleNavigate = (view: ViewState) => {
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOrderService = (serviceId: string) => {
    setSelectedService(serviceId);
    setCurrentView('ORDER');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderContent = () => {
    switch (currentView) {
      case 'HOME':
        return (
          <>
            <Hero onNavigate={handleNavigate} />
            <Services onOrderClick={handleOrderService} />
            <Portfolio />
          </>
        );
      case 'SERVICES':
        return <Services onOrderClick={handleOrderService} />;
      case 'PORTFOLIO':
        return <Portfolio />;
      case 'ORDER':
        return <OrderFlow preSelectedService={selectedService} />;
      case 'CLIENT_AREA':
        return <ClientDashboard />;
      case 'CONTACT':
        // Simple contact view reusing footer or creating a simple placeholder
        return (
          <div className="min-h-[60vh] bg-dark-900 flex items-center justify-center">
             <div className="text-center p-8 bg-dark-800 rounded-2xl border border-white/10 max-w-lg">
                <h2 className="text-3xl font-bold text-white mb-4">Contactez-nous</h2>
                <p className="text-gray-400 mb-6">Notre équipe est disponible du lundi au vendredi de 9h à 18h.</p>
                <a href="mailto:contact@archipulse.fr" className="inline-block bg-primary-600 text-white px-6 py-3 rounded-lg hover:bg-primary-500 transition-colors">
                    Envoyer un email
                </a>
             </div>
          </div>
        );
      default:
        return <Hero onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="min-h-screen bg-dark-900 text-white font-sans selection:bg-primary-500 selection:text-white">
      <Header currentView={currentView} onNavigate={handleNavigate} />
      <main className="flex-grow">
        {renderContent()}
      </main>
      <Footer />
    </div>
  );
}

export default App;