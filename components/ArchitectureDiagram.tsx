
import React, { useEffect, useState, useRef } from 'react';
import { 
  Database, Share2, Server, FileText, FileSpreadsheet, LayoutDashboard, 
  BarChart3, Workflow, Zap, Cpu, Target, Landmark, BookOpen, Network, 
  Binary, Brackets, ChevronRight
} from 'lucide-react';

const ArchitectureDiagram: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const center = viewportHeight / 2;
      const distance = Math.abs(rect.top + rect.height / 2 - center);
      const s = Math.max(0.9, 1.15 - (distance / viewportHeight) * 0.4);
      setScale(s);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const sources = [
    { label: "ERP / SAP", icon: <Database size={16}/>, color: "text-[#386641]", id: "src-1" },
    { label: "CRM / API", icon: <Share2 size={16}/>, color: "text-[#EC1F27]", id: "src-2" },
    { label: "DOCS / PDF", icon: <FileText size={16}/>, color: "text-[#201D1E]", id: "src-3" },
    { label: "MAIL / XLS", icon: <FileSpreadsheet size={16}/>, color: "text-[#386641]", id: "src-4" }
  ];

  const outcomes = [
    { label: "DASHBOARDS", icon: <LayoutDashboard size={16}/>, color: "text-[#386641]" },
    { label: "STRATEGY AI", icon: <Zap size={16}/>, color: "text-[#FFDE16]" },
    { label: "REPORTS", icon: <BarChart3 size={16}/>, color: "text-[#EC1F27]" },
    { label: "WORKFLOWS", icon: <Workflow size={16}/>, color: "text-[#201D1E]" }
  ];

  const coreLayers = [
    { name: "ZenForce", color: "bg-white", text: "text-black", icon: <Cpu size={24}/> },
    { name: "ZenRecon", color: "bg-[#FFDE16]", text: "text-black", icon: <Target size={24}/> },
    { name: "ZenBank", color: "bg-white", text: "text-black", icon: <Landmark size={24}/> },
    { name: "ZenBooks", color: "bg-[#FFDE16]", text: "text-black", icon: <BookOpen size={24}/> }
  ];

  return (
    <section ref={containerRef} className="py-32 bg-[#F1F3F5] border-y border-black/5 relative overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-[0.08] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-24 reveal-on-scroll">
          <div className="inline-flex items-center gap-3 px-5 py-2 bg-white border border-black/5 text-[#EC1F27] text-[10px] font-tech font-bold uppercase tracking-[0.6em] mb-10 shadow-sm rounded-lg">
            <Network size={14} className="text-[#386641] animate-pulse" />
            <span>Deterministic Fabric Schematic v8.0</span>
          </div>
          <h2 className="text-6xl md:text-8xl font-tech font-bold uppercase tracking-tighter text-[#201D1E] leading-none mb-8">
            The Intelligence <br/> <span className="text-[#386641]">Stack</span> Flow
          </h2>
        </div>

        {/* The Three Pillar Architecture */}
        <div className="relative grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-4 items-center">
          
          {/* Pillar 1: Ingestion Sources */}
          <div className="flex flex-col gap-6 z-20">
            <div className="flex items-center gap-4 mb-6 pl-4 border-l-2 border-[#386641]">
              <Binary size={14} className="text-[#386641]" />
              <span className="text-[10px] font-tech font-bold text-[#201D1E] uppercase tracking-[0.5em]">Input Ingestion</span>
            </div>
            {sources.map((s, i) => (
              <div key={i} className="group relative p-6 bg-white border border-black/5 rounded-[2rem] flex items-center justify-between transition-all hover:border-[#386641]/30 hover:shadow-2xl hover:-translate-x-2">
                <div className="flex items-center gap-5">
                  <div className={`w-12 h-12 rounded-xl bg-black/5 ${s.color} flex items-center justify-center shadow-inner`}>
                    {s.icon}
                  </div>
                  <div className="text-[11px] font-tech font-bold text-[#201D1E] uppercase tracking-widest">{s.label}</div>
                </div>
                <div className="w-2 h-2 rounded-full bg-[#386641]/20 group-hover:bg-[#386641] transition-colors" />
              </div>
            ))}
          </div>

          {/* Pillar 2: The Core Processing Layer (3D) */}
          <div className="relative flex flex-col items-center justify-center min-h-[600px] py-20 lg:py-0">
            
            {/* Animated SVG Connections */}
            <div className="absolute inset-0 pointer-events-none">
              <svg className="w-full h-full" viewBox="0 0 400 600" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Entrance Paths */}
                {[120, 200, 280, 360].map((y, i) => (
                  <g key={`in-path-${i}`}>
                    <path d={`M 0 ${y} C 100 ${y} 150 300 200 300`} stroke="url(#grad-in)" strokeWidth="1.5" strokeDasharray="4 4" className="opacity-20" />
                    <circle r="3" fill="#386641" className="shadow-lg">
                      <animateMotion dur={`${2 + i * 0.5}s`} repeatCount="indefinite" path={`M 0 ${y} C 100 ${y} 150 300 200 300`} />
                    </circle>
                  </g>
                ))}
                
                {/* Exit Paths */}
                {[120, 200, 280, 360].map((y, i) => (
                  <g key={`out-path-${i}`}>
                    <path d={`M 200 300 C 250 300 300 ${y} 400 ${y}`} stroke="url(#grad-out)" strokeWidth="1.5" strokeDasharray="4 4" className="opacity-20" />
                    <circle r="3" fill="#EC1F27" className="shadow-lg">
                      <animateMotion dur={`${1.5 + i * 0.3}s`} repeatCount="indefinite" path={`M 200 300 C 250 300 300 ${y} 400 ${y}`} />
                    </circle>
                  </g>
                ))}

                <defs>
                  <linearGradient id="grad-in" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#386641" stopOpacity="0" />
                    <stop offset="100%" stopColor="#386641" stopOpacity="1" />
                  </linearGradient>
                  <linearGradient id="grad-out" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#EC1F27" stopOpacity="1" />
                    <stop offset="100%" stopColor="#EC1F27" stopOpacity="0" />
                  </linearGradient>
                </defs>
              </svg>
            </div>

            {/* 3D Stack Core */}
            <div 
              className="relative w-full flex items-center justify-center perspective-[2000px] z-30 transition-transform duration-700 ease-out will-change-transform"
              style={{ transform: `scale(${scale})` }}
            >
              <div 
                className="relative preserve-3d"
                style={{ transform: 'rotateX(50deg) rotateZ(-20deg)' }}
              >
                {/* Core Processing Glow */}
                <div className="absolute -inset-20 bg-[#386641]/10 rounded-full blur-[100px] animate-pulse pointer-events-none" />
                
                {coreLayers.map((layer, idx) => (
                  <div 
                    key={idx}
                    className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-56 h-56 ${layer.color} border-[1px] border-black/10 shadow-[0_40px_80px_rgba(0,0,0,0.12)] rounded-[3rem] flex flex-col items-center justify-center transition-all duration-700 cursor-pointer group/layer`}
                    style={{ 
                      transform: `translate3d(-50%, -50%, ${idx * -80}px)`, 
                      backdropFilter: 'blur(8px)',
                      zIndex: coreLayers.length - idx
                    }}
                  >
                    <div className="absolute inset-4 border border-black/[0.03] rounded-[2.5rem] pointer-events-none" />
                    <div className="relative z-10 flex flex-col items-center text-center p-6">
                      <div className={`mb-3 p-3 rounded-2xl bg-black/5 ${layer.text} transition-transform duration-500 group-hover/layer:scale-110`}>
                        {layer.icon}
                      </div>
                      <h3 className={`text-3xl font-tech font-bold uppercase tracking-tighter ${layer.text} leading-none`}>{layer.name}</h3>
                      <div className={`mt-2 text-[8px] font-tech font-bold uppercase tracking-widest ${layer.text} opacity-40`}>
                        {idx === 0 ? 'Orchestration' : idx === 1 ? 'Deterministic' : 'Logic Layer'}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Pillar 3: Tactical Outcomes */}
          <div className="flex flex-col gap-6 z-20">
            <div className="flex items-center justify-end gap-4 mb-6 pr-4 border-r-2 border-[#EC1F27]">
              <span className="text-[10px] font-tech font-bold text-[#201D1E] uppercase tracking-[0.5em]">System Outcomes</span>
              <Brackets size={14} className="text-[#EC1F27]" />
            </div>
            {outcomes.map((o, i) => (
              <div key={i} className="group relative p-6 bg-white border border-black/5 rounded-[2rem] flex flex-row-reverse items-center justify-between transition-all hover:border-[#EC1F27]/30 hover:shadow-2xl hover:translate-x-2 text-right">
                <div className="flex flex-row-reverse items-center gap-5">
                  <div className={`w-12 h-12 rounded-xl bg-black/5 ${o.color} flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform`}>
                    {o.icon}
                  </div>
                  <div className="text-[11px] font-tech font-bold text-[#201D1E] uppercase tracking-widest">{o.label}</div>
                </div>
                <div className="w-2 h-2 rounded-full bg-[#EC1F27]/20 group-hover:bg-[#EC1F27] transition-colors" />
              </div>
            ))}
          </div>

        </div>

        {/* Dynamic Footer Data */}
        <div className="mt-20 flex flex-col md:flex-row justify-between items-center gap-8 opacity-40 border-t border-black/5 pt-12">
           <div className="flex gap-12">
              <div className="flex flex-col gap-1">
                <div className="text-[8px] font-tech font-bold text-[#201D1E] uppercase tracking-widest">Logic Efficiency</div>
                <div className="text-[12px] font-tech font-bold text-[#386641]">99.988% VALID</div>
              </div>
              <div className="flex flex-col gap-1">
                <div className="text-[8px] font-tech font-bold text-[#201D1E] uppercase tracking-widest">Ingestion Gate</div>
                <div className="text-[12px] font-tech font-bold text-[#201D1E]">OPEN // ACTIVE</div>
              </div>
           </div>
           <div className="flex items-center gap-6">
              <span className="text-[9px] font-tech font-bold text-[#201D1E] tracking-widest">DEEP_FABRIC_SERIAL: 0x822A-99B</span>
              <div className="px-3 py-1 bg-black/5 rounded font-tech text-[8px] font-bold text-[#201D1E]">SYSTEM_SYNC_OK</div>
           </div>
        </div>
      </div>
      
      <style>{`
        .preserve-3d { transform-style: preserve-3d; }
      `}</style>
    </section>
  );
};

export default ArchitectureDiagram;
