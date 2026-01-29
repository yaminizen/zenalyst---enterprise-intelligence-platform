
import React, { useState, useEffect, useRef } from 'react';
import { 
  Home, ShoppingBag, Factory, Landmark, Zap,
  Activity, Cpu, ShieldCheck, ArrowRight, Layers, 
  CheckCircle2, FileText, TrendingUp, Calculator, 
  Search, Truck, Terminal, Compass, BarChart4, 
  Utensils, Shield, Network
} from 'lucide-react';

// Specialized Rolling Number for high-stakes metrics
const RollingNumber: React.FC<{ value: string; unit: string; color: string }> = ({ value, unit, color }) => {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const targetValue = parseInt(value.replace(/[^0-9]/g, '')) || 0;

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !hasAnimated) {
        setHasAnimated(true);
      }
    }, { threshold: 0.2 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [hasAnimated]);

  useEffect(() => {
    if (!hasAnimated) return;
    let start = 0;
    const end = targetValue;
    const duration = 2000;
    const frameDuration = 1000 / 60;
    const totalFrames = Math.round(duration / frameDuration);
    const increment = end / totalFrames;
    
    let currentFrame = 0;
    const timer = setInterval(() => {
      currentFrame++;
      start += increment;
      if (currentFrame >= totalFrames) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, frameDuration);
    return () => clearInterval(timer);
  }, [hasAnimated, targetValue]);

  const displayValue = value.includes('%') ? `${count}%` : 
                       value.includes('+') ? `${count}+` : 
                       value.includes('BPS') ? `${count} BPS` :
                       count.toLocaleString();

  return (
    <div ref={ref} className="flex flex-col">
      <div className={`text-5xl md:text-7xl font-tech font-bold ${color} tracking-tighter leading-none`}>
        {displayValue}
      </div>
      <span className="text-[10px] md:text-xs font-tech font-bold text-white/40 uppercase tracking-[0.5em] mt-3">{unit}</span>
    </div>
  );
};

interface UseCase {
  title: string;
  desc: string;
  details: string[];
  metrics: string;
  icon: React.ReactNode;
  inputs: string;
}

interface IndustryBlock {
  id: string;
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  heroDesc: string;
  accent: string;
  banner: string;
  connectors: string[];
  results: Array<{ value: string; unit: string; label: string; color: string }>;
  useCases: UseCase[];
}

const industries: IndustryBlock[] = [
  {
    id: 'real-estate',
    title: "Real Estate",
    subtitle: "Capital Intelligence OS",
    icon: <Home size={24} />,
    accent: "#386641",
    banner: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop",
    heroDesc: "Unifying institutional capital stacks with construction reality. Zenalyst eliminates the drift between debt logic and project milestones.",
    connectors: ["Oracle RE", "SAP S/4", "Bank APIs"],
    results: [
      { value: "600 BPS", unit: "IRR PROTECTION", label: "DRIFT MITIGATION", color: "text-[#386641]" },
      { value: "72%", unit: "AUTO-RECON", label: "CAPITAL CALLS", color: "text-[#386641]" }
    ],
    useCases: [
      { title: "Capital Stack Logic", desc: "Automated debt vs equity draw logic mapped to real-time site telemetry.", details: ["Covenant Guard", "IDC Forecast"], metrics: "Zero Drift", icon: <Landmark />, inputs: "ERP + Bank" },
      { title: "Portfolio P&L", desc: "Consolidated asset vision across global properties with unified tax logic.", details: ["CAM Audit", "Lease Sync"], metrics: "+12% ROI", icon: <Layers />, inputs: "Multi-Source" }
    ]
  },
  {
    id: 'manufacturing',
    title: "Manufacturing",
    subtitle: "Industrial Finance Core",
    icon: <Factory size={24} />,
    accent: "#EC1F27",
    banner: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070&auto=format&fit=crop",
    heroDesc: "Precision variance analysis at machine speed. Unify floor-level MES telemetry with the financial ledger for real-time margin truth.",
    connectors: ["SAP MES", "Infor", "IoT Sensors"],
    results: [
      { value: "50L+", unit: "COST RECOVERY", label: "ANNUAL SAVINGS", color: "text-[#386641]" },
      { value: "15%", unit: "WC OPTIMIZATION", label: "INVENTORY HEALTH", color: "text-[#386641]" }
    ],
    useCases: [
      { title: "Direct Cost AI", desc: "Real-time identification of material and labor drifts from standard BOM templates.", details: ["Yield Analysis", "Idle Logic"], metrics: "5% Gain", icon: <Activity />, inputs: "MES + Ledger" },
      { title: "Entity Oversight", desc: "Automated financial consolidation for global multi-plant manufacturing networks.", details: ["Inter-Co Recon", "FX Matrix"], metrics: "Fast Close", icon: <Cpu />, inputs: "Global SAP" }
    ]
  },
  {
    id: 'logistics',
    title: "Logistics",
    subtitle: "Supply Chain Clarity",
    icon: <Truck size={24} />,
    accent: "#FFDE16",
    banner: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=2070&auto=format&fit=crop",
    heroDesc: "Eliminate billing leakage in last-mile operations. Zenalyst unifies carrier telemetry with billing ledgers for 100% audit accuracy.",
    connectors: ["TMS", "GPS Nodes", "WMS Hubs"],
    results: [
      { value: "12%", unit: "BILLING RECOVERY", label: "VENDOR AUDIT", color: "text-[#386641]" },
      { value: "24/7", unit: "LANE INTEL", label: "PROFITABILITY", color: "text-[#386641]" }
    ],
    useCases: [
      { title: "Carrier Audit Node", desc: "Automated 3-way matching of carrier invoices against GPS and BOL telemetry.", details: ["Leak Detect", "Duplicate Audit"], metrics: "12% Saved", icon: <Search />, inputs: "GPS + Invoice" },
      { title: "Route Economics", desc: "Mapping transport lead-time drifts to finished good delivery P&L impact.", details: ["Lane Margin", "Fuel Variance"], metrics: "Pure ROI", icon: <TrendingUp />, inputs: "TMS + Finance" }
    ]
  }
];

const NodeFabric: React.FC<{ uc: UseCase; accent: string }> = ({ uc, accent }) => {
  return (
    <div className="bg-[#1A1819] border border-white/5 rounded-[2.5rem] p-10 group hover:border-white/20 transition-all duration-700 flex flex-col relative overflow-hidden">
      <div className="absolute top-0 right-0 p-12 opacity-[0.02] pointer-events-none group-hover:scale-125 transition-transform duration-1000">
        <Network size={200} />
      </div>
      <div className="flex items-center gap-6 mb-10">
        <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-[#FFDE16] group-hover:bg-[#386641] group-hover:text-white transition-all shadow-2xl">
          {React.cloneElement(uc.icon as React.ReactElement, { size: 28 })}
        </div>
        <div>
          <h5 className="text-xl font-tech font-bold text-white uppercase tracking-tight">{uc.title}</h5>
          <span className="text-[10px] font-tech font-bold text-[#386641] uppercase tracking-[0.4em]">Protocol Node 0x{Math.floor(Math.random() * 999)}</span>
        </div>
      </div>
      <p className="text-white/50 text-lg leading-relaxed mb-10 flex-grow font-medium italic">"{uc.desc}"</p>
      <div className="space-y-4 mb-12">
        {uc.details.map((detail, dIdx) => (
          <div key={dIdx} className="flex items-center gap-4 text-xs font-tech font-bold text-white uppercase tracking-widest">
            <CheckCircle2 size={16} className="text-[#386641]" />
            {detail}
          </div>
        ))}
      </div>
      <div className="pt-8 border-t border-white/5 flex items-center justify-between">
        <div className="flex flex-col gap-1">
          <span className="text-[9px] font-tech font-bold text-white/30 uppercase tracking-[0.3em]">Decision Engine</span>
          <span className="text-xl font-tech font-bold text-[#386641]">{uc.metrics}</span>
        </div>
        <div className="text-right">
          <span className="text-[9px] font-tech font-bold text-white/30 uppercase tracking-[0.3em]">Data Ingest</span>
          <div className="text-xs font-tech font-bold text-white uppercase">{uc.inputs}</div>
        </div>
      </div>
    </div>
  );
};

const IndustryVerticals: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('real-estate');
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(`industry-${id}`);
    if (el) {
      const yOffset = -120; 
      const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <section className="bg-[#201D1E] pb-64 overflow-hidden">
      
      {/* Cinematic Tech Hero */}
      <div className="relative h-[100vh] w-full flex items-center justify-center overflow-hidden bg-black">
        <div 
          className="absolute inset-0 z-0 transition-transform duration-75 will-change-transform"
          style={{ 
            backgroundImage: 'url("https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop")',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            transform: `translateY(${scrollY * 0.3}px) scale(1.2)`,
            opacity: 0.5
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-[#201D1E] z-10" />
        <div className="absolute inset-0 grid-pattern-dark opacity-30 z-10" />
        
        <div className="relative z-20 text-center px-6 max-w-7xl mx-auto">
          <div className="inline-flex items-center gap-4 px-8 py-3 bg-white/5 backdrop-blur-3xl border border-white/10 rounded-full mb-12 shadow-3xl">
            <Compass size={24} className="text-[#FFDE16] animate-pulse" />
            <span className="text-xs md:text-sm font-tech font-bold text-white uppercase tracking-[0.8em]">Sovereign Market Protocols</span>
          </div>
          <h2 className="text-7xl md:text-[14rem] font-tech font-bold mb-12 uppercase tracking-tighter text-white leading-[0.75] drop-shadow-2xl">
            Global <br/> <span className="text-[#386641]">Vertical</span> <br/> OS.
          </h2>
          <p className="text-white/60 text-xl md:text-5xl font-medium max-w-5xl mx-auto leading-tight border-l-4 border-[#386641] pl-10 py-4 italic">
            Engineered for high-stakes institutional capital and complex global infrastructure.
          </p>
        </div>
      </div>

      {/* Sovereign OS Tab Navigator */}
      <div className="sticky top-[80px] z-[100] bg-[#201D1E]/95 backdrop-blur-3xl border-y border-white/5 py-8 shadow-5xl">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-center gap-8 overflow-x-auto no-scrollbar">
          {industries.map((ind) => (
            <button 
              key={ind.id} 
              onClick={() => { setActiveTab(ind.id); scrollToSection(ind.id); }} 
              className={`flex items-center gap-4 px-10 py-4 rounded-2xl font-tech font-bold uppercase text-[10px] tracking-[0.4em] transition-all duration-500 ${
                activeTab === ind.id 
                ? 'bg-white text-[#201D1E] shadow-4xl scale-110 -translate-y-2' 
                : 'bg-white/5 text-white/30 hover:text-white'
              }`}
            >
              {ind.icon}
              <span>{ind.title}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Vertical Blueprint Layouts */}
      <div className="space-y-[40rem] pt-64">
        {industries.map((ind, idx) => (
          <div key={ind.id} id={`industry-${ind.id}`} className="reveal-on-scroll scroll-mt-64 group/sector">
            <div className="max-w-7xl mx-auto px-6">
              
              {/* Cinematic Section Banner */}
              <div className="relative h-[800px] rounded-[5rem] overflow-hidden mb-32 shadow-6xl bg-black border border-white/5">
                <div 
                  className="absolute inset-0 w-full h-full bg-cover bg-center transition-transform duration-75 will-change-transform opacity-60"
                  style={{ 
                    backgroundImage: `url("${ind.banner}")`,
                    transform: `translateY(${(scrollY - (idx * 2000)) * 0.15}px) scale(1.15)`
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#201D1E] via-[#201D1E]/40 to-transparent z-10" />
                <div className="absolute inset-0 p-16 md:p-32 flex flex-col md:flex-row items-end justify-between gap-16 z-20">
                  <div className="max-w-4xl text-left">
                    <div className="inline-flex items-center gap-4 px-6 py-2 bg-white/10 backdrop-blur-3xl border border-white/20 rounded-xl text-[#FFDE16] text-[11px] font-tech font-bold uppercase tracking-[0.6em] mb-12">
                       Protocol 0x{ind.id.toUpperCase().slice(0,3)}
                    </div>
                    <h3 className="text-8xl md:text-[12rem] font-tech font-bold text-white uppercase tracking-tighter leading-none mb-12 drop-shadow-4xl">
                      {ind.title}
                    </h3>
                    <p className="text-white text-2xl md:text-4xl font-medium leading-tight border-l-8 border-[#386641] pl-12 max-w-3xl drop-shadow-xl italic">
                      "{ind.heroDesc}"
                    </p>
                  </div>
                  
                  {/* Rolling Indicator Module */}
                  <div className="hidden lg:flex flex-col gap-10 shrink-0">
                    {ind.results.map((res, i) => (
                      <div key={i} className="px-12 py-10 bg-white/5 backdrop-blur-3xl border border-white/10 rounded-[3rem] text-right min-w-[380px] shadow-5xl hover:bg-white/10 transition-colors group/res">
                        <RollingNumber value={res.value} unit={res.unit} color={res.color} />
                        <div className="text-[11px] font-tech font-bold text-white/30 uppercase tracking-[0.5em] mt-4 group-hover/res:text-[#FFDE16] transition-colors">{res.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Blueprints and Nodes */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 lg:gap-32 items-start">
                
                {/* Blueprint Config Sidebar */}
                <div className="lg:col-span-4 lg:sticky lg:top-72">
                  <div className="bg-[#1A1819] text-white p-16 rounded-[4rem] shadow-7xl relative overflow-hidden border border-white/5">
                    <div className="absolute top-0 right-0 p-24 opacity-[0.02] pointer-events-none group-hover/sector:scale-125 transition-transform duration-[2000ms]">
                       <Network size={500} />
                    </div>
                    <div className="relative z-10">
                      <div className="flex items-center gap-8 mb-16 pb-16 border-b border-white/10">
                         <Terminal size={48} className="text-[#386641]" />
                         <h4 className="text-3xl font-tech font-bold uppercase tracking-tighter text-white">Config Stack</h4>
                      </div>
                      
                      <div className="space-y-16">
                        <div>
                          <span className="text-xs font-tech font-bold text-white/20 uppercase tracking-[0.4em] block mb-8">Verified Connectors</span>
                          <div className="flex flex-wrap gap-4">
                            {ind.connectors.map(c => (
                              <span key={c} className="px-6 py-3 bg-white/5 border border-white/10 rounded-2xl text-[11px] font-tech font-bold uppercase tracking-[0.2em] hover:bg-[#386641] transition-all cursor-default">{c}</span>
                            ))}
                          </div>
                        </div>

                        <div className="p-10 bg-[#386641]/10 border border-[#386641]/30 rounded-[3rem] relative">
                          <div className="absolute -top-4 -right-4 bg-[#FFDE16] text-[#201D1E] p-4 rounded-2xl shadow-xl">
                            <Shield size={24} />
                          </div>
                          <span className="text-sm font-tech font-bold uppercase tracking-[0.3em] text-white block mb-4">Market Compliance</span>
                          <p className="text-lg text-white/50 leading-relaxed font-medium italic">Sovereign multi-tenant isolation protocols for US institutional deployments.</p>
                        </div>

                        <button className="w-full py-8 bg-white text-[#201D1E] rounded-[2rem] font-tech font-bold uppercase text-xs tracking-[0.5em] flex items-center justify-center gap-6 hover:bg-[#FFDE16] transition-all shadow-6xl group/btn">
                          Launch Module <ArrowRight size={24} className="group-hover/btn:translate-x-3 transition-transform" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Intelligence Node Fabric */}
                <div className="lg:col-span-8 space-y-20">
                   <div className="flex items-center justify-between mb-12 px-6">
                      <div className="flex items-center gap-6">
                        <div className="w-4 h-4 rounded-full bg-[#386641] animate-ping" />
                        <span className="text-xl font-tech font-bold uppercase tracking-[0.6em] text-white">Active Reasoning Nodes</span>
                      </div>
                      <div className="hidden md:flex items-center gap-8 text-xs font-tech font-bold uppercase tracking-[0.4em] text-white/20">
                         Integrity Sync: 0xFF-ALIGNED
                      </div>
                   </div>
                   
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                      {ind.useCases.map((uc, i) => <NodeFabric key={i} uc={uc} accent={ind.accent} />)}
                   </div>
                   
                   {/* Sector Protocol CTA */}
                   <div className="mt-32 p-16 bg-[#F1F3F5] rounded-[5rem] shadow-7xl relative overflow-hidden group/cta">
                      <div className="absolute top-0 right-0 p-32 opacity-[0.05] pointer-events-none group-hover/cta:scale-110 transition-transform duration-[2000ms]">
                        <BarChart4 size={400} />
                      </div>
                      <div className="flex flex-col lg:flex-row items-center justify-between gap-16 relative z-10">
                         <div className="max-w-4xl text-center lg:text-left">
                            <h4 className="text-5xl font-tech font-bold uppercase tracking-tighter text-[#201D1E] mb-6">Deploy {ind.title} Workforce</h4>
                            <p className="text-gray-500 text-2xl leading-relaxed font-medium italic">Protocol-ready for institutional scale. Secure integration with legacy ERP systems in &lt;24 hours.</p>
                         </div>
                         <button className="w-full lg:w-auto px-16 py-8 bg-[#201D1E] text-white rounded-[2.5rem] font-tech font-bold uppercase text-sm tracking-[0.5em] flex items-center justify-center gap-8 hover:bg-[#386641] transition-all shadow-6xl active:scale-95 group/launch">
                           INITIATE OS <Zap size={28} className="text-[#FFDE16] group-hover/launch:animate-pulse" />
                         </button>
                      </div>
                   </div>
                </div>

              </div>
              {idx < industries.length - 1 && (
                <div className="mt-[30rem] h-px w-full bg-white/5" />
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default IndustryVerticals;
