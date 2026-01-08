
import React, { useState } from 'react';
import { AppView } from '../types';

interface MedicalAppointmentViewProps {
  view: 'medical_step1' | 'medical_step2' | 'medical_step3';
  onNavigate: (view: AppView) => void;
}

const MedicalAppointmentView: React.FC<MedicalAppointmentViewProps> = ({ view, onNavigate }) => {
  const [showSuccess, setShowSuccess] = useState(false);

  const steps = [
    { id: 'medical_step1', title: 'Preparación', step: 1 },
    { id: 'medical_step2', title: 'Tipo de visita', step: 2 },
    { id: 'medical_step3', title: 'Confirmación', step: 3 },
  ];

  const currentStep = steps.find(s => s.id === view) || steps[0];

  if (showSuccess) {
    return (
      <div className="fixed inset-0 z-[200] bg-white dark:bg-background-dark flex flex-col items-center justify-center p-8 animate-fade-in">
        <div className="w-full max-w-md flex flex-col items-center text-center gap-8">
          <div className="size-48 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center text-green-600 dark:text-green-400 shadow-xl animate-bounce">
            <span className="material-symbols-outlined text-[120px] filled">check_circle</span>
          </div>
          
          <div className="space-y-4">
            <h2 className="text-5xl font-black text-gray-900 dark:text-white leading-tight">
              ¡Cita pedida correctamente!
            </h2>
            <p className="text-2xl text-gray-500 font-medium">
              Su médico le espera en el CAP Terrassa Nord el jueves a las 10:30h.
            </p>
          </div>

          <div className="w-full p-6 bg-blue-50 dark:bg-gray-800 rounded-3xl border-2 border-blue-100 dark:border-gray-700 text-left">
            <div className="flex items-center gap-4 mb-2">
              <span className="material-symbols-outlined text-primary">notifications_active</span>
              <span className="text-lg font-bold text-primary uppercase">Recordatorio</span>
            </div>
            <p className="text-xl text-gray-700 dark:text-gray-300 font-medium">
              Le enviaremos un mensaje al móvil un día antes de la cita.
            </p>
          </div>

          <button 
            onClick={() => onNavigate('home')}
            className="w-full h-24 bg-primary text-white text-3xl font-black rounded-3xl shadow-glow active:scale-95 transition-all flex items-center justify-center gap-4 mt-8"
          >
            <span className="material-symbols-outlined text-4xl">home</span>
            VOLVER AL INICIO
          </button>
        </div>
      </div>
    );
  }

  const renderContent = () => {
    switch (view) {
      case 'medical_step1':
        return (
          <div className="flex flex-col gap-8 animate-fade-in">
            <h2 className="text-4xl font-extrabold text-center text-gray-900 dark:text-white leading-tight">Prepare su tarjeta sanitaria</h2>
            <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-card p-4 overflow-hidden border border-gray-100 dark:border-gray-700">
              <div className="relative aspect-[16/10] bg-blue-50 dark:bg-gray-900 rounded-2xl overflow-hidden mb-6 group">
                <div 
                  className="absolute inset-0 bg-cover bg-center" 
                  style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1576091160550-2173bdb999ef?q=80&w=600")', opacity: 0.3 }}
                ></div>
                <div className="absolute inset-0 flex items-center justify-center p-8">
                  <div className="w-full h-full border-4 border-dashed border-primary/50 rounded-2xl flex items-center justify-center bg-white/40 backdrop-blur-sm">
                    <span className="material-symbols-outlined text-[80px] text-primary/40">credit_card</span>
                  </div>
                </div>
                <div className="absolute bottom-4 left-4 right-4 bg-white/95 dark:bg-black/80 backdrop-blur-sm p-4 rounded-xl border border-white/50 shadow-md">
                  <p className="text-lg font-extrabold text-primary dark:text-blue-300 flex items-center gap-3">
                    <span className="material-symbols-outlined text-[32px]">visibility</span>
                    Busque el código CIP al dorso
                  </p>
                </div>
              </div>
              <div className="p-4 space-y-8">
                <p className="text-2xl text-gray-900 dark:text-white font-medium leading-relaxed">
                  Para pedir cita, necesitamos el código que aparece en el reverso de su tarjeta.
                </p>
                <button className="flex w-full items-center justify-between p-6 bg-primary/10 dark:bg-white/5 hover:bg-primary/20 rounded-2xl transition-all group">
                  <div className="flex items-center gap-5">
                    <div className="bg-primary text-white p-4 rounded-full shadow-md group-hover:scale-110 transition-transform">
                      <span className="material-symbols-outlined text-[32px] filled">volume_up</span>
                    </div>
                    <div className="text-left">
                      <span className="block text-2xl font-extrabold text-primary dark:text-white">Escuchar instrucciones</span>
                      <span className="block text-lg text-gray-500">Pulse para oír el texto</span>
                    </div>
                  </div>
                  <span className="material-symbols-outlined text-primary/40 text-[40px]">play_circle</span>
                </button>
              </div>
            </div>
          </div>
        );
      case 'medical_step2':
        return (
          <div className="flex flex-col gap-8 animate-fade-in text-center">
            <h2 className="text-4xl font-extrabold text-gray-900 dark:text-white leading-tight">¿Cómo quiere la visita?</h2>
            <p className="text-2xl text-gray-500 font-medium -mt-4">Seleccione una de las dos opciones.</p>
            <div className="flex flex-col gap-6 mt-4">
              {['Presencial', 'Telefónica'].map((type) => (
                <button 
                  key={type}
                  onClick={() => onNavigate('medical_step3')}
                  className="group relative flex items-center justify-between p-8 rounded-3xl bg-white dark:bg-gray-800 shadow-card border-4 border-transparent hover:border-primary active:scale-95 transition-all text-left"
                >
                  <div className="flex items-center gap-8">
                    <div className={`size-20 rounded-full flex items-center justify-center shrink-0 ${type === 'Presencial' ? 'bg-blue-100 text-primary dark:bg-blue-900/30 dark:text-blue-300' : 'bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400'}`}>
                      <span className="material-symbols-outlined text-[48px]">{type === 'Presencial' ? 'medical_services' : 'phone_in_talk'}</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-3xl font-extrabold text-gray-900 dark:text-white group-hover:text-primary">{type}</span>
                      <span className="text-xl text-gray-500 font-medium mt-1">{type === 'Presencial' ? 'Ir al CAP' : 'El médico le llama'}</span>
                    </div>
                  </div>
                  <div className="size-10 rounded-full border-4 border-gray-200 dark:border-gray-700 flex items-center justify-center group-hover:bg-primary group-hover:border-primary transition-all">
                    <span className="material-symbols-outlined text-white text-3xl opacity-0 group-hover:opacity-100 font-bold">check</span>
                  </div>
                </button>
              ))}
            </div>
            <button className="flex items-center gap-4 px-8 py-5 bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white rounded-full mx-auto w-full justify-center mt-6 border-2 border-gray-200 dark:border-gray-700 active:scale-95 transition-all">
              <span className="material-symbols-outlined text-primary text-[36px]">volume_up</span>
              <span className="text-2xl font-bold">Escuchar instrucciones</span>
            </button>
          </div>
        );
      case 'medical_step3':
        return (
          <div className="flex flex-col gap-8 animate-fade-in">
            <div className="flex items-start justify-between gap-6">
              <h2 className="text-4xl font-extrabold text-gray-900 dark:text-white leading-tight">Confirmar<br/>su Cita</h2>
              <button className="flex flex-col items-center justify-center shrink-0 bg-primary/10 text-primary rounded-3xl p-4 w-24 h-24 border-4 border-transparent active:scale-90 transition-all">
                <span className="material-symbols-outlined text-[40px] mb-1">volume_up</span>
                <span className="text-sm font-bold uppercase">Oír</span>
              </button>
            </div>
            <p className="text-2xl text-gray-500 font-medium">Revise que los datos sean correctos antes de confirmar.</p>
            
            <div className="bg-white dark:bg-gray-800 rounded-[3rem] overflow-hidden shadow-card border-t-[12px] border-primary">
              <div className="w-full h-36 bg-gray-200 dark:bg-gray-900 relative">
                <div 
                  className="absolute inset-0 bg-cover bg-center opacity-70" 
                  style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?q=80&w=600")' }}
                ></div>
                <div className="absolute inset-0 bg-gradient-to-t from-white dark:from-gray-800 to-transparent"></div>
                <div className="absolute bottom-4 left-6 flex items-center gap-3">
                  <span className="bg-primary text-white p-2 rounded-full shadow-md material-symbols-outlined text-2xl">location_on</span>
                  <span className="font-extrabold text-2xl text-gray-900 dark:text-white bg-white/80 dark:bg-gray-800/80 px-4 py-1.5 rounded-full backdrop-blur-sm shadow-sm border border-white/50">CAP Terrassa Nord</span>
                </div>
              </div>
              <div className="p-8 pt-4 flex flex-col gap-8">
                <div className="flex items-start gap-6">
                  <div className="w-16 h-16 rounded-full bg-blue-50 dark:bg-blue-900/30 text-primary flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[40px]">stethoscope</span>
                  </div>
                  <div>
                    <span className="text-sm font-bold text-gray-400 uppercase tracking-widest">Especialidad</span>
                    <h4 className="text-3xl font-extrabold text-gray-900 dark:text-white">Medicina General</h4>
                    <span className="text-xl text-gray-500">Dr. García</span>
                  </div>
                </div>
                <hr className="border-dashed border-gray-200 dark:border-gray-700" />
                <div className="flex items-start gap-6">
                  <div className="w-16 h-16 rounded-full bg-blue-50 dark:bg-blue-900/30 text-primary flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[40px]">calendar_month</span>
                  </div>
                  <div>
                    <span className="text-sm font-bold text-gray-400 uppercase tracking-widest">Fecha</span>
                    <h4 className="text-3xl font-extrabold text-gray-900 dark:text-white">Jueves, 24 Octubre</h4>
                  </div>
                </div>
                <hr className="border-dashed border-gray-200 dark:border-gray-700" />
                <div className="flex items-start gap-6">
                  <div className="w-16 h-16 rounded-full bg-purple-50 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[40px]">schedule</span>
                  </div>
                  <div>
                    <span className="text-sm font-bold text-gray-400 uppercase tracking-widest">Hora</span>
                    <h4 className="text-3xl font-extrabold text-gray-900 dark:text-white">10:30 <span className="text-lg font-medium text-gray-400 uppercase">AM</span></h4>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      default: return null;
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-background-light dark:bg-background-dark">
      <header className="sticky top-0 z-50 bg-white dark:bg-gray-900 p-6 pt-10 border-b border-gray-100 dark:border-gray-800 shadow-sm transition-colors">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-extrabold text-primary dark:text-white tracking-tight">Pedir Cita Médica</h1>
          <div className="bg-primary/10 p-3 rounded-full">
            <span className="material-symbols-outlined text-primary text-[40px]">medical_services</span>
          </div>
        </div>
        <div className="flex flex-col gap-3">
          <div className="flex justify-between items-baseline">
            <p className="text-xl font-bold text-gray-900 dark:text-white">Paso {currentStep.step} de 3</p>
            <span className="text-sm font-bold text-gray-400 uppercase tracking-widest">{currentStep.title}</span>
          </div>
          <div className="h-4 w-full bg-blue-50 dark:bg-gray-800 rounded-full overflow-hidden">
            <div className="h-full bg-primary transition-all duration-700 ease-out rounded-full shadow-glow" style={{ width: `${(currentStep.step / 3) * 100}%` }}></div>
          </div>
        </div>
      </header>

      <main className="flex-1 p-6 pb-40 max-w-lg mx-auto w-full">
        {renderContent()}
      </main>

      <footer className="fixed bottom-0 left-0 w-full bg-white/95 dark:bg-gray-900/95 backdrop-blur-lg border-t border-gray-100 dark:border-gray-800 p-6 pb-10 z-40">
        <div className="max-w-lg mx-auto flex gap-4 h-20">
          <button 
            onClick={() => {
              if (currentStep.step === 1) onNavigate('home');
              else if (currentStep.step === 2) onNavigate('medical_step1');
              else onNavigate('medical_step2');
            }}
            className="flex-[1] flex flex-col items-center justify-center gap-1 rounded-2xl bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white border-2 border-gray-200 dark:border-gray-700 active:scale-95 transition-all"
          >
            <span className="material-symbols-outlined text-3xl">arrow_back</span>
            <span className="text-xs font-bold uppercase">Atrás</span>
          </button>
          <button 
            onClick={() => onNavigate('home')}
            className="flex-[1] flex flex-col items-center justify-center gap-1 rounded-2xl bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white border-2 border-gray-200 dark:border-gray-700 active:scale-95 transition-all"
          >
            <span className="material-symbols-outlined text-3xl">grid_view</span>
            <span className="text-xs font-bold uppercase">Menú</span>
          </button>
          <button 
            onClick={() => {
              if (currentStep.step === 1) onNavigate('medical_step2');
              else if (currentStep.step === 2) onNavigate('medical_step3');
              else setShowSuccess(true);
            }}
            className="flex-[3] flex items-center justify-center gap-4 rounded-2xl bg-primary text-white text-2xl font-bold shadow-glow active:scale-95 transition-all"
          >
            <span>{currentStep.step === 3 ? 'Confirmar' : 'Siguiente'}</span>
            <span className="material-symbols-outlined text-3xl">{currentStep.step === 3 ? 'check_circle' : 'arrow_forward'}</span>
          </button>
        </div>
      </footer>
    </div>
  );
};

export default MedicalAppointmentView;
