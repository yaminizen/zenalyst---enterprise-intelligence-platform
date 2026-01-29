
import React, { useState, useRef, useEffect } from 'react';
import { Send, User, Bot, Loader2, BrainCircuit, Activity, ShieldCheck, Terminal, Cpu, Zap } from 'lucide-react';
import { getZenalystResponse } from '../services/geminiService';
import { Message } from '../types';

const MetricCard: React.FC<{ title: string; value: string; isPositive: boolean; icon: React.ReactNode }> = ({ title, value, isPositive, icon }) => (
  <div className="bg-white border border-black/5 p-6 rounded-2xl hover:border-[#386641]/30 transition-all group shadow-sm">
    <div className="flex items-center gap-4 mb-4">
      <div className={`p-2 rounded-lg border ${isPositive ? 'text-[#386641] border-[#386641]/10 bg-[#386641]/5' : 'text-[#EC1F27] border-[#EC1F27]/10 bg-[#EC1F27]/5'}`}>
        {icon}
      </div>
      <div className="text-[#8C8B8E] text-[9px] font-tech font-bold uppercase tracking-[0.3em]">{title}</div>
    </div>
    <div className="text-2xl font-tech font-bold text-[#201D1E]">{value}</div>
  </div>
);

const ZenChat: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: "Zenforce Core v3.1 online. Neural fabric synchronized. Awaiting decision inquiry." }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;
    const userMessage: Message = { role: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);
    const response = await getZenalystResponse(input);
    const assistantMessage: Message = { role: 'assistant', content: response };
    setMessages(prev => [...prev, assistantMessage]);
    setIsLoading(false);
  };

  return (
    <div className="w-full max-w-7xl mx-auto bg-white border border-black/5 rounded-[3rem] shadow-2xl flex flex-col lg:flex-row h-[800px] relative overflow-hidden">
      {/* Sidebar - System Status */}
      <div className="w-full lg:w-[380px] bg-[#FAF5E6] border-r border-black/5 p-8 flex flex-col gap-6 overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <Activity size={18} className="text-[#386641]" />
            <span className="text-[10px] font-tech font-bold text-[#201D1E] uppercase tracking-[0.4em]">Node Diagnostics</span>
          </div>
          <div className="w-2.5 h-2.5 rounded-full bg-[#386641] animate-pulse shadow-[0_0_10px_rgba(56,102,65,0.5)]"></div>
        </div>

        <MetricCard title="Reasoning Flux" value="94.2 TFLOPS" isPositive={true} icon={<Cpu size={16} />} />
        <MetricCard title="Logic Precision" value="100.00%" isPositive={true} icon={<ShieldCheck size={16} />} />
        <MetricCard title="Data Sync" value="LIVE" isPositive={true} icon={<Activity size={16} />} />

        <div className="mt-auto p-6 bg-white border border-black/5 rounded-3xl shadow-sm">
          <div className="flex items-center gap-4">
             <div className="w-12 h-12 bg-[#201D1E] text-[#FFDE16] rounded-xl flex items-center justify-center shadow-lg">
                <BrainCircuit size={24} />
             </div>
             <div>
                <div className="text-[11px] font-tech font-bold text-[#201D1E] uppercase tracking-widest">Reasoning V3</div>
                <div className="text-[9px] text-[#386641] font-tech font-bold uppercase tracking-widest mt-1">Operational</div>
             </div>
          </div>
        </div>
      </div>

      {/* Main Chat Interface */}
      <div className="flex-1 flex flex-col bg-white">
        <div className="px-10 py-8 bg-white border-b border-black/5 flex items-center justify-between">
          <div className="flex items-center gap-4">
              <Terminal size={18} className="text-[#386641]" />
              <span className="text-[11px] font-tech font-bold text-[#201D1E] uppercase tracking-[0.4em]">Zenforce Intelligence Terminal</span>
          </div>
          <div className="hidden sm:block text-[9px] text-[#8C8B8E] font-tech font-bold uppercase tracking-widest bg-[#FAF5E6] px-4 py-2 rounded-full border border-black/5">
            NODE-ID: ZN-442-99
          </div>
        </div>

        <div ref={scrollRef} className="flex-1 overflow-y-auto p-10 space-y-10 scroll-smooth no-scrollbar">
          {messages.map((msg, i) => (
            <div key={i} className={`flex gap-6 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center border transition-all shrink-0 shadow-lg ${
                msg.role === 'user' ? 'bg-[#386641] border-[#386641] text-white' : 'bg-white border-black/5 text-[#EC1F27]'
              }`}>
                {msg.role === 'user' ? <User size={20} /> : <Bot size={20} />}
              </div>
              <div className={`max-w-[80%] p-8 rounded-3xl border ${
                msg.role === 'user' 
                ? 'bg-[#FAF5E6] border-black/5 text-[#201D1E] rounded-tr-none' 
                : 'bg-white border-black/10 text-[#201D1E] font-medium leading-relaxed rounded-tl-none shadow-sm'
              }`}>
                  <div className="whitespace-pre-wrap text-sm leading-relaxed">{msg.content}</div>
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex gap-6">
              <div className="w-12 h-12 bg-white border border-black/10 rounded-2xl flex items-center justify-center text-[#EC1F27] shadow-lg">
                <Bot size={20} />
              </div>
              <div className="bg-[#FAF5E6] border border-black/5 p-8 rounded-3xl rounded-tl-none flex items-center gap-6">
                <Loader2 size={24} className="animate-spin text-[#386641]" />
                <span className="text-[11px] font-tech font-bold text-[#201D1E] uppercase tracking-widest">Synthesizing Decision Logic...</span>
              </div>
            </div>
          )}
        </div>

        <div className="p-10 bg-white border-t border-black/5">
          <div className="flex gap-4 relative">
            <input 
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Query the workforce (e.g., 'Analyze Q3 revenue drift')..."
              className="flex-1 bg-[#FAF5E6] border border-black/5 rounded-2xl px-10 py-6 text-sm focus:outline-none focus:border-[#386641]/30 transition-all placeholder:text-[#8C8B8E]/50 text-[#201D1E] font-tech shadow-inner"
            />
            <button 
              onClick={handleSend}
              disabled={isLoading || !input.trim()}
              className="px-10 rounded-2xl bg-[#201D1E] text-white hover:bg-[#386641] disabled:opacity-50 flex items-center justify-center transition-all active:scale-95 shadow-xl group"
            >
              <Send size={20} strokeWidth={2.5} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </button>
          </div>
          <div className="mt-6 flex justify-center gap-8 opacity-40">
             {['Explainable AI', 'Deterministic Trace', 'Unified Fabric'].map(tag => (
               <span key={tag} className="text-[8px] font-tech font-bold uppercase tracking-[0.3em]">{tag}</span>
             ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ZenChat;
