
import React, { useState, useEffect, useRef } from 'react';
import { GoogleGenAI } from "@google/genai";

interface HelpViewProps {
  onBack: () => void;
}

interface ChatMessage {
  id: string;
  text: string;
  sender: 'user' | 'ai';
}

const HelpView: React.FC<HelpViewProps> = ({ onBack }) => {
  const [mode, setMode] = useState<'menu' | 'chat'>('menu');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [hasEmergency, setHasEmergency] = useState(false);
  const [isCalling, setIsCalling] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping, hasEmergency]);

  const startAssistant = () => {
    setMode('chat');
    setHasEmergency(false);
    setMessages([
      {
        id: '1',
        text: 'Hola abuela. Soy tu ayuda de TDF. Dime qué te pasa con pocas palabras. Te escucho.',
        sender: 'ai'
      }
    ]);
  };

  const detectUrgency = (text: string): boolean => {
    const urgentKeywords = [
      'dolor', 'caida', 'caída', 'emergencia', 'urgencia', 'ambulancia', 'sangre', 'socorro', 
      'ayuda', 'mal', 'pecho', 'respirar', 'mareo', 'desmayo', 'pastilla', 'cancer', 'cáncer',
      'enfermedad', 'grave', 'miedo', 'sola', 'solo', 'triste', 'hospital', 'médico'
    ];
    return urgentKeywords.some(keyword => text.toLowerCase().includes(keyword));
  };

  const handleCallAgent = () => {
    setIsCalling(true);
  };

  const handleSendMessage = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!inputText.trim() || isTyping) return;

    const rawInput = inputText;
    const isUrgentInput = detectUrgency(rawInput);
    
    if (isUrgentInput) {
      setHasEmergency(true);
    }

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      text: rawInput,
      sender: 'user'
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    setIsTyping(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: [...messages.map(m => m.text), rawInput].join('\n'),
        config: {
          systemInstruction: "Eres el asistente de TDF para personas muy mayores. Responde SIEMPRE con menos de 10 palabras. Sé muy cariñoso, como un nieto. Si el usuario te cuenta algo triste, grave o de salud, dile solo: 'Lo siento mucho, abuela. Pulsa el botón de llamar'. No des consejos médicos, solo cariño y la opción de llamar.",
          temperature: 0.3,
        },
      });

      const aiText = response.text || "No llores, abuela. Pulsa el botón de llamar.";
      
      setMessages(prev => [...prev, {
        id: (Date.now() + 1).toString(),
        text: aiText,
        sender: 'ai'
      }]);
    } catch (error) {
      setMessages(prev => [...prev, {
        id: (Date.now() + 1).toString(),
        text: "Pulsa el botón rojo, abuela. Te ayudaremos.",
        sender: 'ai'
      }]);
    } finally {
      setIsTyping(false);
    }
  };

  if (mode === 'chat') {
    return (
      <div className="flex h-screen w-full flex-col bg-background-light dark:bg-background-dark overflow-hidden relative">
        {/* Simulation Overlay */}
        {isCalling && (
          <div className="fixed inset-0 z-[100] bg-red-600 flex flex-col items-center justify-center text-white animate-fade-in p-6 text-center">
            <div className="size-48 bg-white text-red-600 rounded-full flex items-center justify-center animate-pulse mb-8 shadow-2xl">
              <span className="material-symbols-outlined text-[100px] filled">medical_services</span>
            </div>
            <h2 className="text-5xl font-black mb-4">Contactando Ayuda...</h2>
            <p className="text-2xl text-white/90 mb-10 font-bold">Servicios de Emergencia</p>
            
            <div className="bg-black/20 border-4 border-white/50 p-6 rounded-3xl mb-12 max-w-sm">
              <div className="flex items-center justify-center gap-2 mb-2">
                  <span className="material-symbols-outlined text-white text-3xl">info</span>
                  <p className="text-2xl font-black text-white uppercase">Prototipo</p>
              </div>
              <p className="text-lg font-bold">Simulación de llamada de emergencia. No es real.</p>
            </div>

            <button 
              onClick={() => setIsCalling(false)}
              className="w-full max-w-xs bg-white text-red-600 h-24 rounded-full text-3xl font-black shadow-xl flex items-center justify-center gap-3 active:scale-95 transition-all"
            >
              <span className="material-symbols-outlined text-4xl filled">close</span>
              CANCELAR
            </button>
          </div>
        )}

        <header className="shrink-0 bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800 p-4 flex items-center justify-between gap-4 h-24 shadow-sm z-10">
          <button 
            onClick={() => setMode('menu')}
            className="flex size-14 shrink-0 items-center justify-center rounded-full bg-gray-100 dark:bg-gray-800 text-primary active:scale-90"
          >
            <span className="material-symbols-outlined text-[36px]">arrow_back</span>
          </button>
          <div className="flex-1 text-center">
             <h2 className="text-2xl font-black dark:text-white">Asistente TDF</h2>
             <span className="text-sm font-bold text-green-500">Te estamos escuchando</span>
          </div>
          <div className="size-14"></div>
        </header>

        <main 
          ref={scrollRef}
          className="flex-1 overflow-y-auto p-6 space-y-6 no-scrollbar pb-10"
        >
          {messages.map((msg) => (
            <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[90%] p-6 rounded-[2.5rem] text-[26px] font-bold leading-tight shadow-sm ${
                msg.sender === 'user' 
                  ? 'bg-primary text-white rounded-br-none' 
                  : 'bg-white dark:bg-gray-800 text-gray-900 dark:text-white border-2 border-gray-100 dark:border-gray-700 rounded-bl-none'
              }`}>
                {msg.text}
              </div>
            </div>
          ))}

          {hasEmergency && (
            <div className="p-2 animate-fade-in">
              <div className="bg-red-600 p-8 rounded-[3rem] flex flex-col items-center gap-6 shadow-2xl border-4 border-white">
                 <span className="material-symbols-outlined text-[100px] text-white animate-pulse filled">call</span>
                 <p className="text-4xl font-black text-white text-center leading-none">
                   ¡PULSA AQUÍ PARA AYUDA!
                 </p>
                 <button 
                   onClick={handleCallAgent}
                   className="w-full bg-white text-red-600 p-8 rounded-[2rem] text-3xl font-black uppercase shadow-xl active:scale-95 transition-all"
                 >
                   LLAMAR AHORA
                 </button>
                 <p className="text-white text-xl font-bold opacity-90">Hablamos contigo al momento.</p>
              </div>
            </div>
          )}

          {isTyping && (
            <div className="flex justify-start">
              <div className="bg-white dark:bg-gray-800 p-6 rounded-[2.5rem] flex gap-2">
                <div className="w-3 h-3 bg-primary rounded-full animate-bounce"></div>
                <div className="w-3 h-3 bg-primary rounded-full animate-bounce [animation-delay:0.2s]"></div>
                <div className="w-3 h-3 bg-primary rounded-full animate-bounce [animation-delay:0.4s]"></div>
              </div>
            </div>
          )}
        </main>

        <footer className="shrink-0 bg-white dark:bg-gray-900 p-4 pb-12 border-t border-gray-100 dark:border-gray-800">
          {!hasEmergency ? (
            <form onSubmit={handleSendMessage} className="max-w-xl mx-auto flex gap-4">
              <input 
                type="text" 
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Dime qué te pasa..."
                className="flex-1 h-24 rounded-[2rem] bg-gray-100 dark:bg-gray-800 border-4 border-transparent focus:border-primary px-8 text-3xl font-bold"
              />
              <button 
                type="submit"
                disabled={!inputText.trim() || isTyping}
                className="size-24 rounded-[2rem] bg-primary text-white flex items-center justify-center shadow-lg active:scale-95 disabled:opacity-30"
              >
                <span className="material-symbols-outlined text-[56px] filled">send</span>
              </button>
            </form>
          ) : (
            <div className="max-w-xl mx-auto text-center">
               <button 
                 onClick={() => setHasEmergency(false)}
                 className="text-2xl text-gray-400 font-bold underline p-4"
               >
                 No necesito ayuda, quiero escribir
               </button>
            </div>
          )}
        </footer>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-background-light dark:bg-background-dark pb-10">
      <header className="sticky top-0 z-50 bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800 flex items-center justify-between p-6 h-20">
        <button 
          onClick={onBack}
          className="flex size-14 shrink-0 items-center justify-center rounded-full bg-gray-100 dark:bg-gray-800"
        >
          <span className="material-symbols-outlined text-[40px] text-primary">arrow_back</span>
        </button>
        <h1 className="text-2xl font-extrabold text-gray-900 dark:text-white">Necesita Ayuda</h1>
        <div className="size-14"></div>
      </header>

      <main className="flex-1 p-6 max-w-lg mx-auto w-full">
        <div className="mt-8 mb-10">
          <h2 className="text-[44px] font-extrabold text-gray-900 dark:text-white leading-[1.1] tracking-tight">
            ¿Cómo podemos <br/><span className="text-primary">ayudarte hoy?</span>
          </h2>
        </div>

        <div className="flex flex-col gap-8">
          <button 
            onClick={startAssistant}
            className="group relative w-full bg-white dark:bg-gray-800 rounded-[2.5rem] p-10 shadow-xl border-4 border-primary text-left active:scale-95 transition-all"
          >
            <div className="flex items-center justify-between gap-6">
              <div className="flex flex-col flex-1">
                <span className="text-4xl font-extrabold text-primary">Chat de Soporte</span>
                <span className="text-2xl text-gray-500 font-bold mt-2">Cuéntame qué te pasa</span>
              </div>
              <div className="size-24 rounded-full bg-primary text-white flex items-center justify-center shrink-0 shadow-lg">
                <span className="material-symbols-outlined text-[56px] filled">smart_toy</span>
              </div>
            </div>
          </button>

          <button className="w-full bg-white dark:bg-gray-800 rounded-[2.5rem] p-8 shadow-card border-4 border-transparent text-left opacity-70">
            <div className="flex items-center justify-between gap-6">
              <span className="text-3xl font-extrabold text-gray-900 dark:text-white">Preguntas comunes</span>
              <span className="material-symbols-outlined text-[48px] text-gray-300">quiz</span>
            </div>
          </button>

          <button className="w-full bg-white dark:bg-gray-800 rounded-[2.5rem] p-8 shadow-card border-4 border-transparent text-left opacity-70">
            <div className="flex items-center justify-between gap-6">
              <span className="text-3xl font-extrabold text-gray-900 dark:text-white">Guía de uso</span>
              <span className="material-symbols-outlined text-[48px] text-gray-300">menu_book</span>
            </div>
          </button>
        </div>

        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-4 px-8 py-4 bg-gray-100 dark:bg-gray-800 rounded-full text-gray-600 font-extrabold text-lg">
            <span className="material-symbols-outlined">info</span>
            Atención en Terrassa: 9:00 a 18:00
          </div>
        </div>
      </main>
    </div>
  );
};

export default HelpView;
