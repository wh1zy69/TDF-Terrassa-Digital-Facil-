
import React, { useState } from 'react';

interface SecurityViewProps {
  onBack: () => void;
}

const SecurityView: React.FC<SecurityViewProps> = ({ onBack }) => {
  const [scanning, setScanning] = useState(false);
  const [safe, setSafe] = useState(false);

  const handleScan = () => {
    setScanning(true);
    setTimeout(() => {
      setScanning(false);
      setSafe(true);
    }, 2000);
  };

  return (
    <div className="flex min-h-screen flex-col bg-background-light dark:bg-background-dark pb-10">
      <header className="sticky top-0 z-50 bg-white/95 dark:bg-background-dark/95 backdrop-blur-sm border-b border-gray-100 dark:border-gray-800 flex items-center justify-between p-6 h-24">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-orange-500 text-white flex items-center justify-center shadow-lg">
            <span className="material-symbols-outlined text-[40px] filled">shield_lock</span>
          </div>
          <div>
            <h2 className="text-2xl font-black tracking-tight text-gray-900 dark:text-white">Seguretat</h2>
            <p className="text-sm font-bold text-gray-400 uppercase">Protección Digital</p>
          </div>
        </div>
        <button 
          onClick={onBack}
          className="flex size-14 shrink-0 items-center justify-center rounded-full bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-white active:scale-90 transition-all"
        >
          <span className="material-symbols-outlined text-[40px]">close</span>
        </button>
      </header>

      <main className="flex-1 p-6 max-w-lg mx-auto w-full flex flex-col gap-8">
        
        {/* Estado de Seguridad */}
        <div className={`relative overflow-hidden rounded-[2.5rem] p-8 text-center transition-all duration-500 ${safe ? 'bg-green-600' : 'bg-white dark:bg-gray-800 shadow-card border-4 border-orange-100 dark:border-orange-900'}`}>
           {!safe ? (
             <>
               <div className="mb-6 flex justify-center">
                 <div className={`size-32 rounded-full bg-orange-100 text-orange-500 flex items-center justify-center ${scanning ? 'animate-ping' : ''}`}>
                    <span className="material-symbols-outlined text-[64px] filled">security_update_warning</span>
                 </div>
               </div>
               <h3 className="text-3xl font-black text-gray-900 dark:text-white mb-2">
                 {scanning ? 'Analizando...' : '¿Está seguro mi móvil?'}
               </h3>
               {scanning && <p className="text-sm text-orange-500 font-bold mt-2 uppercase">(Simulación de Prototipo)</p>}
               <p className="text-xl text-gray-500 font-medium mb-8 mt-2">
                 {scanning ? 'Comprobando amenazas...' : 'Pulse el botón para revisar si todo está bien.'}
               </p>
               {!scanning && (
                 <button 
                   onClick={handleScan}
                   className="w-full bg-orange-500 text-white py-4 px-8 rounded-2xl text-2xl font-black shadow-lg shadow-orange-500/30 active:scale-95 transition-all"
                 >
                   ANALIZAR AHORA
                 </button>
               )}
             </>
           ) : (
             <div className="animate-fade-in py-4">
               <div className="mb-6 flex justify-center">
                 <div className="size-32 rounded-full bg-white/20 text-white flex items-center justify-center border-4 border-white animate-bounce">
                    <span className="material-symbols-outlined text-[80px] filled">check_circle</span>
                 </div>
               </div>
               <h3 className="text-4xl font-black text-white mb-2">¡Todo Seguro!</h3>
               <p className="text-xl text-white/90 font-medium">No se han encontrado problemas en su teléfono.</p>
               <div className="mt-4 bg-white/20 text-white px-4 py-1 rounded-full text-xs font-bold inline-block">
                 SIMULACIÓN
               </div>
             </div>
           )}
        </div>

        <section>
          <h3 className="text-2xl font-black text-gray-900 dark:text-white mb-4 px-2">Consejos Importantes</h3>
          <div className="flex flex-col gap-4">
            <div className="bg-red-50 dark:bg-red-900/20 p-6 rounded-[2rem] border-2 border-red-100 dark:border-red-900/50 flex gap-4">
               <span className="material-symbols-outlined text-4xl text-red-500 shrink-0">sms_failed</span>
               <div>
                 <h4 className="text-xl font-black text-gray-900 dark:text-white">Cuidado con los SMS</h4>
                 <p className="text-lg text-gray-600 dark:text-gray-300 leading-snug">Si recibe un mensaje del banco pidiendo claves, <strong className="text-red-600 dark:text-red-400">es mentira</strong>. Bórrelo.</p>
               </div>
            </div>

            <div className="bg-blue-50 dark:bg-blue-900/20 p-6 rounded-[2rem] border-2 border-blue-100 dark:border-blue-900/50 flex gap-4">
               <span className="material-symbols-outlined text-4xl text-blue-500 shrink-0">password</span>
               <div>
                 <h4 className="text-xl font-black text-gray-900 dark:text-white">Sus Contraseñas</h4>
                 <p className="text-lg text-gray-600 dark:text-gray-300 leading-snug">No se las diga a nadie por teléfono, ni siquiera si dicen ser del Ayuntamiento.</p>
               </div>
            </div>
          </div>
        </section>

      </main>
    </div>
  );
};

export default SecurityView;
