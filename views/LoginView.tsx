
import React, { useState, useEffect } from 'react';
import { User } from '../types';

interface LoginViewProps {
  onLogin: (user: User) => void;
}

// Función auxiliar para decodificar el JWT de Google
const parseJwt = (token: string) => {
  try {
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(window.atob(base64).split('').map(function(c) {
      return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
    }).join(''));
    return JSON.parse(jsonPayload);
  } catch (e) {
    return null;
  }
};

const LoginView: React.FC<LoginViewProps> = ({ onLogin }) => {
  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isGoogleReady, setIsGoogleReady] = useState(false);
  const [showTechInfo, setShowTechInfo] = useState(false);

  // Obtenemos la URL actual automáticamente
  const currentOrigin = window.location.origin;

  // ---------------------------------------------------------------------------
  // PASO OBLIGATORIO:
  // 1. Ve a https://console.cloud.google.com/
  // 2. Edita tu ID de Cliente OAuth
  // 3. En "Orígenes de JavaScript autorizados", AÑADE LA URL "currentOrigin"
  // ---------------------------------------------------------------------------
  
  // REEMPLAZA ESTO CON TU CLIENT ID REAL SI TIENES UNO PROPIO
  const GOOGLE_CLIENT_ID = "146608637940-vfd9u2ek3i1irvfbvb7tn3mvti5h7il3.apps.googleusercontent.com"; 
  
  const isPlaceholderId = GOOGLE_CLIENT_ID.includes("TU_CLIENT_ID");

  // Debug: Imprimir el origen actual para ayudar al usuario a configurarlo
  useEffect(() => {
    console.log("🔵 CONFIGURACIÓN GOOGLE OAUTH:");
    console.log("1. Tu Client ID es:", GOOGLE_CLIENT_ID);
    console.log("2. Debes autorizar este origen en Google Cloud:", currentOrigin);
  }, [currentOrigin]);

  // Inicializar Google Sign-In solo si tenemos un ID real
  useEffect(() => {
    if (window.google && !isPlaceholderId) {
      try {
        window.google.accounts.id.initialize({
          client_id: GOOGLE_CLIENT_ID,
          callback: handleGoogleCallback,
          auto_select: false,
          cancel_on_tap_outside: true,
          itp_support: true 
        });
        
        const buttonDiv = document.getElementById("googleSignInDiv");
        if (buttonDiv) {
          window.google.accounts.id.renderButton(
            buttonDiv,
            { 
              theme: "outline", 
              size: "large", 
              shape: "pill",
              text: "continue_with",
              width: "100%", 
              logo_alignment: "center"
            }
          );
          setIsGoogleReady(true);
        }
      } catch (err) {
        console.error("Error inicializando Google Auth:", err);
      }
    }
  }, [isPlaceholderId]);

  const handleGoogleCallback = (response: any) => {
    const data = parseJwt(response.credential);
    
    if (data) {
      const googleUser: User = {
        id: data.sub,
        name: data.name,
        email: data.email,
        picture: data.picture,
        password: '' 
      };
      saveAndLogin(googleUser);
    } else {
      setError("Error al procesar la cuenta de Google");
    }
  };

  const handleGuestLogin = () => {
    const guestUser: User = {
      id: 'guest-' + Date.now(),
      name: 'Invitado',
      email: 'invitado@terrassa.cat',
      picture: 'https://cdn-icons-png.flaticon.com/512/149/149071.png'
    };
    saveAndLogin(guestUser);
  };

  const saveAndLogin = (user: User) => {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    if (!users.find((u: User) => u.email === user.email)) {
      users.push(user);
      localStorage.setItem('users', JSON.stringify(users));
    }
    onLogin(user);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email || !password || (isRegister && !name)) {
      setError('Por favor, rellena todos los campos');
      return;
    }

    const users = JSON.parse(localStorage.getItem('users') || '[]');

    if (isRegister) {
      if (users.find((u: User) => u.email === email)) {
        setError('Este correo ya está registrado');
        return;
      }
      const newUser: User = { id: Date.now().toString(), name, email, password };
      saveAndLogin(newUser);
    } else {
      const user = users.find((u: User) => u.email === email && u.password === password);
      if (user) {
        onLogin(user);
      } else {
        setError('Correo o contraseña incorrectos');
      }
    }
  };

  return (
    <div className="flex min-h-screen w-full flex-col bg-white dark:bg-background-dark font-display">
      <header className="flex flex-col items-center pt-10 pb-4 px-6">
        <div className="mb-4 h-20 w-20 flex items-center justify-center rounded-3xl bg-primary/10 text-primary">
          <span className="material-symbols-outlined" style={{ fontSize: '48px' }}>accessibility_new</span>
        </div>
        <h1 className="text-gray-900 dark:text-white text-[28px] font-bold leading-tight text-center tracking-tight">
          {isRegister ? 'Crear cuenta' : 'Iniciar Sesión'}
        </h1>
      </header>

      <main className="flex-1 flex flex-col px-8 max-w-[480px] mx-auto w-full pb-8">
        <form onSubmit={handleSubmit} className="flex flex-col gap-5 mt-2">
          {error && (
            <div className="p-4 bg-red-50 text-red-600 rounded-2xl font-bold border-2 border-red-100 animate-bounce text-center">
              {error}
            </div>
          )}

          {isRegister && (
            <div className="flex flex-col gap-2">
              <label className="text-gray-800 dark:text-gray-200 text-lg font-bold ml-1">Su nombre</label>
              <div className="relative">
                <input 
                  className="w-full rounded-full border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 focus:border-primary focus:ring-0 h-16 pl-6 pr-12 text-xl shadow-sm transition-colors"
                  placeholder="Escriba su nombre"
                  value={name}
                  onChange={e => setName(e.target.value)}
                />
                <span className="material-symbols-outlined absolute right-5 top-1/2 -translate-y-1/2 text-gray-400 text-2xl">person</span>
              </div>
            </div>
          )}

          <div className="flex flex-col gap-2">
            <label className="text-gray-800 dark:text-gray-200 text-lg font-bold ml-1">Correo electrónico o Usuario</label>
            <div className="relative">
              <input 
                className="w-full rounded-full border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 focus:border-primary focus:ring-0 h-16 pl-6 pr-12 text-xl shadow-sm transition-colors"
                placeholder="ejemplo@correo.com"
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
              />
              <span className="material-symbols-outlined absolute right-5 top-1/2 -translate-y-1/2 text-gray-400 text-2xl">person</span>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-gray-800 dark:text-gray-200 text-lg font-bold ml-1">Contraseña</label>
            <div className="relative">
              <input 
                className="w-full rounded-full border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 focus:border-primary focus:ring-0 h-16 pl-6 pr-12 text-xl shadow-sm transition-colors"
                placeholder="Escribe tu contraseña"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={e => setPassword(e.target.value)}
              />
              <button 
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-400 transition-colors"
              >
                <span className="material-symbols-outlined text-2xl block">
                  {showPassword ? 'visibility' : 'visibility_off'}
                </span>
              </button>
            </div>
          </div>

          <button 
            type="submit"
            className="w-full h-16 bg-[#2563EB] hover:bg-[#1d4ed8] text-white rounded-full text-xl font-bold shadow-lg shadow-blue-500/30 active:scale-95 transition-all mt-4 tracking-wide uppercase"
          >
            {isRegister ? 'REGISTRARME' : 'INICIAR SESIÓN'}
          </button>

          {/* Opción para saltar el login si falla Google */}
          <button 
            type="button"
            onClick={handleGuestLogin}
            className="w-full h-12 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 rounded-full text-lg font-bold hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors flex items-center justify-center gap-2"
          >
            <span>Saltar (Entrar como Invitado)</span>
            <span className="material-symbols-outlined text-xl">arrow_forward</span>
          </button>

          <div className="relative flex py-2 items-center">
            <div className="flex-grow border-t border-gray-200 dark:border-gray-700"></div>
            <span className="flex-shrink-0 mx-4 text-gray-500 font-bold text-sm">o accede con</span>
            <div className="flex-grow border-t border-gray-200 dark:border-gray-700"></div>
          </div>

          {/* Botón de Google */}
          <div className="w-full min-h-[64px] flex flex-col gap-2 items-center justify-center">
            {isPlaceholderId ? (
               <button type="button" onClick={() => alert("Configura el Client ID")} className="w-full h-16 bg-red-50 text-red-600 border border-red-200 rounded-full font-bold">Configuración Requerida</button>
            ) : (
              <div id="googleSignInDiv" className="w-full flex justify-center h-full"></div>
            )}
            
            {/* Botón de ayuda técnica por si falla el origen */}
            <button 
              type="button"
              onClick={() => setShowTechInfo(!showTechInfo)}
              className="text-xs text-gray-400 underline mt-2"
            >
              ¿Problemas con Google? Ver info técnica
            </button>
            
            {showTechInfo && (
              <div className="w-full p-3 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-900 rounded-xl text-xs text-left text-gray-700 dark:text-gray-300 break-all">
                <p className="font-bold mb-1">Debes autorizar esta URL en Google Cloud:</p>
                <code className="bg-white dark:bg-black p-1 rounded block mb-2 select-all cursor-pointer" onClick={() => navigator.clipboard.writeText(currentOrigin)}>
                  {currentOrigin}
                </code>
                <p>Copia la URL de arriba y añádela en "Authorized JavaScript origins".</p>
              </div>
            )}
          </div>

          <button 
            type="button"
            onClick={() => { setIsRegister(!isRegister); setError(''); }}
            className="text-primary dark:text-blue-400 text-lg font-bold mt-4"
          >
            {isRegister ? (
              <span>¿Ya tienes cuenta? <span className="underline decoration-2 underline-offset-4">Inicia sesión</span></span>
            ) : (
              <span>¿No tienes cuenta? <span className="underline decoration-2 underline-offset-4">Regístrate gratis</span></span>
            )}
          </button>
        </form>
      </main>

      <footer className="p-6 text-center">
        <p className="text-gray-400 text-sm">
          Al continuar, aceptas nuestros términos y condiciones.
        </p>
      </footer>
    </div>
  );
};

export default LoginView;
