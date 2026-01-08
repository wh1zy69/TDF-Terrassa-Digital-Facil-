
import React, { useState } from 'react';

interface AjuntamentViewProps {
  onBack: () => void;
}

const AjuntamentView: React.FC<AjuntamentViewProps> = ({ onBack }) => {
  const [isCalling, setIsCalling] = useState(false);

  const handleCall = () => {
    setIsCalling(true);
  };

  return (
    <div className="flex min-h-screen flex-col bg-background-light dark:bg-background-dark pb-10">
      
      {/* Simulation Overlay */}
      {isCalling && (
        <div className="fixed inset-0 z-[100] bg-black/95 flex flex-col items-center justify-center text-white animate-fade-in p-6 text-center backdrop-blur-sm">
          <div className="size-40 bg-green-500 rounded-full flex items-center justify-center animate-pulse mb-8 shadow-glow">
             <span className="material-symbols-outlined text-[80px] filled">phone_in_talk</span>
          </div>
          <h2 className="text-5xl font-black mb-2">Llamando al 010...</h2>
          <p className="text-2xl text-gray-300 mb-10">Atención Ciudadana Terrassa</p>
          
          <div className="bg-yellow-500/20 border-4 border-yellow-500 p-6 rounded-3xl mb-12 max-w-sm animate-bounce">
             <div className="flex items-center justify-center gap-2 mb-2">
                <span className="material-symbols-outlined text-yellow-500 text-3xl">warning</span>
                <p className="text-2xl font-black text-yellow-500 uppercase">Prototipo</p>
             </div>
             <p className="text-lg font-bold">Esta es una simulación. No se está realizando ninguna llamada real.</p>
          </div>

          <button 
            onClick={() => setIsCalling(false)}
            className="w-full max-w-xs bg-red-600 h-24 rounded-full text-3xl font-black shadow-xl flex items-center justify-center gap-3 active:scale-95 transition-all"
          >
            <span className="material-symbols-outlined text-4xl filled">call_end</span>
            COLGAR
          </button>
        </div>
      )}

      <header className="sticky top-0 z-50 bg-white/95 dark:bg-background-dark/95 backdrop-blur-sm border-b border-gray-100 dark:border-gray-800 flex items-center justify-between p-6 h-24">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-blue-600 text-white flex items-center justify-center shadow-lg">
            <span className="material-symbols-outlined text-[40px] filled">account_balance</span>
          </div>
          <div>
            <h2 className="text-2xl font-black tracking-tight text-gray-900 dark:text-white">Ajuntament</h2>
            <p className="text-sm font-bold text-gray-400 uppercase">Terrassa a prop</p>
          </div>
        </div>
        <button 
          onClick={onBack}
          className="flex size-14 shrink-0 items-center justify-center rounded-full bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-white active:scale-90 transition-all"
        >
          <span className="material-symbols-outlined text-[40px]">close</span>
        </button>
      </header>

      <main className="flex-1 p-6 max-w-lg mx-auto w-full flex flex-col gap-6">
        <section className="mt-4 mb-4">
          <h1 className="text-[40px] font-black text-gray-900 dark:text-white leading-tight">
            Trámites fáciles <br/><span className="text-blue-600">sin hacer colas.</span>
          </h1>
        </section>

        {/* Botón Llamada Urgente */}
        <button 
          onClick={handleCall}
          className="w-full bg-blue-600 text-white p-8 rounded-[2.5rem] shadow-xl shadow-blue-600/20 active:scale-95 transition-all group relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 p-8 opacity-10">
             <span className="material-symbols-outlined text-[150px]">call</span>
          </div>
          <div className="relative z-10 flex flex-col items-start gap-2">
            <div className="flex items-center gap-3 bg-white/20 backdrop-blur-sm px-4 py-1 rounded-full">
              <span className="material-symbols-outlined filled animate-pulse">phone_in_talk</span>
              <span className="font-bold text-sm uppercase tracking-wider">Teléfono Gratuito</span>
            </div>
            <span className="text-5xl font-black mt-2">Llamar 010</span>
            <span className="text-xl font-medium opacity-90">Información y dudas al momento</span>
          </div>
        </button>

        <div className="grid grid-cols-1 gap-4">
          <button className="bg-white dark:bg-gray-800 p-6 rounded-[2rem] shadow-card border-l-[10px] border-orange-400 flex items-center gap-6 active:scale-95 transition-all text-left">
            <div className="size-16 rounded-2xl bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 flex items-center justify-center shrink-0">
               <span className="material-symbols-outlined text-[40px]">calendar_month</span>
            </div>
            <div className="flex-1">
              <h3 className="text-2xl font-black text-gray-900 dark:text-white">Cita Previa</h3>
              <p className="text-lg text-gray-500 font-bold">Reservar hora presencial</p>
            </div>
            <span className="material-symbols-outlined text-gray-300 text-4xl">arrow_forward</span>
          </button>

          <button className="bg-white dark:bg-gray-800 p-6 rounded-[2rem] shadow-card border-l-[10px] border-purple-500 flex items-center gap-6 active:scale-95 transition-all text-left">
            <div className="size-16 rounded-2xl bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 flex items-center justify-center shrink-0">
               <span className="material-symbols-outlined text-[40px]">badge</span>
            </div>
            <div className="flex-1">
              <h3 className="text-2xl font-black text-gray-900 dark:text-white">El Padrón</h3>
              <p className="text-lg text-gray-500 font-bold">Volantes y certificados</p>
            </div>
            <span className="material-symbols-outlined text-gray-300 text-4xl">arrow_forward</span>
          </button>

          <button className="bg-white dark:bg-gray-800 p-6 rounded-[2rem] shadow-card border-l-[10px] border-green-500 flex items-center gap-6 active:scale-95 transition-all text-left">
            <div className="size-16 rounded-2xl bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 flex items-center justify-center shrink-0">
               <span className="material-symbols-outlined text-[40px]">recycling</span>
            </div>
            <div className="flex-1">
              <h3 className="text-2xl font-black text-gray-900 dark:text-white">Recogida Muebles</h3>
              <p className="text-lg text-gray-500 font-bold">Avisar para tirar trastos</p>
            </div>
            <span className="material-symbols-outlined text-gray-300 text-4xl">arrow_forward</span>
          </button>
        </div>

        <div className="mt-4 p-6 bg-gray-100 dark:bg-gray-800 rounded-3xl text-center">
            <p className="text-gray-500 dark:text-gray-400 font-bold text-lg">
                Oficina de Atención Ciudadana (OAC)<br/>
                Plaça Didó, 5, Terrassa
            </p>
        </div>
      </main>
    </div>
  );
};

export default AjuntamentView;
