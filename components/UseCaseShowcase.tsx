
import React, { useEffect, useState, useRef } from 'react';
import { 
  SearchCode,
  Zap, Cpu, Database,
  ChevronRight, ArrowRight, Binary, Layers,
  Construction, ShieldAlert, ShoppingBag, Landmark, Factory,
  Globe, ShieldCheck, Monitor, RefreshCw, Activity
} from 'lucide-react';

interface SolutionNodeProps {
  title: string;
  industry: string;
  icon: React.ReactNode;
  protocolId: string;
  impact: string;
  summary: string;
  accentColor: string;
}

const SolutionNode: React.FC<SolutionNodeProps> = ({ 
  title, industry, icon, protocolId, impact, summary, accentColor
}) => (
  <div className="flex-shrink-0 w-[450px] mx-4 group relative p-8 rounded-[2.5rem] border border-black/5 bg-white shadow-sm hover:shadow-[0_40px_100px_-20px_rgba(0,0,0,0.12)] hover:border-[#386641]/20 transition-all duration-700 overflow-hidden">
    <div className="absolute inset-0 grid-pattern opacity-[0.02] pointer-events-none" />
    
    <div className="relative z-10 flex flex-col h-full">
      <div className="flex items-start justify-between mb-8">
        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-700 bg-black/5 text-[#201D1E] group-hover:bg-${accentColor} group-hover:text-white`}>
          {React.cloneElement(icon as React.ReactElement, { size: 24, strokeWidth: 1.5 })}
        </div>
        <div className="text-right">
          <div className="text-[7px] font-tech font-bold text-[#8C8B8E] uppercase tracking-[0.4em] mb-1">Node Status: Active</div>
          <div className="text-[9px] font-tech font-bold text-[#201D1E] uppercase tracking-widest">{protocolId}</div>
        </div>
      </div>

      <div className="flex-1">
        <h4 className={`text-[9px] font-tech font-bold uppercase tracking-[0.4em] mb-2 text-${accentColor}`}>{industry}</h4>
        <h3 className="text-xl font-tech font-bold text-[#201D1E] uppercase tracking-tighter leading-none mb-4">{title}</h3>
        <p className="text-xs font-medium leading-relaxed text-[#8C8B8E] group-hover:text-[#201D1E] transition-colors duration-500 line-clamp-1">
          {summary}
        </p>
      </div>

      <div className="pt-6 mt-8 border-t border-black/5 flex items-center justify-between">
        <div className="flex flex-col">
          <span className="text-[7px] font-tech font-bold text-[#8C8B8E] uppercase tracking-widest">Efficiency Delta</span>
          <span className="text-base font-tech font-bold text-[#201D1E]">{impact}</span>
        </div>
        <div className="w-8 h-8 rounded-full bg-black/5 flex items-center justify-center group-hover:bg-[#386641]/10 transition-colors">
          <ArrowRight size={14} className="text-[#8C8B8E] group-hover:text-[#386641] transition-transform group-hover:translate-x-0.5" />
        </div>
      </div>
    </div>
  </div>
);

const UseCaseShowcase: React.FC = () => {
  const [scrollY, setScrollY] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const complexSolutions = [
    {
      title: "Capital Stack Sync",
      industry: "Real Estate & Infra",
      icon: <Construction />,
      protocolId: "NODE_RE_600",
      impact: "600 BPS Protected",
      accentColor: "[#386641]",
      summary: "Deterministic WBS cost control unified with project milestones."
    },
    {
      title: "Omni-Channel Margin",
      industry: "Retail & E-commerce",
      icon: <ShoppingBag />,
      protocolId: "NODE_RT_400",
      impact: "4% Margin Lift",
      accentColor: "[#EC1F27]",
      summary: "Real-time payout reconciliation and SKU-level margin guard against drift."
    },
    {
      title: "Industrial Variance",
      industry: "Manufacturing",
      icon: <Factory />,
      protocolId: "NODE_MF_050",
      impact: "₹50L+ Recovery",
      accentColor: "[#201D1E]",
      summary: "Synchronizing plant MES telemetry with financial ledgers for absorption costing."
    },
    {
      title: "Fiduciary Coherence",
      industry: "Banking & Finance",
      icon: <Landmark />,
      protocolId: "NODE_BK_020",
      impact: "20% Liquidity Delta",
      accentColor: "[#FFDE16]",
      summary: "Automated Nostro/Loro reconciliation with predictive risk signaling."
    },
    {
      title: "Actuarial Intelligence",
      industry: "Insurance",
      icon: <ShieldCheck />,
      protocolId: "NODE_INS_88",
      impact: "35% Leakage Recovery",
      accentColor: "[#386641]",
      summary: "Unified claims lifecycle and premium cashflow tracking with predictive AI."
    },
    {
      title: "Live Delivery Truth",
      industry: "Technology",
      icon: <Monitor />,
      protocolId: "NODE_TC_44",
      impact: "Zero ETL Latency",
      accentColor: "[#EC1F27]",
      summary: "Direct-source reasoning across Jira and ERP for real-time delivery control."
    }
  ];

  // Vertical Parallax effect logic
  useEffect(() => {
    const handleScroll = () => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          setScrollY(window.scrollY);
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section ref={containerRef} className="py-44 bg-[#F8F9FA] relative overflow-hidden font-tech">
      {/* Background Parallax Elements */}
      <div 
        className="absolute inset-0 grid-pattern opacity-[0.04] pointer-events-none" 
        style={{ transform: `translateY(${scrollY * 0.12}px)` }}
      />
      <div 
        className="absolute -top-40 -left-40 w-96 h-96 bg-[#386641]/5 rounded-full blur-3xl pointer-events-none"
        style={{ transform: `translateY(${scrollY * -0.05}px)` }}
      />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 items-end mb-24">
          <div className="lg:col-span-8">
            <div className="inline-flex items-center gap-3 mb-8 px-5 py-2 bg-white border border-black/5 rounded-xl text-[10px] font-bold text-[#386641] uppercase tracking-[0.5em] shadow-sm">
              <Layers size={14} className="animate-pulse" />
              <span>Sovereign Intelligence Protocols</span>
            </div>
            <h2 className="text-6xl md:text-8xl font-bold text-[#201D1E] uppercase tracking-tighter leading-[0.85] mb-8">
              Built for <br/><span className="text-[#386641]">Complex</span> Silos.
            </h2>
            <p className="text-[#8C8B8E] text-xl md:text-2xl font-medium max-w-2xl leading-relaxed italic border-l-4 border-[#386641] pl-8">
              "We apply deterministic logic to unify the world's most fragmented industry environments into a single source of truth."
            </p>
          </div>
          
          <div 
            className="lg:col-span-4 hidden lg:block transition-transform duration-700 ease-out"
            style={{ transform: `translateY(${scrollY * -0.08}px)` }}
          >
            <div className="p-8 bg-[#201D1E] rounded-[2.5rem] text-white shadow-2xl relative overflow-hidden">
               <div className="absolute top-0 right-0 p-8 opacity-10"><Binary size={100} /></div>
               <div className="relative z-10 space-y-6">
                  <div className="flex justify-between items-center pb-4 border-b border-white/10">
                     <span className="text-[9px] font-bold uppercase tracking-widest text-white/40">Throughput</span>
                     <span className="text-sm font-bold text-[#FFDE16]">4.2B Events/sec</span>
                  </div>
                  <div className="flex justify-between items-center pb-4 border-b border-white/10">
                     <span className="text-[9px] font-bold uppercase tracking-widest text-white/40">Accuracy Index</span>
                     <span className="text-sm font-bold text-[#386641]">100.00%</span>
                  </div>
                  <div className="flex justify-between items-center">
                     <span className="text-[9px] font-bold uppercase tracking-widest text-white/40">Integrity Sync</span>
                     <span className="text-sm font-bold">ALIGNED</span>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </div>

      {/* Horizontal Auto-Scroll Marquee */}
      <div className="relative w-full mt-12 mb-24 overflow-hidden py-10">
        <div className="absolute left-0 top-0 bottom-0 w-40 bg-gradient-to-r from-[#F8F9FA] to-transparent z-20" />
        <div className="absolute right-0 top-0 bottom-0 w-40 bg-gradient-to-l from-[#F8F9FA] to-transparent z-20" />
        
        <div className="flex animate-marquee hover:pause whitespace-nowrap">
          {/* Double map for infinite scroll effect */}
          {[...complexSolutions, ...complexSolutions].map((solution, i) => (
            <SolutionNode 
              key={i}
              {...solution}
            />
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* System Cohesion HUD */}
        <div className="pt-24 border-t border-black/5">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
            <div className="lg:col-span-1">
               <h4 className="text-sm font-bold uppercase tracking-[0.3em] text-[#201D1E] mb-4 flex items-center gap-2">
                 <Cpu size={18} className="text-[#386641]" /> System Cohesion
               </h4>
               <p className="text-xs text-[#8C8B8E] leading-relaxed">
                 Zenalyst operates directly on live production systems. No data duplication. No ETL failure risk. Pure, deterministic reasoning across every vertical.
               </p>
            </div>
            
            <div className="lg:col-span-2">
               <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {[
                    { label: 'Connectors', val: '200+', icon: <Database /> },
                    { label: 'Hallucination', val: '0%', icon: <ShieldAlert /> },
                    { label: 'Sectors', val: '06', icon: <Globe /> },
                    { label: 'Traceability', val: '100%', icon: <Binary /> }
                  ].map((stat, idx) => (
                    <div key={idx} className="p-6 bg-white border border-black/5 rounded-2xl flex flex-col items-center text-center group hover:border-[#386641]/20 transition-all shadow-sm">
                       <div className="text-[#386641] mb-3 group-hover:scale-110 transition-transform">
                          {React.cloneElement(stat.icon as React.ReactElement, { size: 16 })}
                       </div>
                       <div className="text-xl font-bold text-[#201D1E]">{stat.val}</div>
                       <div className="text-[8px] font-bold text-[#8C8B8E] uppercase tracking-widest mt-1">{stat.label}</div>
                    </div>
                  ))}
               </div>
            </div>
          </div>
        </div>

        <div className="mt-24 text-center">
           <div className="inline-block p-1.5 bg-black/5 rounded-3xl">
              <div className="px-10 py-6 bg-white border border-black/5 rounded-[1.5rem] flex flex-col md:flex-row items-center gap-10 shadow-sm">
                 <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-[#FAF5E6] border border-[#FFDE16]/50 flex items-center justify-center text-[#201D1E]">
                       <SearchCode size={20} />
                    </div>
                    <div className="text-left">
                       <div className="text-[9px] font-bold text-[#8C8B8E] uppercase tracking-widest">Protocol Status</div>
                       <div className="text-[11px] font-bold text-[#201D1E] uppercase tracking-widest">Deterministic Logic Enabled</div>
                    </div>
                 </div>
                 <div className="h-10 w-px bg-black/5 hidden md:block" />
                 <div className="flex items-center gap-8">
                    {['SAML_SSO', 'AES_256', 'ISO_27001', 'GAAP_TRAINED'].map(tag => (
                      <span key={tag} className="text-[8px] font-tech font-bold text-[#8C8B8E] uppercase tracking-[0.3em]">{tag}</span>
                    ))}
                 </div>
                 <button className="px-8 py-3 bg-[#201D1E] text-white rounded-xl text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-[#386641] transition-all flex items-center gap-3 group">
                   Initialize Diagnostics <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
                 </button>
              </div>
           </div>
        </div>
      </div>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          display: flex;
          animation: marquee 40s linear infinite;
          width: max-content;
        }
        .hover\\:pause:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
};

export default UseCaseShowcase;
