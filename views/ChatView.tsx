
import React, { useState, useEffect, useRef } from 'react';
import { Message } from '../types';

interface ChatViewProps {
  onBack: () => void;
}

// Sound assets
const SOUND_SENT = "https://assets.mixkit.co/active_storage/sfx/2354/2354-preview.mp3";
const SOUND_RECEIVED = "https://assets.mixkit.co/active_storage/sfx/2359/2359-preview.mp3";
const SOUND_CALLING = "https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3";

// Extend window interface for SpeechRecognition
declare global {
  interface Window {
    webkitSpeechRecognition: any;
    SpeechRecognition: any;
  }
}

const ChatView: React.FC<ChatViewProps> = ({ onBack }) => {
  const [inputText, setInputText] = useState('');
  const [isCalling, setIsCalling] = useState(false);
  const [callStatus, setCallStatus] = useState<'ringing' | 'connected'>('ringing');
  const [isListening, setIsListening] = useState(false);
  const [callTimer, setCallTimer] = useState(0);
  const [isVideoEnabled, setIsVideoEnabled] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [showVolumeToast, setShowVolumeToast] = useState(false);

  const [messages, setMessages] = useState<Message[]>([
    { id: '1', text: 'Hola abuelo, ¿qué tal estás hoy?', sender: 'other', time: '10:00 AM' },
    { id: '2', text: 'Estoy muy bien, gracias hija. He salido a caminar un poco por el parque.', sender: 'me', time: '10:05 AM', status: 'read' },
    { id: '3', text: '¡Qué bien! 😊 ¿Te acuerdas de la cita médica mañana a las 11?', sender: 'other', time: '10:06 AM' },
    { id: '4', text: 'Sí, lo tengo anotado.', sender: 'me', time: '10:08 AM', status: 'sent' },
  ]);

  const scrollRef = useRef<HTMLDivElement>(null);
  const ringtoneRef = useRef<HTMLAudioElement | null>(null);
  const myVideoRef = useRef<HTMLVideoElement | null>(null);

  // Constants
  const CONTACT_NAME = "María";
  const CONTACT_ROLE = "Hija";
  const CONTACT_IMG = "https://img.freepik.com/foto-gratis/mujer-joven-hermosa-sueter-rosa-calido-aspecto-natural-sonriente-retrato-aislado-cabello-largo_285396-896.jpg?semt=ais_hybrid&w=740&q=80";

  // Initialize calling sound
  useEffect(() => {
    ringtoneRef.current = new Audio(SOUND_CALLING);
    ringtoneRef.current.loop = true;
    ringtoneRef.current.load();
    return () => {
      if (ringtoneRef.current) {
        ringtoneRef.current.pause();
        ringtoneRef.current.src = "";
        ringtoneRef.current = null;
      }
    };
  }, []);

   // Handle Camera Stream for Self-View
  useEffect(() => {
    let stream: MediaStream | null = null;
    const startCamera = async () => {
      if (isCalling && callStatus === 'connected' && isVideoEnabled) {
        try {
          stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
          if (myVideoRef.current) {
            myVideoRef.current.srcObject = stream;
          }
        } catch (err) {
          console.error("Error accessing camera:", err);
        }
      }
    };
    startCamera();
    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, [isCalling, callStatus, isVideoEnabled]);

  // Handle ringing timeout (Simulate person picking up)
  useEffect(() => {
    let timeout: any;
    if (isCalling && callStatus === 'ringing') {
      timeout = setTimeout(() => {
        setCallStatus('connected');
      }, 4000);
    }
    return () => clearTimeout(timeout);
  }, [isCalling, callStatus]);

  // Handle audio playback based on status
  useEffect(() => {
    const playRingtone = async () => {
      if (isCalling && callStatus === 'ringing' && ringtoneRef.current) {
        try {
          ringtoneRef.current.currentTime = 0;
          await ringtoneRef.current.play();
        } catch (e) {
          console.error("Audio play blocked", e);
        }
      } else if (ringtoneRef.current) {
        ringtoneRef.current.pause();
        ringtoneRef.current.currentTime = 0;
      }
    };
    playRingtone();
  }, [isCalling, callStatus]);

  // Auto-scroll to bottom when messages change
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isListening]);

  // Call timer logic
  useEffect(() => {
    let interval: any;
    if (isCalling && callStatus === 'connected') {
      interval = setInterval(() => {
        setCallTimer((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isCalling, callStatus]);

  const startCall = () => {
    setIsCalling(true);
    setCallStatus('ringing');
    setCallTimer(0);
    setIsVideoEnabled(true);
    setIsMuted(false);
  };

  const endCall = () => {
    setIsCalling(false);
    setCallStatus('ringing');
    setCallTimer(0);
  };

  const handleVolumeUp = () => {
    setShowVolumeToast(true);
    setTimeout(() => setShowVolumeToast(false), 2000);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const playSound = (url: string) => {
    const audio = new Audio(url);
    audio.play().catch(e => console.log("Audio play blocked", e));
  };

  // --- VOICE TO TEXT LOGIC ---
  const handleMicClick = () => {
    if (isListening) {
      setIsListening(false);
      return;
    }

    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      try {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        const recognition = new SpeechRecognition();
        
        recognition.lang = 'es-ES'; // Spanish
        recognition.continuous = false;
        recognition.interimResults = false;

        recognition.onstart = () => {
          setIsListening(true);
        };

        recognition.onend = () => {
          setIsListening(false);
        };

        recognition.onresult = (event: any) => {
          const transcript = event.results[0][0].transcript;
          setInputText((prev) => prev + (prev ? ' ' : '') + transcript);
        };

        recognition.onerror = (event: any) => {
          console.error("Speech recognition error", event.error);
          setIsListening(false);
          // Don't show alert for "not-allowed" spam, just log
          if (event.error === 'not-allowed') {
             alert("Permiso de micrófono denegado. Por favor actívelo en su navegador.");
          }
        };

        recognition.start();
      } catch (e) {
        console.error("Speech API error", e);
      }
    } else {
      alert("Su navegador no soporta la función de dictado por voz. Por favor use Google Chrome.");
    }
  };

  const handleSendMessage = () => {
    if (!inputText.trim()) return;

    playSound(SOUND_SENT);

    const newMessage: Message = {
      id: Date.now().toString(),
      text: inputText,
      sender: 'me',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      status: 'sent'
    };

    setMessages([...messages, newMessage]);
    setInputText('');

    // Simulate a reply
    setTimeout(() => {
      playSound(SOUND_RECEIVED);
      const reply: Message = {
        id: (Date.now() + 1).toString(),
        text: '¡Genial! Nos vemos mañana entonces. ❤️',
        sender: 'other',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, reply]);
    }, 2500);
  };

  // --- CALL OVERLAY (WhatsApp Style) ---
  if (isCalling) {
    return (
      <div className="fixed inset-0 z-[100] bg-black flex flex-col overflow-hidden animate-fade-in">
        
        {/* BACKGROUND: REMOTE VIDEO */}
        <div className="absolute inset-0 w-full h-full">
           {callStatus === 'ringing' ? (
             // Ringing State
             <div className="w-full h-full flex flex-col items-center pt-20 bg-[#121b22] relative">
                <div className="absolute inset-0 opacity-30 bg-cover bg-center filter blur-xl" style={{backgroundImage: `url('${CONTACT_IMG}')`}}></div>
                <div className="z-10 flex flex-col items-center gap-6">
                  <div className="size-40 rounded-full overflow-hidden border-2 border-white/20 shadow-2xl">
                    <img src={CONTACT_IMG} alt={CONTACT_NAME} className="w-full h-full object-cover" />
                  </div>
                  <div className="text-center">
                    <h2 className="text-4xl font-bold text-white mb-2">{CONTACT_NAME} ({CONTACT_ROLE})</h2>
                    <p className="text-xl text-green-400 font-medium animate-pulse">Llamando...</p>
                  </div>
                </div>
             </div>
           ) : (
             // Connected State
             <div className="relative w-full h-full">
               <img 
                 src={CONTACT_IMG} 
                 alt={CONTACT_NAME} 
                 className="w-full h-full object-cover animate-pulse-slow" 
               />
               <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60"></div>
               
               {/* TOP BAR */}
               <div className="absolute top-0 left-0 w-full p-6 pt-12 flex flex-col items-center">
                  <h2 className="text-3xl font-bold text-white text-shadow">{CONTACT_NAME} ({CONTACT_ROLE})</h2>
                  <p className="text-lg text-white/90 font-mono mt-1 bg-black/20 px-3 py-1 rounded-lg backdrop-blur-sm">
                    {formatTime(callTimer)}
                  </p>
               </div>
             </div>
           )}
        </div>

        {/* SELF VIEW (PiP) */}
        {callStatus === 'connected' && isVideoEnabled && (
          <div className="absolute top-20 right-4 w-32 h-48 bg-black/50 rounded-xl overflow-hidden border-2 border-white/30 shadow-xl z-20">
             <video 
               ref={myVideoRef} 
               autoPlay 
               muted 
               playsInline 
               className="w-full h-full object-cover transform scale-x-[-1]"
             />
          </div>
        )}

        {/* VOLUME TOAST */}
        {showVolumeToast && (
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white/90 text-black px-8 py-6 rounded-3xl shadow-2xl z-50 flex flex-col items-center animate-fade-in">
             <span className="material-symbols-outlined text-5xl mb-2 text-primary">volume_up</span>
             <span className="text-xl font-bold">Volumen Subido</span>
          </div>
        )}

        {/* CONTROLS */}
        <div className="absolute bottom-0 w-full pb-10 pt-20 px-6 z-30 flex flex-col gap-8">
          
          {/* Special Volume Button */}
          {callStatus === 'connected' && (
            <button 
              onClick={handleVolumeUp}
              className="self-center bg-white/20 backdrop-blur-md border border-white/30 text-white px-8 py-3 rounded-full flex items-center gap-3 active:bg-white/40 transition-all mb-4"
            >
              <span className="material-symbols-outlined text-3xl">volume_up</span>
              <span className="text-lg font-bold">Subir Volumen</span>
            </button>
          )}

          <div className="bg-[#1f2c34] p-4 rounded-[2.5rem] flex items-center justify-between shadow-2xl border border-white/5 mx-2">
            
            <button 
              onClick={() => setIsMuted(!isMuted)}
              className={`flex flex-col items-center gap-1 p-4 rounded-full transition-all ${isMuted ? 'bg-white text-black' : 'text-white hover:bg-white/10'}`}
            >
              <span className="material-symbols-outlined text-3xl">{isMuted ? 'mic_off' : 'mic'}</span>
            </button>
            
            <button 
              onClick={() => setIsVideoEnabled(!isVideoEnabled)}
              className={`flex flex-col items-center gap-1 p-4 rounded-full transition-all ${!isVideoEnabled ? 'bg-white text-black' : 'text-white hover:bg-white/10'}`}
            >
               <span className="material-symbols-outlined text-3xl">{isVideoEnabled ? 'videocam' : 'videocam_off'}</span>
            </button>

             <button className="flex flex-col items-center gap-1 p-4 rounded-full text-white hover:bg-white/10 transition-all">
               <span className="material-symbols-outlined text-3xl">cameraswitch</span>
            </button>

            <button 
              onClick={endCall}
              className="size-16 rounded-full bg-red-600 text-white flex items-center justify-center shadow-lg active:scale-95 transition-all"
            >
              <span className="material-symbols-outlined text-4xl filled">call_end</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen w-full flex-col bg-background-light dark:bg-background-dark overflow-hidden">
      {/* Header */}
      <header className="shrink-0 bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800 shadow-sm z-20">
        <div className="flex items-center p-4 gap-4 h-28">
          <button onClick={onBack} className="flex flex-col items-center justify-center size-16 rounded-2xl bg-gray-100 dark:bg-gray-800 active:scale-90 transition-all text-gray-900 dark:text-white">
            <span className="material-symbols-outlined text-[36px]">arrow_back</span>
          </button>
          
          <div className="flex flex-1 items-center gap-4 overflow-hidden">
            <div className="size-16 rounded-full bg-gray-200 overflow-hidden ring-4 ring-green-500/20 shrink-0">
              <img src={CONTACT_IMG} alt={CONTACT_NAME} className="w-full h-full object-cover" />
            </div>
            <div className="flex flex-col min-w-0">
              <h1 className="text-3xl font-extrabold leading-tight text-gray-900 dark:text-white truncate">{CONTACT_NAME} ({CONTACT_ROLE})</h1>
              <span className="text-lg font-bold text-green-600 dark:text-green-400 flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-green-500 block animate-pulse"></span>
                Disponible
              </span>
            </div>
          </div>

          <button 
            onClick={startCall}
            className="flex flex-col items-center justify-center w-24 h-20 rounded-2xl bg-green-600 text-white shadow-lg shadow-green-600/30 active:scale-95 transition-all shrink-0"
          >
            <span className="material-symbols-outlined text-[36px] filled">videocam</span>
            <span className="text-xs font-bold uppercase mt-1">Video</span>
          </button>
        </div>
      </header>

      <main 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-6 space-y-8 no-scrollbar pb-6 scroll-smooth bg-gray-50 dark:bg-black/20"
      >
        <div className="flex justify-center my-4">
          <span className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-500 dark:text-gray-400 px-6 py-2 rounded-full text-sm font-bold uppercase tracking-wide">
            Hoy
          </span>
        </div>

        {messages.map((msg) => (
          <div key={msg.id} className={`flex items-end gap-3 ${msg.sender === 'me' ? 'justify-end' : ''}`}>
            {msg.sender === 'other' && (
              <div className="size-10 rounded-full bg-gray-200 overflow-hidden shrink-0 hidden sm:block border-2 border-white dark:border-gray-700">
                <img src={CONTACT_IMG} alt="Avatar" className="w-full h-full object-cover" />
              </div>
            )}
            <div className={`flex flex-col gap-1 max-w-[85%] ${msg.sender === 'me' ? 'items-end' : 'items-start'}`}>
              <div className={`p-5 rounded-[2rem] shadow-sm text-2xl leading-relaxed animate-fade-in ${
                msg.sender === 'me' 
                  ? 'bg-primary text-white rounded-br-none shadow-primary/20' 
                  : 'bg-white dark:bg-gray-800 text-gray-900 dark:text-white border border-gray-100 dark:border-gray-700 rounded-bl-none'
              }`}>
                {msg.text}
              </div>
              <span className="text-xs font-bold text-gray-400 px-2">
                {msg.time} {msg.sender === 'me' && (msg.status === 'read' ? '• Leído' : '• Enviado')}
              </span>
            </div>
          </div>
        ))}

        {isListening && (
          <div className="flex justify-center items-center gap-2 p-4 animate-pulse">
            <span className="material-symbols-outlined text-primary text-3xl">mic</span>
            <span className="text-xl text-primary font-bold">Escuchando...</span>
          </div>
        )}
      </main>

      <footer className="shrink-0 bg-white dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800 p-4 pb-8 z-20 safe-area-bottom">
        <form 
          onSubmit={(e) => { e.preventDefault(); handleSendMessage(); }}
          className="max-w-4xl mx-auto flex items-end gap-3"
        >
          {/* BOTÓN MICRÓFONO MEJORADO */}
          <button 
            type="button" 
            onClick={handleMicClick}
            className={`shrink-0 size-16 rounded-2xl flex items-center justify-center transition-all ${
              isListening 
                ? 'bg-red-500 text-white animate-pulse shadow-lg shadow-red-500/40 scale-105' 
                : 'bg-gray-100 dark:bg-gray-800 text-primary dark:text-blue-400 active:scale-90 border-2 border-transparent hover:border-primary/20'
            }`}
          >
            <span className="material-symbols-outlined text-[40px]">{isListening ? 'mic_off' : 'mic'}</span>
          </button>

          <div className="flex-1 bg-gray-100 dark:bg-gray-800 rounded-3xl flex items-center min-h-[4rem] border-4 border-transparent focus-within:border-primary/50 transition-all shadow-inner relative">
            <input 
              type="text" 
              placeholder={isListening ? "Hable ahora..." : "Escribir mensaje..."}
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              className="w-full bg-transparent border-none focus:ring-0 px-6 py-4 text-2xl text-gray-900 dark:text-white placeholder:text-gray-400 font-medium"
            />
          </div>

          <button 
            type="submit"
            disabled={!inputText.trim()}
            className={`shrink-0 size-16 rounded-2xl flex items-center justify-center transition-all ${
              inputText.trim() 
                ? 'bg-primary text-white shadow-lg shadow-primary/30 active:scale-95' 
                : 'bg-gray-100 dark:bg-gray-800 text-gray-300 dark:text-gray-600'
            }`}
          >
            <span className="material-symbols-outlined text-[40px] -mr-1 mt-1 filled">send</span>
          </button>
        </form>
      </footer>
    </div>
  );
};

export default ChatView;
