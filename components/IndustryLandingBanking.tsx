
import React, { useEffect, useState } from 'react';
import { 
  ArrowRight, Zap, CheckCircle2, 
  Target, Cpu, Database, Landmark, 
  BarChart3, TrendingUp,
  FileText, ShieldCheck, RefreshCw, AlertCircle, Coins, ShieldAlert, Scale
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
  <div className="group relative bg-white border border-black/[0.06] rounded-[2.5rem] p-10 flex flex-col h-full hover:shadow-[0_40px_100px_-20px_rgba(0,0,0,0.08)] hover:border-[#FFDE16]/60 transition-all duration-700 overflow-hidden">
    <div className="absolute inset-0 grid-pattern opacity-[0.02] pointer-events-none" />
    <div className="relative z-10 flex-1">
      <div className="flex items-start justify-between mb-10">
        <div className={`w-12 h-12 rounded-2xl ${accent} bg-opacity-5 flex items-center justify-center transition-all duration-500 group-hover:scale-110`}>
          {React.cloneElement(icon as React.ReactElement, { size: 20, className: accent.replace('bg-', 'text-') })}
        </div>
        <div className="text-right">
          <div className="text-[8px] font-tech font-bold text-[#8C8B8E] uppercase tracking-[0.4em] mb-1">Index Goal</div>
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
              <CheckCircle2 size={12} className="text-[#201D1E]" />
              <span className="text-[10px] font-tech font-bold text-[#201D1E] uppercase tracking-tight">{o}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
    <div className="pt-8 border-t border-black/5 flex items-center justify-between">
      <span className="text-[9px] font-tech font-bold text-black/20 uppercase tracking-[0.4em]">Fiduciary Logic Active</span>
      <ArrowRight size={14} className="text-black/10 group-hover:text-[#201D1E] group-hover:translate-x-1 transition-all" />
    </div>
  </div>
);

const IndustryLandingBanking: React.FC<{ onTryDemo: () => void }> = ({ onTryDemo }) => {
  const layer2 = useParallaxOffset(0.08);

  return (
    <div className="bg-[#F8F9FA] min-h-screen font-tech selection:bg-[#FFDE16]/20 overflow-x-hidden">
      {/* Hero */}
      <section className="relative min-h-[95vh] flex items-center px-6 py-20 overflow-hidden">
        {/* Background Image Banner */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1444653356420-a6773229b740?auto=format&fit=crop&q=80&w=2000" 
            alt="Institutional Banking Intelligence" 
            className="w-full h-full object-cover grayscale opacity-[0.15] scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#F8F9FA] via-[#F8F9FA]/95 to-transparent" />
        </div>

        <div className="absolute inset-0 grid-pattern opacity-[0.03] pointer-events-none z-10" />
        
        <div className="max-w-7xl mx-auto w-full relative z-20">
          <div className="flex flex-col lg:flex-row gap-20 items-center">
            <div className="lg:w-3/5 text-left">
              <div className="inline-flex items-center gap-3 mb-10 px-6 py-2.5 bg-white rounded-xl border border-black/5 shadow-sm">
                <Landmark size={16} className="text-[#201D1E]" />
                <span className="text-[10px] font-bold text-[#201D1E] uppercase tracking-[0.5em]">Banking Sector Protocol</span>
              </div>
              <h1 className="text-6xl md:text-[9rem] font-bold uppercase tracking-tighter leading-[0.8] mb-12 text-[#201D1E] min-h-[2em]">
                <Typewriter text="ZENALYST FOR" className="block" delay={30} showCursor={false} />
                <Typewriter text="BANKING" className="block text-transparent bg-clip-text bg-gradient-to-r from-[#201D1E] to-[#8C8B8E]" startDelay={500} delay={50} showCursor={true} cursorClassName="text-[#201D1E]" />
              </h1>
              <p className="text-[#8C8B8E] text-2xl md:text-4xl font-medium leading-tight max-w-3xl mb-16 italic opacity-80 border-l-8 border-[#FFDE16] pl-10">
                The AI Control Tower for CFOs, CROs, COOs & Treasury Leaders. Real-time coherence across risk, cash, and performance.
              </p>
              <button onClick={onTryDemo} className="px-14 py-8 bg-[#201D1E] text-white rounded-[2rem] font-bold uppercase text-xs tracking-[0.5em] hover:bg-[#386641] transition-all shadow-7xl flex items-center gap-6 group">
                BOOK A DEMO <ArrowRight size={22} className="group-hover:translate-x-3 transition-transform" />
              </button>
            </div>
            <div className="lg:w-2/5 w-full relative z-10 space-y-8" style={{ transform: `translateY(${layer2 * -0.5}px)` }}>
               <div className="bg-[#201D1E] p-12 rounded-[3.5rem] text-white shadow-2xl relative overflow-hidden group">
                  <div className="absolute -bottom-10 -right-10 p-12 opacity-5"><Coins size={200} /></div>
                  <div className="text-[10px] font-bold text-[#FFDE16] uppercase tracking-[0.5em] mb-6">LIQUIDITY VISIBILITY DELTA</div>
                  <div className="text-7xl font-bold tracking-tighter text-[#FFDE16]">+20% <span className="text-2xl opacity-40">CYCLE</span></div>
                  <div className="mt-8 pt-8 border-t border-white/5 text-[9px] text-white/40 uppercase tracking-widest">Autonomous Reconciliation Fabric</div>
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
                Coherence over <span className="text-[#FFDE16]">Silos.</span>
              </h2>
              <p className="text-white/40 text-2xl leading-relaxed mb-12 italic font-medium">
                Banks don’t lack data. They lack real-time coherence across risk and compliance.
              </p>
              <p className="text-white/60 text-lg leading-relaxed mb-16">
                Most leaders operate with fragmented intelligence. Zenalyst sits above core banking, loan platforms, and treasury to deliver predictive control across the banking value chain.
              </p>
              <div className="p-8 rounded-[3rem] bg-white/5 border border-white/10 flex items-center gap-8">
                 <RefreshCw size={48} className="text-[#FFDE16]" />
                 <div>
                    <h4 className="text-xl font-bold uppercase tracking-widest text-[#FFDE16]">Powered by ZenForce™</h4>
                    <p className="text-xs text-white/40 uppercase tracking-widest mt-1">Agentic AI Decision Layer</p>
                 </div>
              </div>
            </div>
            <div className="lg:w-1/2 w-full grid grid-cols-1 md:grid-cols-2 gap-6">
               {[
                 "Unified Cash & Nostro Visibility",
                 "Automated Regulatory Snapshots",
                 "Deterministic Audit Trails",
                 "Predictive Risk Signaling"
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
            <h2 className="text-5xl md:text-[10rem] font-tech font-bold uppercase tracking-tighter mb-8 text-[#201D1E]">Banking <span className="text-[#FFDE16] outline-text">Nodes</span></h2>
            <p className="text-[#8C8B8E] font-bold uppercase text-xs tracking-[0.7em]">Deterministic Intelligence for Financial Leaders</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <ProtocolNode 
              title="Treasury Intel" tagline="Know Liquidity" icon={<Coins />} accent="bg-[#386641]"
              impact="20% Cycle Gain" description="Unified visibility across cash, nostro, and escrow. Real-time inflow/outflow monitoring and stress scenario simulation."
              outcomes={["Liquidity Gap Scan", "Concentration Alerts"]}
            />
            <ProtocolNode 
              title="Loan Collection" tagline="Predict NPAs" icon={<TrendingUp />} accent="bg-[#EC1F27]"
              impact="30% Early Detect" description="Behavioural trend analysis on repayment patterns. disbursement vs repayment tracking with slippage alerts."
              outcomes={["NPA Prevention", "Receivable Aging"]}
            />
            <ProtocolNode 
              title="AP Intelligence" tagline="Internal Rigor" icon={<Database />} accent="bg-[#201D1E]"
              impact="20% AP Efficiency" description="PO → Invoice → Payment tracking across branches. Detection of duplicate, inflated, or non-compliant invoices."
              outcomes={["Spend Leakage Guard", "Vendor Compliance"]}
            />
            <ProtocolNode 
              title="Auto Recon Hub" tagline="Eliminate Breaks" icon={<RefreshCw />} accent="bg-[#386641]"
              impact="90% Automation" description="Bank vs GL vs sub-ledger reconciliation at scale. Exception-driven workflows for unresolved reconciliation breaks."
              outcomes={["Zero Recurring Breaks", "Audit Closure Speed"]}
            />
            <ProtocolNode 
              title="Compliance Intel" tagline="Audit-Ready Daily" icon={<ShieldCheck />} accent="bg-[#FFDE16]"
              impact="70% Less Effort" description="Automated snapshotting for regulatory reporting. Complete audit trails across data, actions, and approvals."
              outcomes={["Explainable Variance", "Lower Observation"]}
            />
            <ProtocolNode 
              title="Risk & Fraud" tagline="Stop Loss Scaling" icon={<ShieldAlert />} accent="bg-[#EC1F27]"
              impact="Preventive Control" description="Scanning for unusual transaction patterns, suspicious account behaviour, and repeated reconciliation breaks."
              outcomes={["Anomaly Detection", "Preventive Intervention"]}
            />
            <ProtocolNode 
              title="Banking MIS" tagline="Command Center" icon={<FileText />} accent="bg-[#201D1E]"
              impact="70% Faster Cycles" description="Automated branch, region, and portfolio-level views. Natural language queries for real-time leadership insight."
              outcomes={["Static to Real-Time", "Branch Variance Explain."]}
            />
            <ProtocolNode 
              title="ZenForce Core" tagline="Decision Engine" icon={<Cpu />} accent="bg-[#FFDE16]"
              impact="Agentic Acts" description="Orchestrating autonomous AI agents that continuously monitor, validate, and escalate risks across the bank stack."
              outcomes={["Cross-Product Correlation", "Board-Ready Intelligence"]}
            />
          </div>
        </div>
      </section>

      {/* Redone Results Mandated */}
      <section className="py-40 bg-[#FAF5E6] relative overflow-hidden z-20">
        <div className="absolute inset-0 grid-pattern opacity-[0.05] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center mb-24">
             <div className="inline-flex items-center gap-3 mb-6 text-[#201D1E]">
                <BarChart3 size={32} />
                <span className="text-xs font-bold uppercase tracking-[0.5em]">Institutional Impact Ledger</span>
             </div>
             <h2 className="text-5xl md:text-[8rem] font-tech font-bold uppercase tracking-tighter leading-[0.8] text-[#201D1E]">
               RESULTS <span className="text-[#EC1F27]">MANDATED</span>.
             </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white border border-black/5 rounded-[3.5rem] p-12 shadow-xl group hover:border-[#386641]/20 transition-all flex flex-col justify-between">
               <div>
                  <div className="w-16 h-16 rounded-2xl bg-[#386641]/5 flex items-center justify-center text-[#386641] mb-10 group-hover:scale-110 transition-transform">
                     <Coins size={32} />
                  </div>
                  <h4 className="text-2xl font-tech font-bold text-[#201D1E] uppercase tracking-tight mb-4">Liquidity Delta</h4>
                  <div className="text-6xl font-bold text-[#386641] tracking-tighter mb-4">20%</div>
                  <div className="text-[10px] font-bold text-[#8C8B8E] uppercase tracking-[0.3em] mb-8">Faster Visibility Cycles</div>
               </div>
               <p className="text-sm text-[#8C8B8E] font-medium leading-relaxed border-t border-black/5 pt-8 italic">Automated reconciliation across accounts and GL positions unblocks liquidity reporting bottlenecks instantly.</p>
            </div>

            <div className="bg-[#201D1E] rounded-[3.5rem] p-12 text-white shadow-2xl relative overflow-hidden group">
               <div className="absolute top-0 right-0 p-12 opacity-10 group-hover:rotate-12 transition-transform duration-1000"><ShieldCheck size={240} /></div>
               <div className="relative z-10">
                  <h4 className="text-2xl font-tech font-bold uppercase tracking-tight mb-8">Portfolio Guard</h4>
                  <div className="text-7xl font-bold text-[#FFDE16] tracking-tighter mb-4">30%</div>
                  <div className="text-[10px] font-bold text-white/40 uppercase tracking-[0.3em] mb-12">Improved Early Detection</div>
                  <ul className="space-y-4">
                    {[
                      "90% Less Manual Reconciliation",
                      "Behavioral Trend Prediction",
                      "Risk Identification across Portfolios"
                    ].map((item, i) => (
                      <li key={i} className="flex items-center gap-3">
                         <CheckCircle2 size={16} className="text-[#386641]" />
                         <span className="text-[10px] font-bold uppercase tracking-widest text-white/80">{item}</span>
                      </li>
                    ))}
                  </ul>
               </div>
            </div>

            <div className="bg-white border border-black/5 rounded-[3.5rem] p-12 shadow-xl group hover:border-[#EC1F27]/20 transition-all flex flex-col justify-between">
               <div>
                  <div className="w-16 h-16 rounded-2xl bg-[#EC1F27]/5 flex items-center justify-center text-[#EC1F27] mb-10 group-hover:scale-110 transition-transform">
                     <Scale size={32} />
                  </div>
                  <h4 className="text-2xl font-tech font-bold text-[#201D1E] uppercase tracking-tight mb-4">Governance Hub</h4>
                  <div className="text-6xl font-bold text-[#EC1F27] tracking-tighter mb-4">70%</div>
                  <div className="text-[10px] font-bold text-[#8C8B8E] uppercase tracking-[0.3em] mb-8">Reduction in Compliance Effort</div>
               </div>
               <p className="text-sm text-[#8C8B8E] font-medium leading-relaxed border-t border-black/5 pt-8 italic">Autonomous snapshotting for regulatory reporting and real-time covenant monitoring across all entities.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-60 text-center relative overflow-hidden bg-white z-20">
        <div className="absolute inset-0 grid-pattern opacity-[0.03] pointer-events-none" />
        <div className="max-w-4xl mx-auto px-6 relative z-10">
           <h2 className="text-6xl md:text-[10rem] font-bold uppercase tracking-tighter mb-16 leading-[0.8]">
             Your AI <br/><span className="text-[#FFDE16] outline-text">Control Tower</span>.
           </h2>
           <p className="text-[#8C8B8E] text-2xl md:text-4xl font-medium mb-24 italic opacity-60">
             Reports show history. Zenalyst runs the future.
           </p>
           <button onClick={onTryDemo} className="px-20 py-10 bg-[#201D1E] text-white rounded-[3rem] font-bold uppercase text-sm tracking-[0.5em] hover:bg-[#386641] transition-all shadow-8xl active:scale-95 group">
              BOOK A DEMO <Zap size={32} className="ml-8 inline text-[#FFDE16] group-hover:animate-pulse" />
           </button>
        </div>
      </section>
    </div>
  );
};

export default IndustryLandingBanking;
