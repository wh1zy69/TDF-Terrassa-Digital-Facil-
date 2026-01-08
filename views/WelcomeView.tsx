
import React from 'react';

interface WelcomeViewProps {
  onStart: () => void;
}

const WelcomeView: React.FC<WelcomeViewProps> = ({ onStart }) => {
  return (
    <div className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden">
      <header className="w-full pt-12 px-6 flex flex-col items-center justify-center animate-fade-in z-10">
        <div className="flex items-center gap-2 opacity-70 mb-4">
          <span className="material-symbols-outlined text-primary text-[24px]">location_on</span>
          <span className="text-sm font-semibold tracking-widest uppercase text-gray-500 dark:text-gray-400">Terrassa</span>
        </div>
        <div className="relative w-20 h-20 flex items-center justify-center bg-white dark:bg-gray-800 rounded-3xl shadow-glow mb-2 border-2 border-primary/20">
          <span className="text-primary font-black text-3xl tracking-tighter">TDF</span>
        </div>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center px-6 w-full max-w-md mx-auto z-10">
        <div className="w-full aspect-square max-h-[300px] mb-8 rounded-full bg-gradient-to-b from-primary/10 to-transparent flex items-center justify-center relative overflow-hidden">
          <div className="absolute w-[85%] h-[85%] bg-white dark:bg-gray-800 rounded-full shadow-soft flex items-center justify-center">
            <div 
              className="w-full h-full rounded-full bg-center bg-cover opacity-95" 
              style={{ backgroundImage: 'url("https://img.freepik.com/fotos-premium/hombre-mayor-barbudo-feliz-que-sostiene-mensaje-escritura-telefono-movil-personas-mayores-adictas_465191-3666.jpg")' }}
            ></div>
          </div>
          <div className="absolute bottom-4 right-8 bg-white dark:bg-gray-700 p-3 rounded-xl shadow-lg flex items-center gap-2 border border-gray-100 dark:border-gray-600">
            <span className="material-symbols-outlined text-green-600 text-2xl">verified_user</span>
            <span className="text-xs font-bold text-gray-600 dark:text-gray-200">Seguro y fácil</span>
          </div>
        </div>

        <div className="flex flex-col gap-3 text-center w-full">
          <h1 className="text-slate-900 dark:text-white tracking-tight text-[42px] font-black leading-[1.1] pt-2">
            <span className="text-primary">TDF</span><br/>
            <span className="text-3xl">Terrassa Digital Fàcil</span>
          </h1>
          <p className="text-slate-600 dark:text-gray-300 text-xl font-medium leading-relaxed pt-2 px-4">
            Su guía sencilla para usar la tecnología con confianza.
            <span className="block mt-2 text-lg opacity-80 font-normal">Aprenda a usar su móvil paso a paso.</span>
          </p>
        </div>
      </main>

      <footer className="w-full px-6 pt-6 pb-12 safe-area-bottom z-20">
        <div className="max-w-md mx-auto w-full flex flex-col gap-4">
          <button 
            onClick={onStart}
            className="relative w-full cursor-pointer flex items-center justify-center overflow-hidden rounded-2xl h-20 bg-primary text-white shadow-glow hover:bg-[#257094] transition-all duration-200 active:scale-95 group"
          >
            <span className="text-2xl font-bold tracking-[0.02em] mr-2">COMENZAR</span>
            <span className="material-symbols-outlined text-[32px] group-hover:translate-x-1 transition-transform">arrow_forward</span>
          </button>
          <div className="flex items-center justify-center gap-2 text-gray-400 dark:text-gray-500 pb-2">
            <span className="material-symbols-outlined text-[18px]">gpp_good</span>
            <span className="text-sm font-medium">TDF: Aplicación oficial verificada</span>
          </div>
        </div>
      </footer>
      
      <div className="absolute top-0 left-0 w-full h-[40vh] bg-gradient-to-b from-primary/5 to-transparent -z-0 pointer-events-none"></div>
    </div>
  );
};

export default WelcomeView;
