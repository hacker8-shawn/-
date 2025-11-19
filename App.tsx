import React, { useState, useEffect } from 'react';
import { View, DailyLog, UserProfile, ChatMessage } from './types';
import { Navigation } from './components/Navigation';
import { Dashboard } from './components/Dashboard';
import { WellnessChat } from './components/WellnessChat';
import { Guide } from './components/Guide';

// Mock Initial Data
const INITIAL_PROFILE: UserProfile = {
  name: "Chloe",
  startWeight: 65.0,
  currentWeight: 61.2,
  targetWeight: 52.0,
  medicationDay: "星期五"
};

const INITIAL_LOGS: DailyLog[] = [
    { id: '1', date: new Date(Date.now() - 86400000 * 2).toISOString(), weight: 61.5, waterIntake: 6, sleepHours: 5.5, mood: 'tired', symptoms: ['nausea'], skincareDone: true },
    { id: '2', date: new Date(Date.now() - 86400000).toISOString(), weight: 61.3, waterIntake: 7, sleepHours: 6, mood: 'okay', symptoms: [], skincareDone: false },
    { id: '3', date: new Date().toISOString(), weight: 61.2, waterIntake: 4, sleepHours: 5, mood: 'tired', symptoms: ['no appetite'], skincareDone: false },
];

export default function App() {
  const [view, setView] = useState<View>(View.DASHBOARD);
  const [profile, setProfile] = useState<UserProfile>(INITIAL_PROFILE);
  const [logs, setLogs] = useState<DailyLog[]>(INITIAL_LOGS);
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([]);

  // Function to add/update today's log
  const handleAddLog = (update: Partial<DailyLog>) => {
    setLogs(currentLogs => {
        const todayStr = new Date().toISOString().split('T')[0];
        const todayLogIndex = currentLogs.findIndex(l => l.date.startsWith(todayStr));

        if (todayLogIndex >= 0) {
            // Update existing today's log
            const updatedLogs = [...currentLogs];
            updatedLogs[todayLogIndex] = { ...updatedLogs[todayLogIndex], ...update };
            return updatedLogs;
        } else {
            // Create new log (shouldn't happen with mock data init, but good for real app)
            const newLog: DailyLog = {
                id: Date.now().toString(),
                date: new Date().toISOString(),
                waterIntake: 0,
                sleepHours: 0,
                mood: 'okay',
                symptoms: [],
                skincareDone: false,
                ...update
            };
            return [newLog, ...currentLogs];
        }
    });
  };

  // Render content based on view
  const renderContent = () => {
    switch (view) {
      case View.DASHBOARD:
        return <Dashboard logs={logs} userProfile={profile} onAddLog={handleAddLog} />;
      case View.CHAT:
        return <WellnessChat history={chatHistory} setHistory={setChatHistory} />;
      case View.TIPS:
        return <Guide />;
      case View.PROFILE:
        return (
            <div className="p-6 flex flex-col items-center justify-center h-[80vh] text-center space-y-4 animate-fade-in">
                <div className="w-24 h-24 bg-rose-200 rounded-full flex items-center justify-center text-4xl shadow-md">
                    👩🏻‍🦰
                </div>
                <h2 className="text-2xl font-serif text-slate-800">{profile.name}</h2>
                <div className="bg-white p-6 rounded-2xl shadow-sm w-full max-w-xs space-y-4">
                    <div className="flex justify-between border-b pb-2">
                        <span className="text-slate-500">初始体重</span>
                        <span className="font-medium">{profile.startWeight} kg</span>
                    </div>
                    <div className="flex justify-between border-b pb-2">
                        <span className="text-slate-500">目标体重</span>
                        <span className="font-medium">{profile.targetWeight} kg</span>
                    </div>
                    <div className="flex justify-between">
                        <span className="text-slate-500">注射日</span>
                        <span className="font-medium text-rose-500">{profile.medicationDay}</span>
                    </div>
                </div>
                 <p className="text-xs text-slate-400 mt-8 max-w-xs">
                    免责声明：此应用程序仅用于健康跟踪，不提供医疗建议。有关您的药物治疗，请咨询医生。
                </p>
            </div>
        );
      default:
        return <Dashboard logs={logs} userProfile={profile} onAddLog={handleAddLog} />;
    }
  };

  return (
    <div className="min-h-screen bg-rose-50/50 text-slate-800 font-sans max-w-md mx-auto shadow-2xl overflow-hidden relative">
        {/* Top Status Bar Decoration (Mobile feel) */}
        <div className="h-1 bg-gradient-to-r from-rose-300 via-orange-200 to-rose-300 w-full"></div>
        
        <main className="h-screen overflow-y-auto no-scrollbar scroll-smooth">
            {renderContent()}
        </main>

        <Navigation currentView={view} setView={setView} />
    </div>
  );
}