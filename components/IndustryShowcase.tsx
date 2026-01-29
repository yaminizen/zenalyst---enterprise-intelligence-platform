
import React, { useState, useEffect, useRef } from 'react';
import { 
  Home, ShoppingBag, Factory, Landmark, 
  ShieldCheck, Monitor, Activity, ArrowRight, 
  Zap, BarChart4, CheckCircle2, Construction, 
  Box, Calculator, History, Kanban
} from 'lucide-react';
import { AppState } from '../types';

const industryData = [
  {
    id: 'real-estate',
    state: AppState.CONTACT, // Points to Contact
    title: 'Real Estate',
    icon: <Home size={16} />,
    tagline: 'Capital Stack Control',
    problem: 'Fragmented WBS data leads to IRR erosion.',
    gains: [{ label: 'IRR Prot.', value: '600 BPS' }, { label: 'Leakage', value: '-7%' }],
    summary: 'Deterministic nervous system unifying capital decisions and project cost reality.',
    features: ['Construction P2P', 'Land Feasibility'],
    accent: 'text-[#386641]',
    bg: 'bg-[#386641]/5'
  },
  {
    id: 'retail',
    state: AppState.CONTACT, // Points to Contact
    title: 'Retail & E-comm',
    icon: <ShoppingBag size={16} />,
    tagline: 'Margin Intelligence',
    problem: 'Invisible margin leak in channel settlements.',
    gains: [{ label: 'Recovery', value: '4%' }, { label: 'Inv. Turn', value: '+22%' }],
    summary: 'Live agentic intelligence directly on POS and ERP for marketplace-to-bank truth.',
    features: ['Automated Recon', 'SKU P&L AI'],
    accent: 'text-[#EC1F27]',
    bg: 'bg-[#EC1F27]/5'
  },
  {
    id: 'manufacturing',
    state: AppState.CONTACT, // Points to Contact
    title: 'Manufacturing',
    icon: <Factory size={16} />,
    tagline: 'Industrial Finance Core',
    problem: 'Manual variance analysis and machine-speed cost drift.',
    gains: [{ label: 'Savings', value: '₹50L+' }, { label: 'Close', value: '4 Days' }],
    summary: 'Deterministic engine connecting floor telemetry to the financial ledger.',
    features: ['Variance AI', 'Entity Oversight'],
    accent: 'text-[#201D1E]',
    bg: 'bg-black/5'
  },
  {
    id: 'banking',
    state: AppState.CONTACT, // Points to Contact
    title: 'Banking & Finance',
    icon: <Landmark size={16} />,
    tagline: 'Risk & Liquidity Hub',
    problem: 'Manual compliance and fragmented visibility into nostro positions.',
    gains: [{ label: 'Liquidity', value: '+20%' }, { label: 'Audit', value: '-70%' }],
    summary: 'Autonomous nodes that verify borrower truth and automate regulatory logic.',
    features: ['Loan Guard', 'Treasury AI'],
    accent: 'text-[#386641]',
    bg: 'bg-[#386641]/5'
  },
  {
    id: 'insurance',
    state: AppState.CONTACT, // Points to Contact
    title: 'Insurance Intel',
    icon: <ShieldCheck size={16} />,
    tagline: 'Claims & Premium Assurance',
    problem: 'Fragmentation leads to leakage and reserve stress.',
    gains: [{ label: 'Leakage', value: '35%' }, { label: 'Cycle', value: '+30%' }],
    summary: 'Predictive actuarial engines unifying claims lifecycle and premium cashflows.',
    features: ['Actuarial AI', 'Channel Guard'],
    accent: 'text-[#EC1F27]',
    bg: 'bg-[#EC1F27]/5'
  },
  {
    id: 'tech',
    state: AppState.CONTACT, // Points to Contact
    title: 'Technology',
    icon: <Monitor size={16} />,
    tagline: 'Delivery & Project Intel',
    problem: 'Batch ETL lag and delayed project risk signaling.',
    gains: [{ label: 'Risk Ident.', value: '30% Early' }, { label: 'Veracity', value: '100%' }],
    summary: 'No-ETL intelligence layer directly on Jira, CRM, and ERP data streams.',
    features: ['Delivery Guard', 'Support AI'],
    accent: 'text-[#201D1E]',
    bg: 'bg-black/5'
  }
];

interface IndustryShowcaseProps {
  onNavigate: (state: AppState) => void;
}

const IndustryShowcase: React.FC<IndustryShowcaseProps> = ({ onNavigate }) => {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  
  const activeData = industryData[activeIdx];

  // Frequency updated to 3000ms (3.0 seconds) for faster rotation
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % industryData.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [isPaused]);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        setScrollY(window.scrollY);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section 
      ref={containerRef}
      className="py-24 relative overflow-hidden bg-[#F8F9FA] font-tech border-y border-black/5"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Subtle background parallax grid */}
      <div 
        className="absolute inset-0 grid-pattern opacity-[0.03] pointer-events-none"
        style={{ transform: `translateY(${scrollY * 0.08}px)` }}
      />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div className="reveal-on-scroll">
            <div className="inline-flex items-center gap-2 mb-4 px-3 py-1 bg-white border border-black/5 rounded-lg text-[9px] font-bold text-[#386641] uppercase tracking-[0.4em] shadow-sm">
              <Activity size={12} className="animate-pulse" />
              <span>Vertical Protocols v4.2</span>
            </div>
            <h2 className="text-5xl md:text-7xl font-bold uppercase tracking-tighter text-[#201D1E] leading-[0.9]">
              Domain Specific <span className="text-[#386641]">Intelligence</span>
            </h2>
          </div>
          <p className="text-[#8C8B8E] text-sm md:text-base font-medium uppercase tracking-widest max-w-sm italic lg:text-right">
            Deterministic reasoning nodes for global industry silos.
          </p>
        </div>

        {/* Compact Auto-Scrolling Marquee Tabs */}
        <div className="relative w-full mb-10 group/marquee overflow-hidden border-y border-black/5 py-3">
          <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#F8F9FA] to-transparent z-20 pointer-events-none" />
          <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#F8F9FA] to-transparent z-20 pointer-events-none" />
          
          <div className="flex animate-marquee-fast whitespace-nowrap">
            {[...industryData, ...industryData, ...industryData].map((ind, i) => (
              <button
                key={`${ind.id}-${i}`}
                onClick={() => {
                  setActiveIdx(i % industryData.length);
                  setIsPaused(true);
                }}
                className={`flex-shrink-0 relative px-6 py-3 mx-2 rounded-xl flex items-center gap-3 font-bold uppercase text-[9px] tracking-[0.2em] transition-all duration-300 border ${
                  (i % industryData.length) === activeIdx 
                  ? 'bg-[#201D1E] border-[#201D1E] text-white shadow-xl scale-105' 
                  : 'bg-white border-black/5 text-[#8C8B8E] hover:text-[#201D1E] hover:border-black/20'
                }`}
              >
                <div className={`${(i % industryData.length) === activeIdx ? 'text-[#FFDE16]' : 'text-[#8C8B8E]'}`}>{ind.icon}</div>
                <span>{ind.title}</span>
                {(i % industryData.length) === activeIdx && <div className="w-1 h-1 rounded-full bg-[#386641] animate-ping" />}
              </button>
            ))}
          </div>
        </div>

        {/* Compact Dashboard Content Block */}
        <div 
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch animate-in fade-in slide-in-from-bottom-2 duration-500"
          key={activeData.id}
        >
          {/* Main Context Card */}
          <div className="lg:col-span-8 bg-white border border-black/5 rounded-[2.5rem] p-8 md:p-12 shadow-sm relative overflow-hidden flex flex-col justify-between group">
            <div className="absolute top-0 right-0 p-8 opacity-[0.02] group-hover:scale-110 transition-transform pointer-events-none">
              {activeData.icon}
            </div>
            
            <div>
              <div className="flex items-center gap-4 mb-6">
                 <div className={`w-10 h-10 rounded-xl ${activeData.bg} flex items-center justify-center ${activeData.accent}`}>
                    {activeData.icon}
                 </div>
                 <div className="text-[10px] font-bold text-[#8C8B8E] uppercase tracking-widest">{activeData.tagline}</div>
              </div>
              <h3 className="text-3xl md:text-5xl font-bold text-[#201D1E] uppercase tracking-tighter mb-6 leading-none">{activeData.title} Protocol</h3>
              <p className="text-lg text-[#201D1E] font-medium leading-relaxed italic border-l-4 border-[#386641] pl-6 mb-10">"{activeData.problem}"</p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div>
                   <span className="text-[9px] font-bold text-[#8C8B8E] uppercase tracking-[0.3em] block mb-4">Strategic Outcome</span>
                   <p className="text-xs text-[#8C8B8E] leading-relaxed font-medium">{activeData.summary}</p>
                </div>
                <div className="space-y-3">
                   <span className="text-[9px] font-bold text-[#8C8B8E] uppercase tracking-[0.3em] block mb-4">Active Modules</span>
                   {activeData.features.map((f, idx) => (
                     <div key={idx} className="flex items-center gap-3 text-[10px] font-bold text-[#201D1E] uppercase">
                       <CheckCircle2 size={12} className="text-[#386641]" />
                       {f}
                     </div>
                   ))}
                </div>
              </div>
            </div>

            <div className="mt-10 pt-8 border-t border-black/5 flex flex-col md:flex-row items-center justify-between gap-6">
              <button 
                onClick={() => onNavigate(AppState.CONTACT)}
                className={`w-full md:w-auto px-8 py-4 ${activeData.id === 'tech' || activeData.id === 'manufacturing' ? 'bg-[#201D1E]' : 'bg-[#386641]'} text-white rounded-xl font-bold uppercase text-[9px] tracking-widest hover:shadow-xl transition-all flex items-center justify-center gap-3 group/btn`}
              >
                DEPLOY MODULE <ArrowRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
              </button>
              <div className="text-[8px] font-bold text-black/20 uppercase tracking-widest">Blueprint Code: 0x{activeData.id.slice(0,3).toUpperCase()}A9</div>
            </div>
          </div>

          {/* Performance Data Card */}
          <div className="lg:col-span-4 space-y-6 flex flex-col">
            {activeData.gains.map((gain, i) => (
              <div key={i} className="flex-1 bg-white border border-black/5 rounded-3xl p-8 shadow-sm flex flex-col justify-center items-center text-center group hover:border-[#386641]/20 transition-all">
                <div className={`text-4xl md:text-5xl font-bold ${activeData.accent} tracking-tighter mb-2 group-hover:scale-110 transition-transform`}>{gain.value}</div>
                <div className="text-[10px] font-bold text-[#201D1E] uppercase tracking-widest">{gain.label}</div>
              </div>
            ))}
            
            <div className="bg-[#201D1E] rounded-3xl p-8 text-white relative overflow-hidden group">
               <div className="absolute inset-0 grid-pattern-dark opacity-10" />
               <div className="relative z-10">
                  <div className="flex items-center gap-2 mb-4 text-[#FFDE16]">
                    <Zap size={14} fill="currentColor" />
                    <span className="text-[8px] font-bold uppercase tracking-widest">Real-time Sync</span>
                  </div>
                  <h4 className="text-xl font-bold uppercase tracking-tight mb-2 leading-tight">Deterministic Integrity</h4>
                  <p className="text-[10px] text-white/40 leading-relaxed font-medium italic">100% mathematical accuracy gated through the ZenForce™ core.</p>
               </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes marquee-fast {
          0% { transform: translateX(0); }
          100% { transform: translateX(-33.33%); }
        }
        .animate-marquee-fast {
          display: flex;
          animation: marquee-fast 30s linear infinite;
          width: max-content;
        }
        .group\\/marquee:hover .animate-marquee-fast {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
};

export default IndustryShowcase;
