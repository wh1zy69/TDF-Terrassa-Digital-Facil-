
import React, { useState, useEffect, useRef } from 'react';
import { Contact } from '../types';

interface FamilyViewProps {
  onBack: () => void;
  onChat: () => void;
}

// Phone ringtone - Reliable digital phone ring URL
const SOUND_CALLING = "https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3";

const FamilyView: React.FC<FamilyViewProps> = ({ onBack, onChat }) => {
  const [callingContact, setCallingContact] = useState<Contact | null>(null);
  const [callStatus, setCallStatus] = useState<'ringing' | 'connected'>('ringing');
  const [callTimer, setCallTimer] = useState(0);
  const [isVideoEnabled, setIsVideoEnabled] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [showVolumeToast, setShowVolumeToast] = useState(false);
  
  const ringtoneRef = useRef<HTMLAudioElement | null>(null);
  const myVideoRef = useRef<HTMLVideoElement | null>(null);

  const contacts: Contact[] = [
    { id: '1', name: 'María', relation: 'Hija', imageUrl: 'https://img.freepik.com/foto-gratis/mujer-joven-hermosa-sueter-rosa-calido-aspecto-natural-sonriente-retrato-aislado-cabello-largo_285396-896.jpg?semt=ais_hybrid&w=740&q=80', online: true },
    { id: '2', name: 'Jordi', relation: 'Hermano', imageUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=600' },
    { id: '3', name: 'Nietos', relation: 'Familia', imageUrl: 'https://images.unsplash.com/photo-1602030638412-bb8dcc0bc8b0?q=80&w=600' },
    { id: '4', name: 'Carla', relation: 'Sobrina', imageUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=600' },
    { id: '5', name: 'Enfermera', relation: 'Ayuda', imageUrl: 'https://images.unsplash.com/photo-1559839734-2b71f1e59816?q=80&w=600' },
  ];

  // Initialize audio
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
      if (callStatus === 'connected' && isVideoEnabled && callingContact) {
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
  }, [callStatus, isVideoEnabled, callingContact]);

  // Handle ringing timeout (Simulate person picking up)
  useEffect(() => {
    let timeout: any;
    if (callingContact && callStatus === 'ringing') {
      timeout = setTimeout(() => {
        setCallStatus('connected');
      }, 4000); // 4 seconds ringing
    }
    return () => clearTimeout(timeout);
  }, [callingContact, callStatus]);

  // Audio Control
  useEffect(() => {
    const playRingtone = async () => {
      if (callingContact && callStatus === 'ringing' && ringtoneRef.current) {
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
  }, [callingContact, callStatus]);

  // Timer Control
  useEffect(() => {
    let interval: any;
    if (callingContact && callStatus === 'connected') {
      interval = setInterval(() => {
        setCallTimer((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [callingContact, callStatus]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleCall = (contact: Contact) => {
    setCallingContact(contact);
    setCallStatus('ringing');
    setCallTimer(0);
    setIsVideoEnabled(true);
    setIsMuted(false);
  };

  const handleHangup = () => {
    setCallingContact(null);
    setCallStatus('ringing');
    setCallTimer(0);
  };

  const handleVolumeUp = () => {
    setShowVolumeToast(true);
    // Simulate volume increase logic here
    setTimeout(() => setShowVolumeToast(false), 2000);
  };

  // --- FULL SCREEN CALL OVERLAY (WhatsApp Style) ---
  if (callingContact) {
    return (
      <div className="fixed inset-0 z-[100] bg-black flex flex-col overflow-hidden animate-fade-in">
        
        {/* BANNER PROTOTIPO */}
        <div className="absolute top-4 left-1/2 -translate-x-1/2 z-[110] bg-yellow-500 text-black px-6 py-2 rounded-full font-black text-sm uppercase tracking-widest border-2 border-yellow-300 shadow-lg animate-pulse">
           Simulación - Prototipo
        </div>
        
        {/* BACKGROUND: REMOTE VIDEO (Simulated with Image) */}
        <div className="absolute inset-0 w-full h-full">
           {callStatus === 'ringing' ? (
             // Ringing State: Blurry background + Profile Pic
             <div className="w-full h-full flex flex-col items-center pt-20 bg-[#121b22] relative">
                <div className="absolute inset-0 opacity-30 bg-cover bg-center filter blur-xl" style={{backgroundImage: `url(${callingContact.imageUrl})`}}></div>
                <div className="z-10 flex flex-col items-center gap-6">
                  <div className="size-40 rounded-full overflow-hidden border-2 border-white/20 shadow-2xl">
                    <img src={callingContact.imageUrl} alt={callingContact.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="text-center">
                    <h2 className="text-4xl font-bold text-white mb-2">{callingContact.name}</h2>
                    <p className="text-xl text-green-400 font-medium animate-pulse">Llamando...</p>
                  </div>
                </div>
             </div>
           ) : (
             // Connected State: Full screen "Video"
             <div className="relative w-full h-full">
               <img 
                 src={callingContact.imageUrl} 
                 alt={callingContact.name} 
                 className="w-full h-full object-cover animate-pulse-slow" 
               />
               <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60"></div>
               
               {/* TOP BAR info */}
               <div className="absolute top-0 left-0 w-full p-6 pt-12 flex flex-col items-center">
                  <h2 className="text-3xl font-bold text-white text-shadow">{callingContact.name}</h2>
                  <p className="text-lg text-white/90 font-mono mt-1 bg-black/20 px-3 py-1 rounded-lg backdrop-blur-sm">
                    {formatTime(callTimer)}
                  </p>
               </div>
             </div>
           )}
        </div>

        {/* SELF VIEW (Picture in Picture) - Only when connected */}
        {callStatus === 'connected' && isVideoEnabled && (
          <div className="absolute top-20 right-4 w-32 h-48 bg-black/50 rounded-xl overflow-hidden border-2 border-white/30 shadow-xl z-20">
             <video 
               ref={myVideoRef} 
               autoPlay 
               muted 
               playsInline 
               className="w-full h-full object-cover transform scale-x-[-1]" // Mirror effect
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

        {/* CONTROLS BAR */}
        <div className="absolute bottom-0 w-full pb-10 pt-20 px-6 z-30 flex flex-col gap-8">
          
          {/* Special Volume Button Request */}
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
            
            {/* Mute Button */}
            <button 
              onClick={() => setIsMuted(!isMuted)}
              className={`flex flex-col items-center gap-1 p-4 rounded-full transition-all ${isMuted ? 'bg-white text-black' : 'text-white hover:bg-white/10'}`}
            >
              <span className="material-symbols-outlined text-3xl">{isMuted ? 'mic_off' : 'mic'}</span>
            </button>
            
            {/* Video Button */}
            <button 
              onClick={() => setIsVideoEnabled(!isVideoEnabled)}
              className={`flex flex-col items-center gap-1 p-4 rounded-full transition-all ${!isVideoEnabled ? 'bg-white text-black' : 'text-white hover:bg-white/10'}`}
            >
               <span className="material-symbols-outlined text-3xl">{isVideoEnabled ? 'videocam' : 'videocam_off'}</span>
            </button>

             {/* Switch Camera (Visual only) */}
             <button className="flex flex-col items-center gap-1 p-4 rounded-full text-white hover:bg-white/10 transition-all">
               <span className="material-symbols-outlined text-3xl">cameraswitch</span>
            </button>

            {/* End Call Button */}
            <button 
              onClick={handleHangup}
              className="size-16 rounded-full bg-red-600 text-white flex items-center justify-center shadow-lg active:scale-95 transition-all"
            >
              <span className="material-symbols-outlined text-4xl filled">call_end</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // --- STANDARD LIST VIEW ---
  return (
    <div className="flex min-h-screen flex-col bg-background-light dark:bg-background-dark pb-10">
      <header className="sticky top-0 z-50 bg-white/95 dark:bg-background-dark/95 backdrop-blur-sm border-b border-gray-100 dark:border-gray-800 flex items-center justify-between p-5 h-24">
        <button 
          onClick={onBack}
          className="flex size-14 shrink-0 items-center justify-center rounded-full bg-white dark:bg-gray-800 shadow-sm border border-gray-100 dark:border-gray-700 text-gray-800 dark:text-white active:scale-90 transition-all"
        >
          <span className="material-symbols-outlined text-[40px]">arrow_back</span>
        </button>
        <h1 className="text-3xl font-extrabold tracking-tight text-center text-gray-900 dark:text-white">Contactos</h1>
        <div className="size-14"></div>
      </header>

      <main className="flex-1 px-6 max-w-lg mx-auto w-full">
        <div className="mb-6 mt-6">
          <h2 className="text-4xl font-black text-gray-800 dark:text-gray-100">¿A quién quiere llamar?</h2>
          <p className="text-2xl text-gray-500 mt-2">Pulse el botón verde para videollamada.</p>
        </div>

        <div className="flex flex-col gap-6 pb-12">
          {contacts.map((contact) => (
            <article key={contact.id} className="bg-white dark:bg-gray-800 rounded-[2.5rem] p-4 pr-6 shadow-card border border-gray-100 dark:border-gray-700 flex items-center gap-5 hover:border-primary/30 transition-all">
              {/* Photo */}
              <div className="relative w-24 h-24 shrink-0">
                <img 
                  src={contact.imageUrl} 
                  alt={contact.name} 
                  className="w-full h-full rounded-full object-cover border-4 border-gray-50 dark:border-gray-700"
                />
                {contact.online && (
                  <div className="absolute bottom-1 right-1 bg-green-500 w-6 h-6 rounded-full border-4 border-white dark:border-gray-800"></div>
                )}
              </div>
              
              {/* Info & Chat Button */}
              <div className="flex-1 flex flex-col items-start gap-2">
                <div>
                  <h3 className="text-3xl font-black text-gray-900 dark:text-white leading-none">{contact.name}</h3>
                  <p className="text-xl text-gray-500 font-bold">{contact.relation}</p>
                </div>
                <button 
                  onClick={onChat}
                  className="flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 dark:bg-blue-900/30 text-primary dark:text-blue-300 font-bold text-sm active:scale-95 transition-all"
                >
                  <span className="material-symbols-outlined text-lg filled">chat_bubble</span>
                  Mensaje
                </button>
              </div>

              {/* BIG Call Button (Video Icon) */}
              <button 
                onClick={() => handleCall(contact)}
                className="w-20 h-20 rounded-2xl bg-green-600 text-white flex items-center justify-center shadow-lg shadow-green-600/30 active:scale-90 transition-all"
              >
                <span className="material-symbols-outlined text-[44px] filled">videocam</span>
              </button>
            </article>
          ))}

          <button className="w-full flex items-center justify-center gap-4 p-8 bg-gray-50 dark:bg-gray-800/50 rounded-[2.5rem] border-4 border-dashed border-gray-200 dark:border-gray-700 hover:bg-primary/5 hover:border-primary transition-all active:scale-95">
            <div className="w-16 h-16 rounded-full bg-white dark:bg-gray-700 flex items-center justify-center shadow-sm">
              <span className="material-symbols-outlined text-4xl text-gray-400">person_add</span>
            </div>
            <span className="text-2xl font-black text-gray-400">Añadir contacto</span>
          </button>
        </div>
      </main>
    </div>
  );
};

export default FamilyView;
