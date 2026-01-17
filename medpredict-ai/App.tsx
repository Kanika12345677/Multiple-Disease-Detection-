
import React, { useState } from 'react';
import Navigation from './components/Navigation';
import Dashboard from './components/Dashboard';
import Predictor from './components/Predictor';
import ModelBenchmarks from './components/ModelBenchmarks';
import ClinicalInsights from './components/ClinicalInsights';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'predict':
        return <Predictor />;
      case 'models':
        return <ModelBenchmarks />;
      case 'insights':
        return <ClinicalInsights />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen flex bg-[#f8fafc]">
      <Navigation activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="flex-1 ml-64 p-10 max-w-7xl">
        <div className="mb-10 flex justify-between items-center">
          <div className="flex items-center gap-4">
             <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
             <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Diagnostic Environment / V3.1.2</span>
          </div>
          <div className="flex items-center gap-3">
             <div className="flex -space-x-2">
                {[1, 2, 3].map(i => (
                  <img 
                    key={i} 
                    src={`https://picsum.photos/seed/${i + 20}/32/32`} 
                    className="w-8 h-8 rounded-full border-2 border-white" 
                    alt="user"
                  />
                ))}
             </div>
             <span className="text-xs font-bold text-slate-500">+12 consultants active</span>
          </div>
        </div>
        
        <div className="transition-all duration-300 ease-in-out">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default App;
