
import React from 'react';
import { Medication } from '../types';

interface MedicationsViewProps {
  meds: Medication[];
  onToggleStatus: (id: string) => void;
  onBack: () => void;
  onAdd: () => void;
}

const MedicationsView: React.FC<MedicationsViewProps> = ({ meds, onToggleStatus, onBack, onAdd }) => {
  return (
    <div className="flex min-h-screen flex-col bg-background-light dark:bg-background-dark pb-32">
      <header className="sticky top-0 z-50 bg-white dark:bg-background-dark shadow-sm border-b border-gray-100 dark:border-gray-800">
        <div className="flex items-center justify-between p-4 px-6 h-20">
          <button 
            onClick={onBack}
            className="flex size-14 shrink-0 items-center justify-center rounded-full bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 transition-all active:scale-90"
          >
            <span className="material-symbols-outlined text-gray-900 dark:text-white text-[40px]">arrow_back</span>
          </button>
          <h2 className="text-gray-900 dark:text-white text-2xl font-bold flex-1 text-center pr-14">Mis Medicamentos</h2>
        </div>
      </header>

      <main className="flex flex-col gap-6 p-6 max-w-lg mx-auto w-full">
        <div className="mb-4">
          <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight">Su lista de pastillas</h1>
          <p className="text-xl text-gray-500 mt-2">Toque el círculo para marcar como tomada.</p>
        </div>

        <button 
          onClick={onAdd}
          className="w-full h-24 bg-primary text-white rounded-3xl shadow-xl shadow-primary/20 flex items-center p-6 gap-6 active:scale-95 transition-all"
        >
          <div className="w-14 h-14 bg-white/20 rounded-full flex items-center justify-center">
            <span className="material-symbols-outlined text-4xl font-bold">add</span>
          </div>
          <div className="text-left">
            <span className="block text-2xl font-bold">Añadir medicina</span>
            <span className="text-lg opacity-80">Pulse para agregar nueva</span>
          </div>
        </button>

        <div className="flex flex-col gap-6 mt-4">
          {meds.length === 0 ? (
            <div className="text-center py-20 opacity-30">
              <span className="material-symbols-outlined text-[100px]">pill_off</span>
              <p className="text-2xl font-bold mt-4">No hay medicinas guardadas</p>
            </div>
          ) : (
            meds.map((med) => (
              <article 
                key={med.id} 
                className={`bg-white dark:bg-gray-800 rounded-3xl overflow-hidden shadow-card border-l-[12px] transition-all ${med.status === 'taken' ? 'border-green-500 opacity-60' : 'border-primary'}`}
              >
                <div className="p-6 flex gap-6">
                  <div className="w-24 h-24 shrink-0 rounded-2xl bg-gray-50 dark:bg-gray-900 overflow-hidden border border-gray-100 dark:border-gray-700 flex items-center justify-center text-primary">
                    <span className="material-symbols-outlined text-[64px]">{med.icon || 'pill'}</span>
                  </div>
                  <div className="flex-1 flex flex-col gap-2">
                    <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-xl w-fit font-bold ${med.status === 'taken' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : 'bg-blue-50 text-primary dark:bg-blue-900/30 dark:text-blue-300'}`}>
                      <span className="material-symbols-outlined filled">{med.status === 'taken' ? 'check_circle' : 'schedule'}</span>
                      <span className="text-lg">{med.status === 'taken' ? `Completado` : `Hora: ${med.time}`}</span>
                    </div>
                    <h3 className="text-3xl font-bold text-gray-900 dark:text-white leading-tight">{med.name}</h3>
                    <p className="text-xl text-gray-500 font-medium">{med.dosage}</p>
                  </div>
                  <button 
                    onClick={() => onToggleStatus(med.id)}
                    className={`size-16 rounded-full border-4 flex items-center justify-center transition-all active:scale-90 ${med.status === 'taken' ? 'bg-green-500 border-green-500 text-white' : 'border-gray-200 dark:border-gray-700 text-transparent'}`}
                  >
                    <span className="material-symbols-outlined text-4xl font-black">check</span>
                  </button>
                </div>
              </article>
            ))
          )}
        </div>
      </main>

      <nav className="fixed bottom-0 w-full bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 pb-safe z-50 shadow-lg">
        <div className="flex justify-around items-center h-[80px] max-w-lg mx-auto">
          <button onClick={onBack} className="flex flex-col items-center gap-1 flex-1 text-gray-400 font-medium">
            <span className="material-symbols-outlined text-3xl">home</span>
            <span className="text-sm">Inicio</span>
          </button>
          <button className="flex flex-col items-center gap-1 flex-1 text-primary font-bold">
            <div className="absolute top-0 w-16 h-1.5 bg-primary rounded-b-full"></div>
            <span className="material-symbols-outlined text-3xl filled">medication</span>
            <span className="text-sm">Pastillas</span>
          </button>
          <button className="flex flex-col items-center gap-1 flex-1 text-gray-400 font-medium">
            <span className="material-symbols-outlined text-3xl">calendar_month</span>
            <span className="text-sm">Citas</span>
          </button>
        </div>
      </nav>
    </div>
  );
};

export default MedicationsView;
