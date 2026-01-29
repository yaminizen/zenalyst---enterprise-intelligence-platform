
import React from 'react';
import { 
  Zap, ShieldCheck, Database, Binary, 
  Cpu, Search, Activity, Lock,
  ArrowRight, Sparkles, CheckCircle2
} from 'lucide-react';

const WhyZenalyst: React.FC = () => {
  const cards = [
    {
      title: "Logic > Language",
      tag: "Deterministic Core",
      desc: "Standard LLMs guess. Zenalyst calculates. Our hybrid reasoning engine forces every output through a deterministic verification gate.",
      icon: <Binary className="text-[#386641]" />,
      accent: "border-[#386641]/20",
      bg: "bg-[#386641]/5",
      stats: "0% Hallucination"
    },
    {
      title: "No-ETL Architecture",
      tag: "Live Sync",
      desc: "Stop moving data. Zenalyst reasons directly on your production systems, eliminating the latency and failure risk of legacy data warehouses.",
      icon: <Database className="text-[#EC1F27]" />,
      accent: "border-[#EC1F27]/20",
      bg: "bg-[#EC1F27]/5",
      stats: "Real-time Access"
    },
    {
      title: "Sovereign Trust",
      tag: "Privacy First",
      desc: "Your data stays yours. We use a Zero-Training protocol—we never use your proprietary information to train external or base models.",
      icon: <Lock className="text-[#201D1E]" />,
      accent: "border-black/10",
      bg: "bg-black/5",
      stats: "ISO 27001 Certified"
    },
    {
      title: "Cross-System Sync",
      tag: "Unified Fabric",
      desc: "Unify the reasoning between SAP (Finance), Jira (Delivery), and Salesforce (CRM) into one auditable source of truth.",
      icon: <Cpu className="text-[#FFDE16]" />,
      accent: "border-[#FFDE16]/40",
      bg: "bg-[#FAF5E6]",
      stats: "200+ Connectors"
    }
  ];

  return (
    <section className="py-44 bg-white relative overflow-hidden font-tech">
      <div className="absolute inset-0 grid-pattern opacity-[0.03] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-24 reveal-on-scroll">
          <div className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 bg-black/5 rounded-full border border-black/5">
            <Sparkles size={14} className="text-[#386641]" />
            <span className="text-[10px] font-bold text-[#201D1E] uppercase tracking-[0.4em]">The Zenalyst Mandate</span>
          </div>
          <h2 className="text-6xl md:text-8xl font-bold uppercase tracking-tighter text-[#201D1E] leading-none mb-8">
            Why <span className="text-[#386641]">Zenalyst?</span>
          </h2>
          <p className="text-[#8C8B8E] max-w-2xl mx-auto text-xl font-medium leading-relaxed italic">
            "We built the layer that conventional AI missed: Deterministic reasoning for high-stakes enterprise decisions."
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {cards.map((card, i) => (
            <div 
              key={i} 
              className={`group relative p-12 rounded-[3.5rem] border ${card.accent} transition-all duration-700 hover:shadow-[0_50px_100px_-20px_rgba(0,0,0,0.1)] hover:bg-white bg-white overflow-hidden`}
            >
              <div className={`absolute top-0 right-0 p-16 opacity-[0.03] group-hover:scale-110 transition-transform duration-1000`}>
                {React.cloneElement(card.icon as React.ReactElement, { size: 240 })}
              </div>
              
              <div className="relative z-10">
                <div className="flex items-start justify-between mb-12">
                  <div className={`w-16 h-16 rounded-2xl ${card.bg} flex items-center justify-center transition-all duration-500 group-hover:scale-110`}>
                    {React.cloneElement(card.icon as React.ReactElement, { size: 32, strokeWidth: 1.5 })}
                  </div>
                  <div className="text-right">
                    <div className="text-[8px] font-bold text-[#8C8B8E] uppercase tracking-[0.4em] mb-1">Performance Metric</div>
                    <div className="text-sm font-bold text-[#201D1E] uppercase tracking-widest">{card.stats}</div>
                  </div>
                </div>

                <div className="mb-8">
                  <span className="text-[10px] font-bold text-[#386641] uppercase tracking-[0.4em] mb-2 block">{card.tag}</span>
                  <h3 className="text-3xl font-bold text-[#201D1E] uppercase tracking-tighter mb-4">{card.title}</h3>
                  <p className="text-base text-[#8C8B8E] leading-relaxed font-medium max-w-md">
                    {card.desc}
                  </p>
                </div>

                <div className="pt-8 border-t border-black/5 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 size={14} className="text-[#386641]" />
                    <span className="text-[9px] font-bold text-[#201D1E] uppercase tracking-widest">Protocol Verified</span>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-black/5 flex items-center justify-center group-hover:bg-[#201D1E] group-hover:text-white transition-all">
                    <ArrowRight size={18} className="transition-transform group-hover:translate-x-0.5" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Global HUD Stat Row */}
        <div className="mt-24 pt-24 border-t border-black/5 grid grid-cols-2 md:grid-cols-4 gap-12">
          {[
            { label: 'Latency', val: '42ms' },
            { label: 'Integrity', val: '100%' },
            { label: 'Connectors', val: '200+' },
            { label: 'Hallucination', val: '0.00%' }
          ].map((stat, i) => (
            <div key={i} className="text-center md:text-left">
              <div className="text-[9px] font-bold text-[#8C8B8E] uppercase tracking-[0.5em] mb-2">{stat.label}</div>
              <div className="text-3xl font-bold text-[#201D1E] uppercase tracking-tighter">{stat.val}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyZenalyst;
