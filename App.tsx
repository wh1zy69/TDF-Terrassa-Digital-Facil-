
import React, { useState, useEffect, useCallback } from 'react';
import { AppView, AppSettings, User, Medication } from './types';
import WelcomeView from './views/WelcomeView';
import LoginView from './views/LoginView';
import HomeView from './views/HomeView';
import MedicationsView from './views/MedicationsView';
import AddMedicationView from './views/AddMedicationView';
import FamilyView from './views/FamilyView';
import ChatView from './views/ChatView';
import MedicalAppointmentView from './views/MedicalAppointmentView';
import BusView from './views/BusView';
import HelpView from './views/HelpView';
import SettingsView from './views/SettingsView';
import AjuntamentView from './views/AjuntamentView';
import SecurityView from './views/SecurityView';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>('welcome');
  const [user, setUser] = useState<User | null>(null);
  const [medications, setMedications] = useState<Medication[]>([]);
  const [settings, setSettings] = useState<AppSettings>({
    textSize: 'normal',
    contrast: 'normal'
  });

  // Load user from session on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('current_user');
    if (savedUser) {
      const parsedUser = JSON.parse(savedUser);
      setUser(parsedUser);
      setCurrentView('home');
    }
  }, []);

  // Load medications when user changes
  useEffect(() => {
    if (user) {
      const allMeds = JSON.parse(localStorage.getItem('medications') || '[]');
      const userMeds = allMeds.filter((m: Medication) => m.userId === user.id);
      setMedications(userMeds);
    } else {
      setMedications([]);
    }
  }, [user]);

  const saveMedication = (newMed: Omit<Medication, 'id' | 'userId' | 'status'>) => {
    if (!user) return;
    
    const med: Medication = {
      ...newMed,
      id: Date.now().toString(),
      userId: user.id,
      status: 'pending'
    };

    const allMeds = JSON.parse(localStorage.getItem('medications') || '[]');
    const updatedAllMeds = [...allMeds, med];
    localStorage.setItem('medications', JSON.stringify(updatedAllMeds));
    
    setMedications(prev => [...prev, med]);
    setCurrentView('medications');
  };

  const toggleMedStatus = (medId: string) => {
    const updatedMeds = medications.map(m => 
      m.id === medId ? { ...m, status: (m.status === 'taken' ? 'pending' : 'taken') as any } : m
    );
    setMedications(updatedMeds);
    
    // Persistence
    const allMeds = JSON.parse(localStorage.getItem('medications') || '[]');
    const updatedAllMeds = allMeds.map((m: Medication) => 
      m.id === medId ? { ...m, status: (m.status === 'taken' ? 'pending' : 'taken') } : m
    );
    localStorage.setItem('medications', JSON.stringify(updatedAllMeds));
  };

  const handleLogin = (loggedUser: User) => {
    setUser(loggedUser);
    localStorage.setItem('current_user', JSON.stringify(loggedUser));
    setCurrentView('home');
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('current_user');
    setCurrentView('login');
  };

  const navigateTo = useCallback((view: AppView) => {
    window.scrollTo(0, 0);
    setCurrentView(view);
  }, []);

  useEffect(() => {
    const body = document.body;
    body.classList.remove('text-lg', 'text-xl', 'text-2xl');
    if (settings.textSize === 'large') body.classList.add('text-lg');
    if (settings.textSize === 'extra') body.classList.add('text-xl');
    if (settings.contrast === 'high') document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  }, [settings]);

  const renderView = () => {
    switch (currentView) {
      case 'welcome': return <WelcomeView onStart={() => navigateTo('login')} />;
      case 'login': return <LoginView onLogin={handleLogin} />;
      case 'home': return <HomeView onNavigate={navigateTo} userName={user?.name || 'Usuario'} onLogout={handleLogout} />;
      case 'medications': return <MedicationsView meds={medications} onToggleStatus={toggleMedStatus} onBack={() => navigateTo('home')} onAdd={() => navigateTo('add_medication')} />;
      case 'add_medication': return <AddMedicationView onSave={saveMedication} onBack={() => navigateTo('medications')} />;
      case 'family': return <FamilyView onBack={() => navigateTo('home')} onChat={() => navigateTo('chat')} />;
      case 'chat': return <ChatView onBack={() => navigateTo('family')} />;
      case 'medical_step1': 
      case 'medical_step2': 
      case 'medical_step3': return <MedicalAppointmentView view={currentView} onNavigate={navigateTo} />;
      case 'bus': return <BusView onBack={() => navigateTo('home')} />;
      case 'ajuntament': return <AjuntamentView onBack={() => navigateTo('home')} />;
      case 'seguretat': return <SecurityView onBack={() => navigateTo('home')} />;
      case 'help': return <HelpView onBack={() => navigateTo('home')} />;
      case 'settings': return <SettingsView settings={settings} onUpdate={(s) => setSettings(prev => ({...prev, ...s}))} onBack={() => navigateTo('home')} onLogout={handleLogout} />;
      default: return <WelcomeView onStart={() => navigateTo('login')} />;
    }
  };

  return (
    <div className={`min-h-screen flex flex-col transition-colors duration-300 ${settings.contrast === 'high' ? 'bg-black text-white' : 'bg-background-light'}`}>
      {renderView()}
    </div>
  );
};

export default App;
