
import React, { useState } from 'react';
import { Medication } from '../types';

interface AddMedicationViewProps {
  onSave: (med: Omit<Medication, 'id' | 'userId' | 'status'>) => void;
  onBack: () => void;
}

const AddMedicationView: React.FC<AddMedicationViewProps> = ({ onSave, onBack }) => {
  const [name, setName] = useState('');
  const [dosage, setDosage] = useState('');
  const [time, setTime] = useState('');
  const [icon, setIcon] = useState('pill');

  const icons = [
    { id: 'pill', label: 'Pastilla' },
    { id: 'vaccines', label: 'Inyección' },
    { id: 'medication', label: 'Jarabe' },
    { id: 'medical_services', label: 'Otro' }
  ];

  const handleSave = () => {
    if (!name || !dosage || !time) {
      alert('Por favor, rellene todos los campos con letras grandes.');
      return;
    }
    onSave({ name, dosage, time, icon });
  };

  return (
    <div className="flex min-h-screen flex-col bg-background-light dark:bg-background-dark pb-32 transition-colors">
      <header className="sticky top-0 z-50 bg-white dark:bg-gray-900 p-6 border-b border-gray-100 dark:border-gray-800 flex items-center h-24">
        <button onClick={onBack} className="size-16 flex items-center justify-center rounded-full bg-gray-100 dark:bg-gray-800 active:scale-90">
          <span className="material-symbols-outlined text-[48px] text-primary">arrow_back</span>
        </button>
        <h2 className="text-3xl font-black text-gray-900 dark:text-white flex-1 text-center pr-16">Nueva Medicina</h2>
      </header>

      <main className="flex-1 p-8 max-w-lg mx-auto w-full flex flex-col gap-10">
        <div className="flex flex-col gap-3">
          <label className="text-2xl font-black text-gray-900 dark:text-white">¿Cómo se llama la medicina?</label>
          <input 
            className="h-24 w-full bg-white dark:bg-gray-800 border-4 border-gray-100 dark:border-gray-700 rounded-3xl px-8 text-3xl font-bold focus:border-primary focus:ring-8 focus:ring-primary/10 transition-all outline-none"
            placeholder="Ej: Ibuprofeno"
            value={name}
            onChange={e => setName(e.target.value)}
          />
        </div>

        <div className="flex flex-col gap-3">
          <label className="text-2xl font-black text-gray-900 dark:text-white">¿Cuánta cantidad toma?</label>
          <input 
            className="h-24 w-full bg-white dark:bg-gray-800 border-4 border-gray-100 dark:border-gray-700 rounded-3xl px-8 text-3xl font-bold focus:border-primary focus:ring-8 focus:ring-primary/10 transition-all outline-none"
            placeholder="Ej: 1 pastilla"
            value={dosage}
            onChange={e => setDosage(e.target.value)}
          />
        </div>

        <div className="flex flex-col gap-3">
          <label className="text-2xl font-black text-gray-900 dark:text-white">¿A qué hora la toma?</label>
          <input 
            type="time"
            className="h-24 w-full bg-white dark:bg-gray-800 border-4 border-gray-100 dark:border-gray-700 rounded-3xl px-8 text-4xl font-black focus:border-primary focus:ring-8 focus:ring-primary/10 transition-all outline-none appearance-none"
            value={time}
            onChange={e => setTime(e.target.value)}
          />
        </div>

        <div className="flex flex-col gap-3">
          <label className="text-2xl font-black text-gray-900 dark:text-white">Elija un dibujo</label>
          <div className="grid grid-cols-4 gap-4">
            {icons.map(ic => (
              <button 
                key={ic.id}
                onClick={() => setIcon(ic.id)}
                className={`flex flex-col items-center justify-center p-4 rounded-3xl border-4 transition-all ${icon === ic.id ? 'bg-primary/10 border-primary text-primary' : 'bg-white dark:bg-gray-800 border-gray-100 dark:border-gray-700 text-gray-400'}`}
              >
                <span className="material-symbols-outlined text-4xl mb-1">{ic.id}</span>
                <span className="text-xs font-bold uppercase">{ic.label}</span>
              </button>
            ))}
          </div>
        </div>
      </main>

      <div className="fixed bottom-0 left-0 right-0 p-8 bg-white/95 dark:bg-gray-900/95 backdrop-blur-lg border-t border-gray-100 dark:border-gray-800 z-50">
        <div className="max-w-lg mx-auto">
          <button 
            onClick={handleSave}
            className="w-full h-24 bg-primary text-white text-3xl font-black rounded-3xl shadow-glow active:scale-95 transition-all flex items-center justify-center gap-4"
          >
            <span className="material-symbols-outlined text-[48px] filled">check_circle</span>
            GUARDAR MEDICINA
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddMedicationView;
