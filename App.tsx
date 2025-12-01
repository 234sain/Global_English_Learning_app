import React, { useState } from 'react';
import Onboarding from './components/Onboarding';
import Dashboard from './components/Dashboard';
import Tutor from './components/Tutor';
import Pronunciation from './components/Pronunciation';
import Exams from './components/Exams';
import { UserProfile, AppView } from './types';
import { LayoutDashboard, MessageCircle, Mic2, LogOut, GraduationCap } from 'lucide-react';

const App: React.FC = () => {
  const [view, setView] = useState<AppView>(AppView.Onboarding);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);

  const handleOnboardingComplete = (profile: UserProfile) => {
    setUserProfile(profile);
    setView(AppView.Dashboard);
  };

  const handleLogout = () => {
    setUserProfile(null);
    setView(AppView.Onboarding);
  };

  if (view === AppView.Onboarding) {
    return <Onboarding onComplete={handleOnboardingComplete} />;
  }

  // Define nav items
  const navItems = [
    { id: AppView.Dashboard, label: 'My Plan', icon: LayoutDashboard },
    { id: AppView.Tutor, label: 'AI Tutor', icon: MessageCircle },
    { id: AppView.Pronunciation, label: 'Pronunciation', icon: Mic2 },
    { id: AppView.Exams, label: 'Exams Prep', icon: GraduationCap },
  ];

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      {/* Sidebar Navigation */}
      <aside className="w-20 md:w-64 bg-white border-r border-gray-200 flex flex-col justify-between hidden md:flex z-20 shadow-lg">
        <div>
            <div className="h-24 flex items-center justify-center border-b border-gray-100 p-4">
                <h1 className="text-xl font-bold text-blue-700 text-center leading-tight">
                  Global English<br/>Learning
                </h1>
            </div>
            <nav className="p-4 space-y-2">
                {navItems.map((item) => (
                    <button
                        key={item.id}
                        onClick={() => setView(item.id)}
                        className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all ${
                            view === item.id 
                                ? 'bg-blue-50 text-blue-600 font-semibold shadow-sm' 
                                : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
                        }`}
                    >
                        <item.icon className="w-5 h-5" />
                        <span>{item.label}</span>
                    </button>
                ))}
            </nav>
        </div>
        <div className="p-4 border-t border-gray-100">
            <button 
                onClick={handleLogout}
                className="w-full flex items-center space-x-3 px-4 py-3 text-red-500 hover:bg-red-50 rounded-xl transition-colors"
            >
                <LogOut className="w-5 h-5" />
                <span>Exit</span>
            </button>
        </div>
      </aside>

      {/* Mobile Bottom Nav */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 flex justify-around p-2 z-50">
           {navItems.map((item) => (
                <button
                    key={item.id}
                    onClick={() => setView(item.id)}
                    className={`flex flex-col items-center p-2 rounded-lg ${
                        view === item.id ? 'text-blue-600' : 'text-gray-400'
                    }`}
                >
                    <item.icon className="w-6 h-6" />
                    <span className="text-xs mt-1">{item.label}</span>
                </button>
            ))}
      </div>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col overflow-hidden relative">
        <header className="h-20 bg-white border-b border-gray-200 flex items-center justify-between px-6 md:hidden shadow-sm z-10">
           <h1 className="text-lg font-bold text-blue-700">Global English Learning</h1>
           <button onClick={handleLogout} className="text-red-500"><LogOut className="w-5 h-5" /></button>
        </header>

        <div className="flex-1 overflow-y-auto p-4 md:p-8 pb-24 md:pb-8 scroll-smooth">
            {view === AppView.Dashboard && userProfile && <Dashboard profile={userProfile} />}
            {view === AppView.Tutor && <Tutor />}
            {view === AppView.Pronunciation && <Pronunciation />}
            {view === AppView.Exams && <Exams />}
        </div>
      </main>
    </div>
  );
};

export default App;