
import React from 'react';

interface NavigationProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const Navigation: React.FC<NavigationProps> = ({ activeTab, setActiveTab }) => {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊' },
    { id: 'predict', label: 'Diagnosis Engine', icon: '🩺' },
    { id: 'models', label: 'Model Benchmarks', icon: '📉' },
    { id: 'insights', label: 'Clinical Insights', icon: '💡' },
  ];

  return (
    <nav className="w-64 bg-slate-900 text-white h-screen fixed left-0 top-0 p-6 flex flex-col shadow-xl">
      <div className="flex items-center gap-3 mb-10 px-2">
        <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center font-bold text-xl shadow-lg shadow-blue-500/20">M</div>
        <h1 className="text-xl font-bold tracking-tight">MedPredict AI</h1>
      </div>
      
      <div className="space-y-2">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`w-full text-left px-4 py-3 rounded-xl transition-all duration-200 flex items-center gap-3 ${
              activeTab === item.id 
                ? 'bg-blue-600/20 text-blue-400 border border-blue-600/30' 
                : 'text-slate-400 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <span className="text-xl">{item.icon}</span>
            <span className="font-medium">{item.label}</span>
          </button>
        ))}
      </div>

      <div className="mt-auto p-4 bg-slate-800/50 rounded-2xl border border-slate-700/50">
        <p className="text-xs text-slate-500 uppercase font-bold tracking-widest mb-2">Security</p>
        <p className="text-[10px] text-slate-400 leading-relaxed">
          HIPAA compliant processing. All predictions are clinical decision supports, not direct medical advice.
        </p>
      </div>
    </nav>
  );
};

export default Navigation;
