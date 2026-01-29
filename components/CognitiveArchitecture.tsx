import React, { useState, useRef, useCallback } from 'react';
import { 
  Database, ShieldCheck, Zap, Cpu, Terminal, 
  Workflow, Binary, Activity, Layers,
  CheckCircle2, Search, Eye, FileCode
} from 'lucide-react';
import Typewriter from './Typewriter';

const ArchitectureStage: React.FC<{ 
  title: string; 
  icon: React.ReactNode; 
  active: boolean; 
  onEnter: () => void;
  children: React.ReactNode;
}> = ({ title, icon, active, onEnter, children }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const tiltX = (y - centerY) / 10;
    const tiltY = (centerX - x) / 10;
    setTilt({ x: tiltX, y: tiltY });
  }, []);

  const handleMouseLeave = useCallback(() => {
    setTilt({ x: 0, y: 0 });
  }, []);

  return (
    <div 
      ref={cardRef}
      onMouseEnter={onEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative p-8 rounded-[2.5rem] border transition-all duration-500 flex flex-col h-full perspective-[1000px] ${
        active 
        ? 'bg-white border-[#386641] shadow-2xl scale-[1.02] z-20' 
        : 'bg-[#F8F9FA] border-black/5 opacity-60 grayscale hover:grayscale-0'
      }`}
      style={{ 
        transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        transformStyle: 'preserve-3d'
      }}
    >
      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-colors ${active ? 'bg-[#386641] text-white shadow-lg' : 'bg-black/5 text-[#8C8B8E]'}`} style={{ transform: 'translateZ(30px)' }}>
        {icon}
      </div>
      <h4 className="text-xl font-tech font-bold text-[#201D1E] uppercase tracking-tighter mb-4" style={{ transform: 'translateZ(20px)' }}>{title}</h4>
      <div className="flex-1" style={{ transform: 'translateZ(10px)' }}>
        {children}
      </div>
      {active && (
        <div className="absolute top-4 right-4 animate-pulse">
          <Activity size={14} className="text-[#386641]" />
        </div>
      )}
    </div>
  );
};

const CognitiveArchitecture: React.FC = () => {
  const [activeStage, setActiveStage] = useState(0);

  const stages = [
    {
      title: "Metadata Context Layer",
      icon: <Database size={24} />,
      desc: "PostgreSQL schema mapping into rich semantic context.",
      details: [
        { label: "Schema Anchoring", val: "MetadataGenerator V4" },
        { label: "Cardinality", val: "Relationship Detection" },
        { label: "Context", val: "Rich LLM Token Injection" }
      ]
    },
    {
      title: "Query Orchestration",
      icon: <Workflow size={24} />,
      desc: "Intent classification and parallel routing logic.",
      details: [
        { label: "Intent", val: "Classification Gate" },
        { label: "Splitting", val: "Structured vs Unstructured" },
        { label: "Parallel", val: "Simultaneous Pipe Execution" }
      ]
    },
    {
      title: "4-Pass SQL Engine",
      icon: <Cpu size={24} />,
      desc: "Deterministic generation without hallucinations.",
      details: [
        { label: "Analysis", val: "Business Intent Mapping" },
        { label: "Generation", val: "Date Arithmetic & Joins" },
        { label: "Validation", val: "Syntax & Cardinality Fix" }
      ]
    },
    {
      title: "Safety & Self-Heal",
      icon: <ShieldCheck size={24} />,
      desc: "Final verification and autonomous error repair.",
      details: [
        { label: "SQL Safe", val: "Pre-Execution Guardrails" },
        { label: "Self-Heal", val: "Auto-Retry with Logic Fix" },
        { label: "Audit", val: "Immutable Trail Generation" }
      ]
    }
  ];

  return (
    <section className="py-44 bg-[#F8F9FA] relative overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-[0.03] pointer-events-none" />
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-32">
          <div className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 bg-[#FAF5E6] rounded-full border border-[#FFDE16]/30">
            <Layers size={14} className="text-[#386641]" />
            <span className="text-[10px] font-tech font-bold text-[#201D1E] uppercase tracking-[0.4em]">Core Engineering Protocol</span>
          </div>
          <Typewriter as="h2" text="Cognitive Architecture" className="text-5xl md:text-8xl font-tech font-bold uppercase tracking-tighter mb-8 leading-[0.85] text-[#201D1E] block" delay={50} />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch relative">
          {stages.map((stage, idx) => (
            <ArchitectureStage key={idx} title={stage.title} icon={stage.icon} active={activeStage === idx} onEnter={() => setActiveStage(idx)}>
              <p className="text-[#8C8B8E] text-xs font-medium mb-8 min-h-[40px]">
                {activeStage === idx ? <Typewriter text={stage.desc} delay={15} /> : stage.desc}
              </p>
              <div className="space-y-4">
                {stage.details.map((detail, dIdx) => (
                  <div key={dIdx} className="flex flex-col gap-1 border-l-2 border-black/5 pl-4 py-1 transition-all hover:border-[#386641]">
                    <span className="text-[8px] font-tech font-bold text-[#8C8B8E] uppercase tracking-widest">{detail.label}</span>
                    <span className="text-[10px] font-tech font-bold text-[#201D1E] uppercase">{detail.val}</span>
                  </div>
                ))}
              </div>
            </ArchitectureStage>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CognitiveArchitecture;