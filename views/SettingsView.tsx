
import React from 'react';
import { AppSettings } from '../types';

interface SettingsViewProps {
  settings: AppSettings;
  onUpdate: (newSettings: Partial<AppSettings>) => void;
  onBack: () => void;
  onLogout: () => void;
}

const SettingsView: React.FC<SettingsViewProps> = ({ settings, onUpdate, onBack, onLogout }) => {
  return (
    <div className="flex min-h-screen flex-col bg-background-light dark:bg-background-dark pb-32 transition-colors">
      <header className="sticky top-0 z-50 bg-white/95 dark:bg-background-dark/95 backdrop-blur-md p-5 border-b border-gray-100 dark:border-gray-800 flex items-center justify-between">
        <button 
          onClick={onBack}
          className="size-14 flex items-center justify-center rounded-full bg-gray-100 dark:bg-gray-800 text-primary active:scale-90 transition-all"
        >
          <span className="material-symbols-outlined text-[36px]">arrow_back</span>
        </button>
        <h2 className="text-2xl font-extrabold text-gray-900 dark:text-white pr-14 flex-1 text-center">Configuración</h2>
      </header>

      <main className="flex-1 p-6 max-w-lg mx-auto w-full flex flex-col gap-10">
        <section className="flex flex-col gap-6">
          <h3 className="text-3xl font-extrabold text-gray-900 dark:text-white">Letra y Colores</h3>
          <div className="flex flex-col gap-4">
             {/* Opción letra grande */}
             <button 
                onClick={() => onUpdate({ textSize: settings.textSize === 'normal' ? 'extra' : 'normal' })}
                className="flex items-center p-6 rounded-3xl bg-white dark:bg-gray-800 shadow-card border-4 border-transparent active:scale-95 transition-all"
             >
                <span className="material-symbols-outlined text-4xl text-primary mr-6">format_size</span>
                <span className="text-2xl font-bold flex-1 text-left">Poner letra muy grande</span>
                <div className={`size-10 rounded-full border-4 ${settings.textSize === 'extra' ? 'bg-primary border-primary' : 'border-gray-200'}`}></div>
             </button>

             {/* Opción contraste */}
             <button 
                onClick={() => onUpdate({ contrast: settings.contrast === 'normal' ? 'high' : 'normal' })}
                className="flex items-center p-6 rounded-3xl bg-white dark:bg-gray-800 shadow-card border-4 border-transparent active:scale-95 transition-all"
             >
                <span className="material-symbols-outlined text-4xl text-primary mr-6">contrast</span>
                <span className="text-2xl font-bold flex-1 text-left">Modo Alto Contraste</span>
                <div className={`size-10 rounded-full border-4 ${settings.contrast === 'high' ? 'bg-primary border-primary' : 'border-gray-200'}`}></div>
             </button>
          </div>
        </section>

        <section className="mt-10">
          <button 
            onClick={onLogout}
            className="w-full flex items-center justify-center gap-4 p-8 bg-red-50 dark:bg-red-900/10 rounded-3xl border-4 border-red-100 dark:border-red-900/30 text-red-600 dark:text-red-400 active:scale-95 transition-all"
          >
            <span className="material-symbols-outlined text-4xl">logout</span>
            <span className="text-3xl font-black">Cerrar Sesión</span>
          </button>
          <p className="text-center text-gray-400 font-bold mt-4">Saldrás de tu cuenta de forma segura.</p>
        </section>
      </main>

      <div className="fixed bottom-0 left-0 right-0 p-6 bg-white/95 dark:bg-gray-900/95 backdrop-blur-lg border-t border-gray-100 dark:border-gray-800 z-50">
        <div className="max-w-lg mx-auto">
          <button 
            onClick={onBack}
            className="w-full h-20 bg-primary text-white text-3xl font-extrabold rounded-3xl shadow-glow active:scale-95 transition-all flex items-center justify-center gap-4"
          >
            Guardar cambios
          </button>
        </div>
      </div>
    </div>
  );
};

export default SettingsView;
