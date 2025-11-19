import React from 'react';
import { View } from '../types';
import { Home, MessageCircleHeart, BookOpen, User } from 'lucide-react';

interface NavigationProps {
  currentView: View;
  setView: (view: View) => void;
}

export const Navigation: React.FC<NavigationProps> = ({ currentView, setView }) => {
  const navItems = [
    { view: View.DASHBOARD, icon: Home, label: '主页' },
    { view: View.CHAT, icon: MessageCircleHeart, label: 'Lumi' },
    { view: View.TIPS, icon: BookOpen, label: '指南' },
    { view: View.PROFILE, icon: User, label: '我的' },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-md border-t border-rose-100 pb-6 pt-3 px-6 shadow-lg z-50">
      <div className="flex justify-between items-center max-w-md mx-auto">
        {navItems.map((item) => {
          const isActive = currentView === item.view;
          return (
            <button
              key={item.view}
              onClick={() => setView(item.view)}
              className={`flex flex-col items-center space-y-1 transition-colors duration-200 ${
                isActive ? 'text-rose-500' : 'text-slate-400 hover:text-rose-300'
              }`}
            >
              <item.icon size={24} strokeWidth={isActive ? 2.5 : 2} />
              <span className="text-[10px] font-medium">{item.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};