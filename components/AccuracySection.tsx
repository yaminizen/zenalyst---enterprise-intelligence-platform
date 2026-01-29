
import React, { useState, useEffect, useRef } from 'react';
import { 
  Database, Layers, Activity, Split, RefreshCw, 
  ShieldCheck, Terminal, Info, HelpCircle, ChevronRight, 
  Search, Lock, CheckCircle2, AlertCircle
} from 'lucide-react';

const protocolSteps = [
  {
    id: "METADATA_ANCHOR",
    title: "Semantic Schema Anchoring",
    short: "LLM sees exact schema, not guesses",
    detail: "Every query is grounded in your specific database dictionary. We don't ask the AI to guess; we provide the exact technical roadmap of your business logic.",
    status: "Verified",
    latency: "4ms",
    icon: <Database className="text-[#386641]" />
  },
  {
    id: "CONSENSUS_ENGINE",
    title: "Consensus-Driven Verification",
    short: "4 LLM passes with validation at each stage",
    detail: "We use a multi-model arbiter system. One model writes, a second audits, a third verifies the math, and a fourth ensures the answer matches user persona permissions.",
    status: "Encrypted",
    latency: "112ms",
    icon: <Layers className="text-[#EC1F27]" />
  },
  {
    id: "AUTO_REPAIR",
    title: "Autonomous Logic Correction",
    short: "Automatic error detection and self-healing",
    detail: "Our 'Self-Healing SQL' layer catches execution errors in milliseconds, identifies the syntax drift, and re-routes the logic for 100% valid results.",
    status: "Active",
    latency: "28ms",
    icon: <RefreshCw className="text-[#FFDE16]" />
  },
  {
    id: "CONTEXT_ISOLATION",
    title: "Isolated Context Sovereignty",
    short: "Structured + Unstructured data handled separately",
    detail: "We never 'bleed' context. SQL-deterministic math and Vector-semantic searches run on parallel, isolated pipelines to prevent cross-contamination of truth.",
    status: "Isolated",
    latency: "0.2ms",
    icon: <Split className="text-[#386641]" />
  },
  {
    id: "AMBIGUITY_GATE",
    title: "Persona-Aware Rewriting",
    short: "Ambiguous queries clarified before processing",
    detail: "If you ask for 'Revenue', our gate identifies 4 possible definitions and clarifies based on your specific department (Finance vs Sales) before firing a single query.",
    status: "Awaiting Input",
    latency: "15ms",
    icon: <Terminal className="text-[#201D1E]" />
  }
];

const AccuracySection: React.FC = () => {
  const [activeStep, setActiveStep] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <section className="py-44 bg-[#F8F9FA] relative overflow-hidden font-tech">
      <div className="absolute inset-0 grid-pattern opacity-[0.05] pointer-events-none" />
      
      {/* Background Technical Noise */}
      <div className="absolute top-0 right-0 p-20 opacity-5 pointer-events-none text-[8px] font-tech leading-tight hidden lg:block">
        {Array.from({ length: 40 }).map((_, i) => (
          <div key={i}>0x{Math.random().toString(16).slice(2, 10).toUpperCase()} - SYNC_OK - LATE_{Math.floor(Math.random()*20)}ms</div>
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* The Interrogation Header */}
        <div className="flex flex-col lg:flex-row gap-16 mb-40 items-center">
          <div className="lg:w-1/2">
            <div className="inline-flex items-center gap-2 mb-6 text-[10px] font-bold text-[#8C8B8E] uppercase tracking-[0.4em]">
              <HelpCircle size={14} className="text-[#EC1F27]" />
              Critical Inquiry
            </div>
            <div className="relative group">
              <div className="absolute -inset-4 bg-white rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity blur-xl shadow-2xl" />
              <div className="relative p-10 bg-[#201D1E] text-white rounded-[2.5rem] shadow-2xl overflow-hidden">
                <div className="absolute top-0 right-0 p-8 text-white/5"><Search size={120} /></div>
                <h2 className="text-3xl md:text-5xl font-bold uppercase tracking-tight leading-none mb-4 relative z-10">
                  "How can we <span className="text-[#FFDE16]">trust</span> the output?"
                </h2>
                <div className="flex items-center gap-4 text-[11px] font-tech text-[#8C8B8E] tracking-widest relative z-10">
                  <div className="w-2 h-2 rounded-full bg-[#EC1F27] animate-pulse" />
                  QUERY STATUS: PENDING VERIFICATION
                </div>
              </div>
            </div>
          </div>

          <div className="lg:w-1/2">
             <div className="p-10 border-l-4 border-[#386641] bg-white/50 backdrop-blur-sm rounded-r-[3rem] shadow-sm">
                <div className="flex items-center gap-3 mb-6 text-[#386641]">
                  <ShieldCheck size={20} />
                  <span className="text-[11px] font-bold uppercase tracking-[0.4em]">Architect's Protocol</span>
                </div>
                <p className="text-[#201D1E]/70 text-lg md:text-xl font-medium leading-relaxed italic">
                  Truth isn't a promise; it's a process. We don't claim 100% accuracy through magic—we achieve it through a <span className="text-black font-black not-italic">Rigid Verification Pipeline</span> that audits every token against physical database reality.
                </p>
             </div>
          </div>
        </div>

        {/* The Protocol Pipeline */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left: Logic Gates List */}
          <div className="lg:col-span-5 space-y-3">
            {protocolSteps.map((step, idx) => (
              <div 
                key={step.id}
                onMouseEnter={() => setActiveStep(idx)}
                className={`group cursor-pointer p-6 rounded-2xl border transition-all duration-300 flex items-center gap-6 ${
                  activeStep === idx 
                  ? 'bg-white border-[#386641] shadow-xl translate-x-4' 
                  : 'bg-white/40 border-black/5 opacity-60 hover:opacity-100 hover:bg-white'
                }`}
              >
                <div className={`w-12 h-12 rounded-xl bg-[#F8F9FA] flex items-center justify-center border border-black/5 group-hover:scale-110 transition-transform ${activeStep === idx ? 'shadow-inner text-[#386641]' : 'text-[#8C8B8E]'}`}>
                  {step.icon}
                </div>
                <div className="flex-1">
                  <div className="text-[9px] font-tech font-bold text-[#8C8B8E] uppercase tracking-widest mb-1">Gate {idx + 1}</div>
                  <h4 className="text-sm font-bold text-[#201D1E] uppercase tracking-tight">{step.title}</h4>
                </div>
                {activeStep === idx && <ChevronRight size={18} className="text-[#386641] animate-in slide-in-from-left-2 duration-300" />}
              </div>
            ))}
          </div>

          {/* Right: Technical Deep-Dive View */}
          <div className="lg:col-span-7">
            <div className="h-full bg-white border border-black/5 rounded-[3rem] shadow-2xl p-12 relative overflow-hidden flex flex-col justify-between">
              {/* Animated Scan Line */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#386641]/20 to-transparent animate-[scan_3s_linear_infinite]" />
              
              <div className="relative z-10">
                <div className="flex justify-between items-start mb-12">
                  <div className="flex items-center gap-4">
                    <div className="px-3 py-1 bg-[#386641]/5 rounded border border-[#386641]/10 text-[10px] font-tech text-[#386641] font-bold">
                      NODE_{protocolSteps[activeStep].id}
                    </div>
                    <div className="flex items-center gap-2">
                       <CheckCircle2 size={12} className="text-[#386641]" />
                       <span className="text-[10px] font-tech text-[#8C8B8E] uppercase">{protocolSteps[activeStep].status}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-[9px] font-tech text-[#8C8B8E] block">latency_impact</span>
                    <span className="text-xl font-bold text-[#201D1E] tracking-tighter">{protocolSteps[activeStep].latency}</span>
                  </div>
                </div>

                <div className="mb-12">
                  <h3 className="text-4xl font-bold text-[#201D1E] uppercase tracking-tighter mb-4 leading-none">
                    {protocolSteps[activeStep].title}
                  </h3>
                  <div className="h-1.5 w-full bg-[#F8F9FA] rounded-full overflow-hidden mb-8">
                    <div 
                      className="h-full bg-[#386641] transition-all duration-1000 ease-out" 
                      style={{ width: `${(activeStep + 1) * 20}%` }}
                    />
                  </div>
                  <p className="text-xl text-[#201D1E] font-medium leading-relaxed italic border-l-2 border-[#EC1F27] pl-6 mb-8">
                    {protocolSteps[activeStep].short}
                  </p>
                  <p className="text-[#8C8B8E] text-base leading-relaxed">
                    {protocolSteps[activeStep].detail}
                  </p>
                </div>
              </div>

              <div className="pt-12 border-t border-black/5 flex items-center justify-between">
                <div className="flex gap-4">
                   <div className="flex flex-col gap-1">
                      <span className="text-[8px] font-tech font-bold text-black/20 uppercase tracking-widest">Confidence Score</span>
                      <div className="flex gap-0.5">
                        {[1,2,3,4,5].map(b => (
                          <div key={b} className={`h-4 w-1.5 rounded-sm ${b <= 4 ? 'bg-[#386641]' : 'bg-black/5 animate-pulse'}`} />
                        ))}
                      </div>
                   </div>
                   <div className="flex flex-col gap-1">
                      <span className="text-[8px] font-tech font-bold text-black/20 uppercase tracking-widest">Traceability</span>
                      <div className="text-[10px] font-bold text-[#386641] uppercase tracking-tight">Level 5 (Auditable)</div>
                   </div>
                </div>
                <div className="text-[9px] font-tech text-[#8C8B8E] uppercase tracking-widest flex items-center gap-2">
                  <Activity size={12} /> Live Verification Trace Enabled
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Technical Metadata */}
        <div className="mt-32 border-t border-black/5 pt-12 flex flex-col md:flex-row justify-between items-center opacity-30 italic">
          <div className="flex items-center gap-8">
            <span className="text-[10px] font-bold uppercase tracking-[0.3em]">Protocol_v.12.0.4</span>
            <span className="text-[10px] font-bold uppercase tracking-[0.3em]">SHA-256 Verified</span>
            <span className="text-[10px] font-bold uppercase tracking-[0.3em]">Deterministic Seed: 0x4f2..e12</span>
          </div>
          <div className="text-[10px] font-black uppercase tracking-tighter">Zenforce Governance Architecture</div>
        </div>
      </div>

      <style>{`
        @keyframes scan {
          0% { transform: translateY(0); opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { transform: translateY(600px); opacity: 0; }
        }
      `}</style>
    </section>
  );
};

export default AccuracySection;
