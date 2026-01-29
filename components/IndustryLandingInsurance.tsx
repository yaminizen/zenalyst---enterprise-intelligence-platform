
import React, { useEffect, useState } from 'react';
import { 
  ArrowRight, Zap, CheckCircle2, 
  Shield, 
  BarChart3, TrendingUp,
  Cpu, Database, FileText, AlertTriangle, RefreshCw, AlertCircle, Coins, ShieldAlert, HeartHandshake, History, Activity, Network, ShieldCheck
} from 'lucide-react';
import Typewriter from './Typewriter';

const useParallaxOffset = (speed: number = 0.1) => {
  const [offset, setOffset] = useState(0);
  useEffect(() => {
    const handleScroll = () => {
      requestAnimationFrame(() => setOffset(window.scrollY * speed));
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [speed]);
  return offset;
};

const ProtocolNode: React.FC<{ 
  title: string; 
  tagline: string; 
  icon: React.ReactNode; 
  description: string;
  impact: string;
  outcomes: string[];
  accent: string;
}> = ({ title, tagline, icon, description, impact, outcomes, accent }) => (
  <div className="group relative bg-white border border-black/[0.06] rounded-[2.5rem] p-10 flex flex-col h-full hover:shadow-[0_40px_100px_-20px_rgba(0,0,0,0.08)] hover:border-[#386641]/40 transition-all duration-700 overflow-hidden">
    <div className="absolute inset-0 grid-pattern opacity-[0.02] pointer-events-none" />
    <div className="relative z-10 flex-1">
      <div className="flex items-start justify-between mb-10">
        <div className={`w-12 h-12 rounded-2xl ${accent} bg-opacity-5 flex items-center justify-center transition-all duration-500 group-hover:scale-110`}>
          {React.cloneElement(icon as React.ReactElement, { size: 20, className: accent.replace('bg-', 'text-') })}
        </div>
        <div className="text-right">
          <div className="text-[8px] font-tech font-bold text-[#8C8B8E] uppercase tracking-[0.4em] mb-1">Impact Goal</div>
          <div className={`text-sm font-tech font-bold uppercase tracking-widest ${accent.replace('bg-', 'text-')}`}>{impact}</div>
        </div>
      </div>
      <div className="mb-8">
        <h4 className="text-xl font-tech font-bold text-[#201D1E] uppercase tracking-tighter mb-1 leading-none">{title}</h4>
        <div className="text-[9px] font-tech font-bold text-[#8C8B8E] uppercase tracking-[0.3em] mb-6">{tagline}</div>
        <p className="text-xs text-[#201D1E]/60 leading-relaxed font-medium mb-8 border-l-2 border-black/5 pl-4">{description}</p>
        <div className="space-y-2 mt-4">
          {outcomes.map((o, i) => (
            <div key={i} className="flex items-center gap-2">
              <CheckCircle2 size={12} className="text-[#386641]" />
              <span className="text-[10px] font-tech font-bold text-[#201D1E] uppercase tracking-tight">{o}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
    <div className="pt-8 border-t border-black/5 flex items-center justify-between">
      <span className="text-[9px] font-tech font-bold text-black/20 uppercase tracking-[0.4em]">Actuarial Logic Active</span>
      <ArrowRight size={14} className="text-black/10 group-hover:text-[#386641] group-hover:translate-x-1 transition-all" />
    </div>
  </div>
);

const IndustryLandingInsurance: React.FC<{ onTryDemo: () => void }> = ({ onTryDemo }) => {
  const layer2 = useParallaxOffset(0.08);

  return (
    <div className="bg-[#F8F9FA] min-h-screen font-tech selection:bg-[#386641]/10 overflow-x-hidden">
      {/* Hero */}
      <section className="relative min-h-[95vh] flex items-center px-6 py-20 overflow-hidden">
        {/* Background Image Banner */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1454165833767-027ffea9e77b?auto=format&fit=crop&q=80&w=2000" 
            alt="Insurance Solutions" 
            className="w-full h-full object-cover grayscale opacity-25 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-white via-white/95 to-transparent" />
        </div>

        <div className="absolute inset-0 grid-pattern opacity-[0.03] pointer-events-none z-10" />
        
        <div className="max-w-7xl mx-auto w-full relative z-20">
          <div className="flex flex-col lg:flex-row gap-20 items-center">
            <div className="lg:w-3/5 text-left">
              <div className="inline-flex items-center gap-3 mb-10 px-6 py-2.5 bg-[#FAF5E6] rounded-xl border border-[#386641]/30 shadow-sm">
                <Shield size={16} className="text-[#386641]" />
                <span className="text-[10px] font-bold text-[#201D1E] uppercase tracking-[0.5em]">Insurance Sector Protocol</span>
              </div>
              <h1 className="text-6xl md:text-[9rem] font-bold uppercase tracking-tighter leading-[0.8] mb-12 text-[#201D1E] min-h-[2em]">
                <Typewriter text="ZENALYST FOR" className="block" delay={30} showCursor={false} />
                <Typewriter text="INSURANCE" className="block text-[#386641]" startDelay={500} delay={50} showCursor={true} cursorClassName="text-[#386641]" />
              </h1>
              <p className="text-[#8C8B8E] text-2xl md:text-4xl font-medium leading-tight max-w-3xl mb-16 italic opacity-80 border-l-8 border-[#386641] pl-10">
                The AI Control Tower for CFOs, COOs, CROs & Claims Leaders. Real-time coherence across claims, cash, and performance.
              </p>
              <button onClick={onTryDemo} className="px-14 py-8 bg-[#201D1E] text-white rounded-[2rem] font-bold uppercase text-xs tracking-[0.5em] hover:bg-[#386641] transition-all shadow-7xl flex items-center gap-6 group">
                BOOK A DEMO <ArrowRight size={22} className="group-hover:translate-x-3 transition-transform" />
              </button>
            </div>
            <div className="lg:w-2/5 w-full relative z-10 space-y-8" style={{ transform: `translateY(${layer2 * -0.5}px)` }}>
               <div className="bg-[#201D1E] p-12 rounded-[3.5rem] text-white shadow-2xl relative overflow-hidden group">
                  <div className="absolute -bottom-10 -right-10 p-12 opacity-5"><Shield size={200} /></div>
                  <div className="text-[10px] font-bold text-[#FFDE16] uppercase tracking-[0.5em] mb-6">CLAIMS LEAKAGE RECOVERY</div>
                  <div className="text-7xl font-bold tracking-tighter text-[#FFDE16]">20-35% <span className="text-2xl opacity-40">DELTA</span></div>
                  <div className="mt-8 pt-8 border-t border-white/5 text-[9px] text-white/40 uppercase tracking-widest">Predictive Reserve Sync</div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Narrative Section */}
      <section className="py-40 bg-[#201D1E] text-white relative z-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-40 items-center">
            <div className="lg:w-1/2">
              <h2 className="text-5xl md:text-[8rem] font-tech font-bold uppercase tracking-tighter mb-12 leading-[0.85]">
                Control over <span className="text-[#386641]">Drift.</span>
              </h2>
              <p className="text-white/40 text-2xl leading-relaxed mb-12 italic font-medium">
                Insurance doesn’t fail on underwriting alone. It fails when claims and cash drift out of sync.
              </p>
              <p className="text-white/60 text-lg leading-relaxed mb-16">
                Most insurers operate with fragmented intelligence. Zenalyst sits above core systems, reinsurance, and finance to deliver real-time control across the entire insurance lifecycle.
              </p>
              <div className="p-8 rounded-[3rem] bg-white/5 border border-white/10 flex items-center gap-8">
                 <RefreshCw size={48} className="text-[#386641]" />
                 <div>
                    <h4 className="text-xl font-bold uppercase tracking-widest text-[#FFDE16]">Powered by ZenForce™</h4>
                    <p className="text-xs text-white/40 uppercase tracking-widest mt-1">End-to-End Insurance Intelligence</p>
                 </div>
              </div>
            </div>
            <div className="lg:w-1/2 w-full grid grid-cols-1 md:grid-cols-2 gap-6">
               {[
                 "Unified Premium Visibility",
                 "Automated Claims BOT Aging",
                 "Deterministic Reinsurance Recon",
                 "Predictive Fraud Signaling"
               ].map((item, i) => (
                 <div key={i} className="p-10 rounded-[2.5rem] bg-white/5 border border-white/10 hover:bg-white/10 transition-all flex items-center justify-center text-center">
                    <span className="text-xs font-bold uppercase tracking-widest">{item}</span>
                 </div>
               ))}
            </div>
          </div>
        </div>
      </section>

      {/* Core Use Cases */}
      <section className="py-40 bg-white relative z-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-40">
            <h2 className="text-5xl md:text-[10rem] font-tech font-bold uppercase tracking-tighter mb-8 text-[#201D1E]">Insurance <span className="text-[#386641]">Nodes</span></h2>
            <p className="text-[#8C8B8E] font-bold uppercase text-xs tracking-[0.7em]">Deterministic Intelligence for Underwriting & Claims Leaders</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <ProtocolNode 
              title="Premium & AR" tagline="Predictable Cash" icon={<Coins />} accent="bg-[#386641]"
              impact="20% Cycle Gain" description="Unified visibility across premium billing, collections, and receipts. Detection of delayed or short settlements automatically."
              outcomes={["Intermediary Aging", "Missed Collection Guard"]}
            />
            <ProtocolNode 
              title="Claims Intel" tagline="Settle Faster" icon={<Activity />} accent="bg-[#EC1F27]"
              impact="30% Cycle Cut" description="Claims intake, approval, and settlement tracking. Detection of duplicate, inflated, or suspicious claims in real-time."
              outcomes={["Leakage Detection", "Reserve Variance AI"]}
            />
            <ProtocolNode 
              title="Agent/Channel" tagline="Control distribution" icon={<HeartHandshake />} accent="bg-[#FFDE16]"
              impact="40% Dispute Cut" description="Commission calculation and payout validation. Detection of excess commissions and policy churn abuse."
              outcomes={["Persistency Analytics", "Incentive Guard"]}
            />
            <ProtocolNode 
              title="Reinsurance" tagline="Exposure Intel" icon={<Network />} accent="bg-[#201D1E]"
              impact="Improved Visibility" description="Treaty and facultative reinsurance tracking. Claims recoverable vs received reconciliation automatically."
              outcomes={["Cession Tracking", "Counterparty Guard"]}
            />
            <ProtocolNode 
              title="Auto Recon Hub" tagline="Eliminate Breaks" icon={<RefreshCw />} accent="bg-[#386641]"
              impact="90% Automation" description="Policy vs billing vs receipt recon. exception-driven workflows learning from past breaks across insurance platforms."
              outcomes={["Fast Quarter-End", "Audit Traceability"]}
            />
            <ProtocolNode 
              title="Risk & Fraud" tagline="Preventive Loss" icon={<ShieldAlert />} accent="bg-[#EC1F27]"
              impact="Early Detection" description="Continuous scanning for suspicious claims, premium diversion, and commission abuse patterns before they scale."
              outcomes={["Pattern Analysis", "Override Monitoring"]}
            />
            <ProtocolNode 
              title="Insurance MIS" tagline="Command Center" icon={<FileText />} accent="bg-[#201D1E]"
              impact="70% Effort Saved" description="Automated daily/weekly MIS. Product, region, and channel-level views with natural language variance explanation."
              outcomes={["Bottleneck Analysis", "Board-Ready Reporting"]}
            />
            <ProtocolNode 
              title="ZenForce Core" tagline="Decision Engine" icon={<Cpu />} accent="bg-[#FFDE16]"
              impact="Agentic Acts" description="Orchestrating autonomous AI agents that monitor, validate, and escalate risks across the insurance value chain."
              outcomes={["Explainable Reasoning", "Risk Correlation"]}
            />
          </div>
        </div>
      </section>

      {/* Sovereign Impact Matrix */}
      <section className="py-40 bg-[#FAF5E6] relative overflow-hidden z-20">
        <div className="absolute inset-0 grid-pattern opacity-[0.05] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center mb-24">
             <div className="inline-flex items-center gap-3 mb-6 text-[#386641]">
                <BarChart3 size={32} />
                <span className="text-xs font-bold uppercase tracking-[0.5em]">Cumulative Insurance Impact</span>
             </div>
             <h2 className="text-5xl md:text-[8rem] font-tech font-bold uppercase tracking-tighter leading-[0.8] text-[#201D1E]">
               RESULTS <span className="text-[#386641]">MANDATED</span>.
             </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Primary Impact Cards */}
            <div className="bg-white border border-black/5 rounded-[3.5rem] p-12 shadow-xl group hover:border-[#EC1F27]/20 transition-all flex flex-col justify-between">
               <div>
                  <div className="w-16 h-16 rounded-2xl bg-[#EC1F27]/5 flex items-center justify-center text-[#EC1F27] mb-10 group-hover:scale-110 transition-transform">
                     <History size={32} />
                  </div>
                  <h4 className="text-2xl font-tech font-bold text-[#201D1E] uppercase tracking-tight mb-4">Claims Velocity</h4>
                  <div className="text-6xl font-bold text-[#EC1F27] tracking-tighter mb-4">30%</div>
                  <div className="text-[10px] font-bold text-[#8C8B8E] uppercase tracking-[0.3em] mb-8">Faster Settlement Cycle</div>
               </div>
               <p className="text-sm text-[#8C8B8E] font-medium leading-relaxed border-t border-black/5 pt-8 italic">Automated bottleneck analysis and real-time intake tracking unblocks the settlement pipeline.</p>
            </div>

            <div className="bg-[#201D1E] rounded-[3.5rem] p-12 text-white shadow-2xl relative overflow-hidden group">
               <div className="absolute top-0 right-0 p-12 opacity-10 group-hover:rotate-12 transition-transform duration-1000"><ShieldCheck size={240} /></div>
               <div className="relative z-10">
                  <h4 className="text-2xl font-tech font-bold uppercase tracking-tight mb-8">Leakage Guard</h4>
                  <div className="text-7xl font-bold text-[#FFDE16] tracking-tighter mb-4">35%</div>
                  <div className="text-[10px] font-bold text-white/40 uppercase tracking-[0.3em] mb-12">Reduction in Claims Leakage</div>
                  <ul className="space-y-4">
                    {[
                      "90% Less Manual Reconciliation",
                      "Early Identification of High-Risk Claims",
                      "Reserve vs Payout Variance AI"
                    ].map((item, i) => (
                      <li key={i} className="flex items-center gap-3">
                         <CheckCircle2 size={16} className="text-[#386641]" />
                         <span className="text-[10px] font-bold uppercase tracking-widest text-white/80">{item}</span>
                      </li>
                    ))}
                  </ul>
               </div>
            </div>

            <div className="bg-white border border-black/5 rounded-[3.5rem] p-12 shadow-xl group hover:border-[#386641]/20 transition-all flex flex-col justify-between">
               <div>
                  <div className="w-16 h-16 rounded-2xl bg-[#386641]/5 flex items-center justify-center text-[#386641] mb-10 group-hover:scale-110 transition-transform">
                     <Coins size={32} />
                  </div>
                  <h4 className="text-2xl font-tech font-bold text-[#201D1E] uppercase tracking-tight mb-4">Cash Velocity</h4>
                  <div className="text-6xl font-bold text-[#386641] tracking-tighter mb-4">20%</div>
                  <div className="text-[10px] font-bold text-[#8C8B8E] uppercase tracking-[0.3em] mb-8">Faster Premium Realization</div>
               </div>
               <p className="text-sm text-[#8C8B8E] font-medium leading-relaxed border-t border-black/5 pt-8 italic">Automated reconciliation between policy systems and bank receipts unblocks capital faster.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-60 text-center relative overflow-hidden bg-white z-20">
        <div className="absolute inset-0 grid-pattern opacity-[0.03] pointer-events-none" />
        <div className="max-w-4xl mx-auto px-6 relative z-10">
           <h2 className="text-6xl md:text-[10rem] font-bold uppercase tracking-tighter mb-16 leading-[0.8]">
             Your AI <br/><span className="text-[#386641]">Control Tower</span>.
           </h2>
           <p className="text-[#8C8B8E] text-2xl md:text-4xl font-medium mb-24 italic opacity-60">
             Dashboards show history. Zenalyst runs the future.
           </p>
           <button onClick={onTryDemo} className="px-20 py-10 bg-[#201D1E] text-white rounded-[3rem] font-bold uppercase text-sm tracking-[0.5em] hover:bg-[#386641] transition-all shadow-8xl active:scale-95 group">
              BOOK A DEMO <Zap size={32} className="ml-8 inline text-[#FFDE16] group-hover:animate-pulse" />
           </button>
        </div>
      </section>
    </div>
  );
};

export default IndustryLandingInsurance;
