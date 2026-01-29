
import React from 'react';
import { X, Check, Zap, ShieldCheck, Activity, Layers, Cpu } from 'lucide-react';

const EdgeColumn: React.FC<{
  title: string;
  subtitle?: string;
  items: string[];
  type: 'negative' | 'positive';
  isCenter?: boolean;
}> = ({ title, subtitle, items, type, isCenter }) => (
  <div className={`relative p-10 rounded-[3rem] transition-all duration-700 flex flex-col h-full ${
    isCenter 
    ? 'bg-[#386641] text-white shadow-[0_80px_120px_-20px_rgba(56,102,65,0.4)] scale-[1.03] lg:scale-105 z-10 border-2 border-[#FFDE16]/40' 
    : 'bg-white border border-black/5 text-[#201D1E] opacity-95 hover:opacity-100 hover:shadow-xl'
  }`}>
    {isCenter && (
      <div className="absolute -top-5 left-1/2 -translate-x-1/2 px-6 py-2 bg-[#FFDE16] text-[#201D1E] rounded-full text-[10px] font-tech font-bold uppercase tracking-[0.4em] shadow-xl whitespace-nowrap">
        The Sovereign Sweet Spot
      </div>
    )}
    
    <div className="mb-14">
      <h3 className={`text-2xl font-tech font-bold uppercase tracking-tight mb-2 ${isCenter ? 'text-[#FFDE16]' : 'text-[#201D1E]'}`}>
        {title}
      </h3>
      {subtitle && <p className={`text-[9px] font-tech font-bold uppercase tracking-[0.25em] ${isCenter ? 'text-white/50' : 'text-[#8C8B8E]'}`}>{subtitle}</p>}
    </div>

    <ul className="space-y-7 flex-1">
      {items.map((item, idx) => (
        <li key={idx} className="flex gap-4 items-start group/item">
          <div className={`mt-1 shrink-0 w-5 h-5 rounded-full flex items-center justify-center transition-transform group-hover/item:scale-110 ${
            type === 'positive' ? 'bg-[#FFDE16] text-[#201D1E]' : 'bg-black/5 text-[#EC1F27]'
          }`}>
            {type === 'positive' ? <Check size={11} strokeWidth={4} /> : <X size={11} strokeWidth={4} />}
          </div>
          <span className={`text-sm font-tech font-bold leading-tight uppercase tracking-tight ${isCenter ? 'text-white' : 'text-[#8C8B8E] group-hover/item:text-[#201D1E]'}`}>
            {item}
          </span>
        </li>
      ))}
    </ul>

    {isCenter && (
      <div className="mt-14 pt-8 border-t border-white/10 flex items-center justify-between">
         <div className="flex flex-col">
            <span className="text-[8px] font-tech font-bold text-white/40 uppercase tracking-widest">Architectural Edge</span>
            <span className="text-xs font-tech font-bold text-[#FFDE16] uppercase">Deterministic Core</span>
         </div>
         <div className="relative">
            <Zap size={28} className="text-[#FFDE16] animate-pulse" />
            <div className="absolute inset-0 bg-[#FFDE16] rounded-full blur-xl opacity-20 animate-ping" />
         </div>
      </div>
    )}
  </div>
);

const CategoricalEdge: React.FC = () => {
  return (
    <section className="py-56 bg-[#F8F9FA] relative overflow-hidden font-tech">
      <div className="absolute inset-0 grid-pattern opacity-[0.04] pointer-events-none" />
      
      {/* Background Decorative Layer */}
      <div className="absolute -top-40 -right-40 w-[600px] h-[600px] bg-[#386641]/5 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start mb-32">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 mb-8 px-4 py-1 bg-[#386641]/5 rounded-lg border border-[#386641]/10">
              <ShieldCheck size={14} className="text-[#386641]" />
              <span className="text-[10px] font-bold text-[#386641] uppercase tracking-[0.4em]">Protocol Classification</span>
            </div>
            <h2 className="text-7xl md:text-9xl font-bold uppercase tracking-tighter leading-[0.8] text-[#201D1E] mb-10">
              Why <br/><span className="text-[#386641]">Zenalyst?</span>
            </h2>
            <p className="text-xl md:text-3xl font-bold text-[#201D1E] uppercase tracking-tighter">
              We're defining a <span className="px-3 py-1 bg-[#FFDE16] rounded-xl">new category</span> of intelligence
            </p>
          </div>
          <div className="lg:col-span-5 pt-12">
            <div className="p-10 bg-white border border-black/5 rounded-[3rem] shadow-sm relative group overflow-hidden">
               <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:scale-110 transition-transform duration-700">
                 <Layers size={100} />
               </div>
               <p className="text-[#8C8B8E] text-lg leading-relaxed font-medium italic relative z-10">
                "We don't just bridge silos; we dissolve them. Zenalyst applies a logic-first architecture that teaches machines to reason with the mathematical rigor of a CFO."
               </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          <EdgeColumn 
            title="Market AI tools"
            subtitle="Probabilistic Wrappers"
            type="negative"
            items={[
              "Hallucination on financial math",
              "Brittle single-file context windows",
              "Probabilistic (Guessing) logic",
              "Siloed from production ERP/CRM",
              "Proprietary data fed to external models"
            ]}
          />

          <EdgeColumn 
            isCenter
            title="Zenalyst"
            subtitle="Deterministic Intelligence"
            type="positive"
            items={[
              "100% Mathematical accuracy gate",
              "Unified Structured + Unstructured Fabric",
              "Logic applied directly on live sources",
              "Metadata-only reading (Privacy First)",
              "Improves with every workflow executed"
            ]}
          />

          <EdgeColumn 
            title="Legacy BI"
            subtitle="Static Dashboards"
            type="negative"
            items={[
              "Reactive, historical reporting only",
              "Fragile, manual ETL pipelines",
              "Zero autonomous reasoning logic",
              "Weeks of delay for new insights",
              "High maintenance data engineering"
            ]}
          />
        </div>

        <div className="mt-32 pt-20 border-t border-black/5 flex flex-col md:flex-row justify-between items-center gap-12">
           <div className="flex gap-16">
              <div className="flex flex-col gap-1">
                <span className="text-[8px] font-bold text-[#8C8B8E] uppercase tracking-[0.4em]">Fabric Uptime</span>
                <span className="text-xl font-bold text-[#386641] tracking-tighter">99.999%</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-[8px] font-bold text-[#8C8B8E] uppercase tracking-[0.4em]">Reasoning Latency</span>
                <span className="text-xl font-bold text-[#201D1E] tracking-tighter">&lt; 42ms</span>
              </div>
           </div>
           <div className="flex items-center gap-6">
              <div className="px-6 py-2 bg-black/5 rounded-full text-[9px] font-bold uppercase tracking-[0.3em] text-[#201D1E]">
                Active Protocol: 0xZN_DEEP_FABRIC
              </div>
              <div className="w-2.5 h-2.5 rounded-full bg-[#386641] animate-pulse" />
           </div>
        </div>
      </div>
    </section>
  );
};

export default CategoricalEdge;
