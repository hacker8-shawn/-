import React, { useState, useEffect, useRef } from 'react';
import { ChatMessage } from '../types';
import { getGeminiChatResponse } from '../services/geminiService';
import { Send, Sparkles, Loader2 } from 'lucide-react';

interface WellnessChatProps {
  history: ChatMessage[];
  setHistory: React.Dispatch<React.SetStateAction<ChatMessage[]>>;
}

export const WellnessChat: React.FC<WellnessChatProps> = ({ history, setHistory }) => {
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [history, isLoading]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: input,
      timestamp: Date.now(),
    };

    setHistory(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    const responseText = await getGeminiChatResponse(history, input);

    const aiMsg: ChatMessage = {
      id: (Date.now() + 1).toString(),
      role: 'model',
      text: responseText,
      timestamp: Date.now(),
    };

    setHistory(prev => [...prev, aiMsg]);
    setIsLoading(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex flex-col h-full bg-slate-50 pb-20">
      {/* Chat Header */}
      <div className="bg-white p-4 shadow-sm sticky top-0 z-10 flex items-center space-x-3">
        <div className="bg-gradient-to-br from-rose-400 to-orange-300 p-2 rounded-full">
            <Sparkles className="text-white w-5 h-5" />
        </div>
        <div>
            <h2 className="font-semibold text-slate-800">Lumi 助手</h2>
            <div className="flex items-center space-x-1">
                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                <span className="text-xs text-slate-400">在线 • 健康教练</span>
            </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {history.length === 0 && (
            <div className="text-center mt-10 space-y-4 opacity-60">
                <div className="w-16 h-16 bg-rose-100 rounded-full mx-auto flex items-center justify-center">
                    <Sparkles className="text-rose-400" />
                </div>
                <p className="text-slate-500 text-sm px-6">
                    嗨！我是 Lumi。我知道你正在平衡药物治疗和医美修复。
                    <br/><br/>
                    你可以问我：<br/>
                    "我没有食欲，该吃点什么？"<br/>
                    "昨晚睡不好，怎么办？"
                </p>
            </div>
        )}
        
        {history.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[85%] p-3 rounded-2xl text-sm leading-relaxed shadow-sm ${
                msg.role === 'user'
                  ? 'bg-rose-500 text-white rounded-br-none'
                  : 'bg-white text-slate-700 rounded-bl-none border border-slate-100'
              }`}
            >
                {/* Very basic markdown rendering for bold text */}
              {msg.text.split('\n').map((line, i) => (
                  <p key={i} className="min-h-[1rem]">{line.replace(/\*\*(.*?)\*\*/g, '$1')}</p>
              ))}
            </div>
          </div>
        ))}
        
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-white p-3 rounded-2xl rounded-bl-none shadow-sm border border-slate-100">
              <Loader2 className="w-5 h-5 text-rose-400 animate-spin" />
            </div>
          </div>
        )}
        <div ref={scrollRef} />
      </div>

      {/* Input Area */}
      <div className="p-4 bg-white border-t border-slate-100 sticky bottom-20">
        <div className="relative">
            <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="问问 Lumi..."
            className="w-full bg-slate-50 border-none rounded-2xl py-3 pl-4 pr-12 text-sm focus:ring-2 focus:ring-rose-200 focus:bg-white transition-all resize-none scrollbar-hide"
            rows={1}
            style={{ minHeight: '48px' }}
            />
            <button
            onClick={handleSend}
            disabled={!input.trim() || isLoading}
            className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-rose-500 text-white rounded-full disabled:opacity-50 hover:bg-rose-600 transition-colors shadow-md"
            >
            <Send size={16} />
            </button>
        </div>
      </div>
    </div>
  );
};