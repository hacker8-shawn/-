import React, { useState } from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { DailyLog, UserProfile } from '../types';
import { Plus, Moon, Droplets, Utensils, Sparkles } from 'lucide-react';

interface DashboardProps {
  logs: DailyLog[];
  userProfile: UserProfile;
  onAddLog: (log: Partial<DailyLog>) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ logs, userProfile, onAddLog }) => {
  // Prepare data for chart (reverse to show oldest to newest if logs are new->old)
  const chartData = [...logs].reverse().map(log => ({
    date: new Date(log.date).toLocaleDateString('zh-CN', { month: 'numeric', day: 'numeric' }),
    weight: log.weight
  })).filter(d => d.weight !== undefined);

  const todayLog: Partial<DailyLog> = logs[0] || {};
  
  return (
    <div className="pb-24 space-y-6 animate-fade-in">
      {/* Header */}
      <header className="flex justify-between items-end px-4 pt-2">
        <div>
            <h1 className="text-2xl font-serif text-slate-800">你好, {userProfile.name} ✨</h1>
            <p className="text-sm text-slate-500">旅程第 24 天</p>
        </div>
        <div className="text-right">
            <p className="text-xs text-slate-400">当前体重</p>
            <p className="text-xl font-semibold text-rose-500">{userProfile.currentWeight} kg</p>
        </div>
      </header>

      {/* Weight Trend Chart */}
      <div className="bg-white rounded-3xl p-4 shadow-sm border border-rose-50 mx-4">
        <div className="flex justify-between items-center mb-4">
            <h2 className="text-sm font-medium text-slate-600">进度</h2>
            <span className="text-xs bg-rose-100 text-rose-600 px-2 py-1 rounded-full">
                共减 {(userProfile.startWeight - userProfile.currentWeight).toFixed(1)} kg
            </span>
        </div>
        <div className="h-40 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="colorWeight" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.2}/>
                  <stop offset="95%" stopColor="#f43f5e" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#94a3b8'}} />
              <YAxis hide domain={['dataMin - 1', 'dataMax + 1']} />
              <Tooltip 
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                itemStyle={{ color: '#e11d48' }}
              />
              <Area type="monotone" dataKey="weight" stroke="#f43f5e" fillOpacity={1} fill="url(#colorWeight)" strokeWidth={3} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Daily Essentials Grid */}
      <div className="grid grid-cols-2 gap-3 mx-4">
        {/* Water Tracker */}
        <div className="bg-sky-50 p-4 rounded-3xl flex flex-col justify-between h-32 relative overflow-hidden">
            <div className="z-10">
                <div className="flex items-center space-x-2 text-sky-700 mb-1">
                    <Droplets size={18} />
                    <span className="font-medium text-sm">饮水</span>
                </div>
                <p className="text-2xl font-bold text-sky-800">{todayLog.waterIntake || 0}<span className="text-sm font-normal opacity-60">/8</span></p>
            </div>
            <button 
                onClick={() => onAddLog({ waterIntake: (todayLog.waterIntake || 0) + 1 })}
                className="absolute bottom-3 right-3 bg-white/50 hover:bg-white p-2 rounded-full text-sky-600 transition-all"
            >
                <Plus size={16} />
            </button>
            {/* Background Decoration */}
            <div className="absolute -bottom-4 -right-4 w-20 h-20 bg-sky-200 rounded-full blur-xl opacity-50"></div>
        </div>

        {/* Sleep Tracker */}
        <div className="bg-indigo-50 p-4 rounded-3xl flex flex-col justify-between h-32 relative overflow-hidden">
             <div className="z-10">
                <div className="flex items-center space-x-2 text-indigo-700 mb-1">
                    <Moon size={18} />
                    <span className="font-medium text-sm">睡眠</span>
                </div>
                <p className="text-2xl font-bold text-indigo-800">{todayLog.sleepHours || 0}<span className="text-sm font-normal opacity-60"> 小时</span></p>
            </div>
             <button 
                onClick={() => {
                    const hours = prompt("你昨晚睡了几个小时？");
                    if (hours) onAddLog({ sleepHours: parseFloat(hours) });
                }}
                className="absolute bottom-3 right-3 bg-white/50 hover:bg-white p-2 rounded-full text-indigo-600 transition-all"
            >
                <Plus size={16} />
            </button>
            <div className="absolute -bottom-4 -right-4 w-20 h-20 bg-indigo-200 rounded-full blur-xl opacity-50"></div>
        </div>
      </div>

      {/* Status Check-in */}
      <div className="mx-4 bg-white p-5 rounded-3xl shadow-sm border border-rose-50">
        <h3 className="text-sm font-medium text-slate-600 mb-3">今天感觉如何？</h3>
        <div className="flex justify-between">
            {[
                { id: 'great', label: '很棒' }, 
                { id: 'okay', label: '还好' }, 
                { id: 'tired', label: '疲惫' }, 
                { id: 'anxious', label: '焦虑' }
            ].map((item) => (
                <button
                    key={item.id}
                    onClick={() => onAddLog({ mood: item.id as any })}
                    className={`flex flex-col items-center space-y-2 p-2 rounded-xl transition-all ${todayLog.mood === item.id ? 'bg-rose-100 ring-1 ring-rose-300' : 'hover:bg-slate-50'}`}
                >
                    <span className="text-2xl">
                        {item.id === 'great' && '🥰'}
                        {item.id === 'okay' && '🙂'}
                        {item.id === 'tired' && '😴'}
                        {item.id === 'anxious' && '😰'}
                    </span>
                    <span className="text-[10px] tracking-wider text-slate-500 font-medium">{item.label}</span>
                </button>
            ))}
        </div>
      </div>

      {/* Reminder Cards */}
      <div className="mx-4 space-y-3">
        <div className="flex items-center p-4 bg-emerald-50 rounded-2xl border border-emerald-100">
            <div className="bg-emerald-100 p-2 rounded-full text-emerald-600 mr-3">
                <Utensils size={20} />
            </div>
            <div className="flex-1">
                <h4 className="text-sm font-medium text-emerald-900">蛋白质优先</h4>
                <p className="text-xs text-emerald-700">没有胃口？试着先吃 20g 蛋白质。</p>
            </div>
        </div>
        
        <div className="flex items-center p-4 bg-purple-50 rounded-2xl border border-purple-100">
            <div className="bg-purple-100 p-2 rounded-full text-purple-600 mr-3">
                <Sparkles size={20} />
            </div>
            <div className="flex-1">
                <h4 className="text-sm font-medium text-purple-900">护肤打卡</h4>
                <p className="text-xs text-purple-700">刚做完医美，记得给皮肤补水。</p>
            </div>
             <button 
                onClick={() => onAddLog({ skincareDone: !todayLog.skincareDone })}
                className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${todayLog.skincareDone ? 'bg-purple-500 border-purple-500' : 'border-purple-300'}`}
            >
                {todayLog.skincareDone && <div className="w-2 h-2 bg-white rounded-full" />}
            </button>
        </div>
      </div>
    </div>
  );
};