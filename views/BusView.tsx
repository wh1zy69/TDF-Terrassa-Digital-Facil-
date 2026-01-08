
import React, { useState, useEffect } from 'react';

interface BusViewProps {
  onBack: () => void;
}

interface BusLine {
  id: string;
  number: string;
  destination: string;
  waitTime: number; // minutes
  color: string;
}

const TERRASSA_LINES: BusLine[] = [
  { id: 'l1', number: 'L1', destination: 'Hospital de Terrassa', waitTime: 4, color: 'bg-red-600' },
  { id: 'l2', number: 'L2', destination: 'Montserrat / Les Fonts', waitTime: 12, color: 'bg-blue-600' },
  { id: 'l3', number: 'L3', destination: 'La Grípia / La Maurina', waitTime: 7, color: 'bg-green-600' },
  { id: 'l4', number: 'L4', destination: 'Can Parellada', waitTime: 2, color: 'bg-orange-600' },
  { id: 'l8', number: 'L8', destination: 'Can Jofresa', waitTime: 15, color: 'bg-purple-600' },
  { id: 'l9', number: 'L9', destination: 'Can Palet', waitTime: 9, color: 'bg-pink-600' },
];

const BusView: React.FC<BusViewProps> = ({ onBack }) => {
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);
  const [locationStatus, setLocationStatus] = useState<'idle' | 'searching' | 'found' | 'error'>('idle');
  const [nearbyStops, setNearbyStops] = useState<string[]>([]);
  const [filteredLines, setFilteredLines] = useState<BusLine[]>(TERRASSA_LINES);

  useEffect(() => {
    const results = TERRASSA_LINES.filter(line => 
      line.number.toLowerCase().includes(search.toLowerCase()) || 
      line.destination.toLowerCase().includes(search.toLowerCase())
    );
    setFilteredLines(results);
  }, [search]);

  const handleUseLocation = () => {
    setLocationStatus('searching');
    setLoading(true);

    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          // Simulación de búsqueda de paradas en Terrassa basadas en la posición real
          setTimeout(() => {
            setNearbyStops(['Rambla d\'Ègara', 'Plaça del Doré', 'Estació del Nord']);
            setLocationStatus('found');
            setLoading(false);
          }, 1500);
        },
        (error) => {
          console.error(error);
          setLocationStatus('error');
          setLoading(false);
        }
      );
    } else {
      setLocationStatus('error');
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-background-light dark:bg-background-dark pb-10 transition-colors">
      <header className="sticky top-0 z-50 bg-white/95 dark:bg-background-dark/95 backdrop-blur-sm border-b border-gray-100 dark:border-gray-800 flex items-center justify-between p-6 h-24">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-accent-red text-white flex items-center justify-center shadow-lg">
            <span className="material-symbols-outlined text-[40px] filled">directions_bus</span>
          </div>
          <div>
            <h2 className="text-2xl font-black tracking-tight text-gray-900 dark:text-white">Autobús Terrassa</h2>
            <p className="text-sm font-bold text-gray-400 uppercase">TMESA - Prototipo</p>
          </div>
        </div>
        <button 
          onClick={onBack}
          className="flex size-14 shrink-0 items-center justify-center rounded-full bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-white active:scale-90 transition-all"
        >
          <span className="material-symbols-outlined text-[40px]">close</span>
        </button>
      </header>

      <main className="flex-1 p-6 max-w-lg mx-auto w-full">
        <section className="mt-4 mb-8">
          <h1 className="text-[42px] font-black text-gray-900 dark:text-white leading-[1.1] tracking-tight">
            ¿A dónde <br/><span className="text-accent-red">quieres ir hoy?</span>
          </h1>
        </section>

        {/* Buscador */}
        <div className="relative mb-10">
          <div className="absolute left-6 top-1/2 -translate-y-1/2 text-accent-red">
            <span className="material-symbols-outlined text-[44px]">search</span>
          </div>
          <input 
            type="text" 
            placeholder="Escribe línea o lugar..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full h-24 pl-20 pr-8 rounded-[2rem] bg-white dark:bg-gray-800 border-4 border-transparent focus:border-accent-red text-2xl font-black shadow-xl outline-none"
          />
        </div>

        {/* Acciones Rápidas */}
        <div className="grid grid-cols-1 gap-4 mb-10">
          <button 
            onClick={handleUseLocation}
            disabled={loading}
            className={`flex items-center p-6 rounded-[2.5rem] shadow-card transition-all active:scale-95 text-left border-4 ${locationStatus === 'found' ? 'bg-green-50 border-green-500' : 'bg-white dark:bg-gray-800 border-transparent'}`}
          >
            <div className={`size-16 rounded-2xl flex items-center justify-center shrink-0 ${loading ? 'animate-spin' : ''} ${locationStatus === 'found' ? 'bg-green-500 text-white' : 'bg-blue-50 dark:bg-blue-900/30 text-blue-600'}`}>
              <span className="material-symbols-outlined text-[40px] filled">{loading ? 'sync' : 'my_location'}</span>
            </div>
            <div className="ml-5 flex-1">
              <h3 className="text-2xl font-black text-gray-900 dark:text-white">
                {locationStatus === 'searching' ? 'Buscando paradas...' : 'Paradas cerca de mí'}
              </h3>
              <p className="text-lg text-gray-500 font-bold">
                {locationStatus === 'found' ? `Cerca de: ${nearbyStops[0]}` : 'Pulsa para usar el GPS'}
              </p>
            </div>
          </button>
        </div>

        {/* Resultados de Líneas */}
        <div className="space-y-6">
          <div className="flex items-center justify-between px-2">
            <h2 className="text-3xl font-black text-gray-800 dark:text-white">Líneas {search ? 'encontradas' : 'frecuentes'}</h2>
            <span className="text-lg font-bold text-gray-400 uppercase tracking-widest">{filteredLines.length}</span>
          </div>

          <div className="flex flex-col gap-5 pb-20">
            {filteredLines.length === 0 ? (
              <div className="text-center py-10 opacity-40">
                <span className="material-symbols-outlined text-[80px]">directions_bus_filled</span>
                <p className="text-2xl font-bold mt-2">No hemos encontrado esa línea</p>
              </div>
            ) : (
              filteredLines.map((line) => (
                <article 
                  key={line.id} 
                  className="bg-white dark:bg-gray-800 rounded-[2.5rem] p-6 shadow-card border-2 border-gray-100 dark:border-gray-700 flex items-center justify-between group active:scale-95 transition-all"
                >
                  <div className="flex items-center gap-6">
                    <div className={`size-20 rounded-2xl ${line.color} text-white flex items-center justify-center text-4xl font-black shadow-lg`}>
                      {line.number}
                    </div>
                    <div className="flex flex-col">
                      <span className="text-sm font-black text-gray-400 uppercase tracking-widest leading-none mb-1">Hacia</span>
                      <h4 className="text-2xl font-black text-gray-900 dark:text-white leading-tight">{line.destination}</h4>
                    </div>
                  </div>

                  <div className="flex flex-col items-end">
                    <div className="flex items-center gap-2 text-green-600 dark:text-green-400 font-black">
                      <span className="text-4xl">{line.waitTime}</span>
                      <span className="text-lg uppercase">min</span>
                    </div>
                    <span className="text-sm font-bold text-gray-400">Próximo bus</span>
                  </div>
                </article>
              ))
            )}
          </div>
        </div>
      </main>

      {/* Info de Servicio */}
      <footer className="fixed bottom-6 left-6 right-6 z-40">
        <div className="max-w-lg mx-auto bg-green-600 text-white p-6 rounded-[2rem] shadow-2xl flex items-center gap-5 border-4 border-white dark:border-gray-700">
          <div className="size-12 rounded-full bg-white/20 flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-white text-[32px] filled">check_circle</span>
          </div>
          <p className="text-xl font-bold leading-tight">
            El servicio de Terrassa funciona con normalidad hoy.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default BusView;
