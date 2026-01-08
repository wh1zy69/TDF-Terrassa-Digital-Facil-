
import React from 'react';
import { AppView } from '../types';

interface HomeViewProps {
  onNavigate: (view: AppView) => void;
  userName: string;
  onLogout: () => void;
}

const HomeView: React.FC<HomeViewProps> = ({ onNavigate, userName, onLogout }) => {
  const menuItems = [
    { id: 'medications', icon: 'medication', label: 'Medicaments', sub: 'Receptes, pastilles', color: 'teal' },
    { id: 'family', icon: 'diversity_1', label: 'Família', sub: 'Videotrucada, fotos', color: 'purple' },
    { id: 'medical_step1', icon: 'medical_services', label: 'CAP / Salut', sub: 'Demanar cita, informes', color: 'red' },
    { id: 'bus', icon: 'directions_bus', label: 'Bus Terrassa', sub: 'Horaris, parades, rutes', color: 'yellow' },
    { id: 'ajuntament', icon: 'account_balance', label: 'Ajuntament', sub: 'Tràmits, padró, cites', color: 'blue' },
    { id: 'seguretat', icon: 'shield_lock', label: 'Seguretat Digital', sub: 'Contrasenyes, avisos', color: 'orange' },
  ];

  const getColorClasses = (color: string) => {
    switch (color) {
      case 'teal': return 'bg-teal-50 text-teal-600 dark:bg-teal-900/20 dark:text-teal-400 border-teal-500';
      case 'purple': return 'bg-purple-50 text-purple-600 dark:bg-purple-900/20 dark:text-purple-400 border-purple-500';
      case 'red': return 'bg-red-50 text-red-600 dark:bg-red-900/20 dark:text-red-400 border-red-500';
      case 'yellow': return 'bg-yellow-50 text-yellow-600 dark:bg-yellow-900/20 dark:text-yellow-400 border-yellow-500';
      case 'blue': return 'bg-blue-50 text-primary dark:bg-blue-900/20 dark:text-blue-300 border-primary';
      case 'orange': return 'bg-orange-50 text-orange-600 dark:bg-orange-900/20 dark:text-orange-400 border-orange-500';
      default: return 'bg-gray-50 text-gray-600 border-gray-500';
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-background-light dark:bg-background-dark">
      <header className="sticky top-0 z-50 bg-white/90 dark:bg-background-dark/95 backdrop-blur-md border-b border-gray-100 dark:border-gray-800 p-5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center text-white font-black text-xl shadow-glow">
            TDF
          </div>
          <div>
            <h1 className="text-sm font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest">Terrassa Digital Fàcil</h1>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <button 
            onClick={onLogout}
            title="Cerrar Sesión"
            className="w-12 h-12 rounded-full bg-red-50 dark:bg-red-900/20 flex items-center justify-center text-red-500 dark:text-red-400 shadow-sm border border-red-100 dark:border-red-900 hover:bg-red-100 transition-colors"
          >
             <span className="material-symbols-outlined text-[28px] ml-1">logout</span>
          </button>
          
          <button 
            onClick={() => onNavigate('settings')}
            title="Configuración"
            className="w-12 h-12 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center text-gray-600 dark:text-gray-300 shadow-sm hover:bg-gray-200 transition-colors"
          >
            <span className="material-symbols-outlined text-[32px]">settings</span>
          </button>
        </div>
      </header>

      <main className="flex-1 p-5 pb-32 max-w-lg mx-auto w-full">
        <section className="mb-10 mt-2 animate-fade-in">
          <h2 className="text-[40px] font-extrabold leading-tight text-gray-900 dark:text-white tracking-tight">
            Bon dia, {userName.split(' ')[0]}. <br/>
            <span className="text-gray-400 font-medium text-3xl">Què necessita fer avui?</span>
          </h2>
        </section>

        <div className="flex flex-col gap-5">
          {menuItems.map((item) => (
            <button 
              key={item.id}
              onClick={() => onNavigate(item.id as AppView)}
              className="group relative w-full bg-white dark:bg-gray-800 rounded-3xl p-1 shadow-card hover:shadow-xl hover:scale-[1.02] active:scale-95 transition-all duration-300 border border-gray-100 dark:border-gray-700 text-left"
            >
              <div className="flex items-center p-6 gap-6">
                <div className={`w-20 h-20 shrink-0 rounded-2xl flex items-center justify-center ${getColorClasses(item.color).split(' border-')[0]} group-hover:scale-110 transition-transform`}>
                  <span className="material-symbols-outlined text-[48px]">{item.icon}</span>
                </div>
                <div className="flex flex-col flex-1">
                  <span className="text-3xl font-bold text-gray-900 dark:text-white">{item.label}</span>
                  <span className="text-lg text-gray-400 font-medium">{item.sub}</span>
                </div>
                <div className="text-gray-300 dark:text-gray-600 group-hover:text-primary transition-colors">
                  <span className="material-symbols-outlined text-[40px]">arrow_forward_ios</span>
                </div>
              </div>
              <div className={`absolute bottom-0 left-8 right-8 h-1.5 rounded-t-full opacity-0 group-hover:opacity-100 transition-opacity ${getColorClasses(item.color).split(' ').pop()}`}></div>
            </button>
          ))}
        </div>
      </main>

      <footer className="fixed bottom-0 left-0 w-full p-6 bg-white/90 dark:bg-gray-900/90 backdrop-blur-lg border-t border-gray-100 dark:border-gray-800 z-40">
        <div className="max-w-lg mx-auto">
          <button 
            onClick={() => onNavigate('help')}
            className="w-full h-16 bg-primary text-white rounded-2xl flex items-center justify-center gap-4 text-2xl font-bold shadow-glow active:scale-95 transition-all"
          >
            <span className="material-symbols-outlined text-3xl">help</span>
            Necessita ajuda amb TDF?
          </button>
        </div>
      </footer>
    </div>
  );
};

export default HomeView;
