
import React, { useEffect, useState } from 'react';
import { 
  ArrowRight, Zap, CheckCircle2, 
  ShoppingBag, 
  BarChart3, TrendingUp,
  Cpu, Database, FileText, AlertTriangle, RefreshCw, RefreshCcw, AlertCircle, Package, Shield, ShieldCheck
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
  <div className="group relative bg-white border border-black/[0.06] rounded-[2.5rem] p-10 flex flex-col h-full hover:shadow-[0_40px_100px_-20px_rgba(0,0,0,0.08)] hover:border-[#EC1F27]/20 transition-all duration-700 overflow-hidden">
    <div className="absolute inset-0 grid-pattern opacity-[0.02] pointer-events-none" />
    <div className="relative z-10 flex-1">
      <div className="flex items-start justify-between mb-10">
        <div className={`w-12 h-12 rounded-2xl ${accent} bg-opacity-5 flex items-center justify-center transition-all duration-500 group-hover:scale-110`}>
          {React.cloneElement(icon as React.ReactElement, { size: 20, className: accent.replace('bg-', 'text-') })}
        </div>
        <div className="text-right">
          <div className="text-[8px] font-tech font-bold text-[#8C8B8E] uppercase tracking-[0.4em] mb-1">Outcome Index</div>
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
              <CheckCircle2 size={12} className="text-[#EC1F27]" />
              <span className="text-[10px] font-tech font-bold text-[#201D1E] uppercase tracking-tight">{o}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
    <div className="pt-8 border-t border-black/5 flex items-center justify-between">
      <span className="text-[9px] font-tech font-bold text-black/20 uppercase tracking-[0.4em]">Fabric Protocols Live</span>
      <ArrowRight size={14} className="text-black/10 group-hover:text-[#EC1F27] group-hover:translate-x-1 transition-all" />
    </div>
  </div>
);

const IndustryLandingRetail: React.FC<{ onTryDemo: () => void }> = ({ onTryDemo }) => {
  const layer2 = useParallaxOffset(0.08);

  return (
    <div className="bg-[#F8F9FA] min-h-screen font-tech selection:bg-[#EC1F27]/10 overflow-x-hidden">
      {/* Hero */}
      <section className="relative min-h-[95vh] flex items-center px-6 py-20 overflow-hidden">
        {/* Background Image Banner */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=2000" 
            alt="Retail Intelligence" 
            className="w-full h-full object-cover grayscale opacity-25 scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-white via-white/98 to-transparent" />
        </div>

        <div className="absolute inset-0 grid-pattern opacity-[0.03] pointer-events-none z-10" />
        
        <div className="max-w-7xl mx-auto w-full relative z-20">
          <div className="flex flex-col lg:flex-row gap-20 items-center">
            <div className="lg:w-3/5 text-left">
              <div className="inline-flex items-center gap-3 mb-10 px-6 py-2.5 bg-[#FAF5E6] rounded-xl border border-[#EC1F27]/30 shadow-sm">
                <ShoppingBag size={16} className="text-[#EC1F27]" />
                <span className="text-[10px] font-bold text-[#201D1E] uppercase tracking-[0.5em]">Retail Sector Protocol</span>
              </div>
              <h1 className="text-6xl md:text-[10rem] font-bold uppercase tracking-tighter leading-[0.8] mb-12 text-[#201D1E] min-h-[2em]">
                <Typewriter text="ZENALYST FOR" className="block" delay={30} showCursor={false} />
                <Typewriter text="RETAIL" className="block text-[#EC1F27]" startDelay={500} delay={50} showCursor={true} cursorClassName="text-[#EC1F27]" />
              </h1>
              <p className="text-[#8C8B8E] text-2xl md:text-4xl font-medium leading-tight max-w-3xl mb-16 italic opacity-80 border-l-8 border-[#EC1F27] pl-10">
                The AI Control Tower for CFOs, COOs & Retail Leaders. Drive profitable scale across channels.
              </p>
              <button onClick={onTryDemo} className="px-14 py-8 bg-[#201D1E] text-white rounded-[2rem] font-bold uppercase text-xs tracking-[0.5em] hover:bg-[#EC1F27] transition-all shadow-7xl flex items-center gap-6 group">
                BOOK A DEMO <ArrowRight size={22} className="group-hover:translate-x-3 transition-transform" />
              </button>
            </div>
            <div className="lg:w-2/5 w-full relative z-10 space-y-8" style={{ transform: `translateY(${layer2 * -0.5}px)` }}>
               <div className="bg-[#201D1E] p-12 rounded-[3.5rem] text-white shadow-2xl relative overflow-hidden group">
                  <div className="absolute -bottom-10 -right-10 p-12 opacity-5"><TrendingUp size={200} /></div>
                  <div className="text-[10px] font-bold text-[#FFDE16] uppercase tracking-[0.5em] mb-6">GROSS MARGIN PROTECTION</div>
                  <div className="text-7xl font-bold tracking-tighter text-[#FFDE16]">+4% <span className="text-2xl opacity-40">AVERAGE</span></div>
                  <div className="mt-8 pt-8 border-t border-white/5 text-[9px] text-white/40 uppercase tracking-widest">Real-time Channel Parity</div>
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
                Speed over <span className="text-[#EC1F27]">Fragmentation.</span>
              </h2>
              <p className="text-white/40 text-2xl leading-relaxed mb-12 italic font-medium">
                Retail struggles because margins and inventory move faster than intelligence.
              </p>
              <p className="text-white/60 text-lg leading-relaxed mb-16">
                Most leaders operate with fragmented visibility. Zenalyst sits above POS, ERP, and marketplaces to deliver real-time intelligence across the value chain.
              </p>
              <div className="p-8 rounded-[3rem] bg-white/5 border border-white/10 flex items-center gap-8">
                 <RefreshCw size={48} className="text-[#EC1F27]" />
                 <div>
                    <h4 className="text-xl font-bold uppercase tracking-widest text-[#FFDE16]">Powered by ZenForce™</h4>
                    <p className="text-xs text-white/40 uppercase tracking-widest mt-1">End-to-End Retail Intelligence</p>
                 </div>
              </div>
            </div>
            <div className="lg:w-1/2 w-full grid grid-cols-1 md:grid-cols-2 gap-6">
               {[
                 "Invoice → Payout → Bank credit sync",
                 "Automated MIS Variance Explainability",
                 "Dead-stock & Aging Analysis AI",
                 "Cross-Channel Fraud Detection"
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
            <h2 className="text-5xl md:text-[10rem] font-tech font-bold uppercase tracking-tighter mb-8 text-[#201D1E]">Retail <span className="text-[#EC1F27]">Protocols</span></h2>
            <p className="text-[#8C8B8E] font-bold uppercase text-xs tracking-[0.7em]">Deterministic Intelligence for Commerce Leaders</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <ProtocolNode 
              title="Revenue & AR" tagline="Sales to Cash" icon={<TrendingUp />} accent="bg-[#EC1F27]"
              impact="20% DSO Reduction" description="Unified revenue visibility across stores, D2C and marketplaces. Detection of delayed or short settlements automatically."
              outcomes={["Marketplace Recon", "Leakage Detection"]}
            />
            <ProtocolNode 
              title="Procure-to-Pay" tagline="AP Intelligence" icon={<Database />} accent="bg-[#201D1E]"
              impact="10-20% Efficiency" description="PO → GRN → Invoice flow. Early detection of duplicate or inflated invoices. Vendor-wise aging and payment cycle optimization."
              outcomes={["Reduced Disputes", "Vendor Leverage"]}
            />
            <ProtocolNode 
              title="Inventory WC" tagline="Reduce Stock" icon={<Package />} accent="bg-[#FFDE16]"
              impact="15% Lower Costs" description="Real-time visibility across warehouses. Identify slow-moving, dead-stock and demand-supply mismatches."
              outcomes={["Sell-through Logic", "Working Capital Hub"]}
            />
            <ProtocolNode 
              title="Margin Intel" tagline="Protect Profits" icon={<Shield />} accent="bg-[#EC1F27]"
              impact="4% Margin Lift" description="SKU-level margin visibility across channels. Detection of erosion due to pricing configuration errors."
              outcomes={["Promotion ROI", "Corrective Pricing"]}
            />
            <ProtocolNode 
              title="Returns & Fraud" tagline="Stop Leakage" icon={<AlertTriangle />} accent="bg-[#201D1E]"
              impact="35% Loss Reduction" description="Return pattern analysis. Detection of fake returns and refund abuse. Refund vs payout reconciliation across channels."
              outcomes={["Refund Audit", "Policy Enforcement"]}
            />
            <ProtocolNode 
              title="Automated MIS" tagline="Command Center" icon={<FileText />} accent="bg-[#386641]"
              impact="70% Faster Cycles" description="Automated MIS generation with natural language variance explanation. Regional and store-level reporting in seconds."
              outcomes={["Hindsight to Foresight", "No Manual Excel"]}
            />
            <ProtocolNode 
              title="Risk Monitor" tagline="Always-On Audit" icon={<RefreshCcw />} accent="bg-[#EC1F27]"
              impact="Audit-Ready" description="Continuously monitors for duplicate invoices, missing payouts, and abnormal overrides across the entire chain."
              outcomes={["Shrinkage Control", "Coupon Abuse Guard"]}
            />
            <ProtocolNode 
              title="ZenForce Core" tagline="The Decision Engine" icon={<Cpu />} accent="bg-[#FFDE16]"
              impact="Autonomous Acts" description="Agentic AI that doesn't just alert—it acts. Orchestrating autonomous agents for checks, validations, and follow-ups."
              outcomes={["Explainable Reasoning", "Early Warnings"]}
            />
          </div>
        </div>
      </section>

      {/* Performance Ledger */}
      <section className="py-40 bg-[#FAF5E6] relative overflow-hidden z-20">
        <div className="absolute inset-0 grid-pattern opacity-[0.05] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center mb-24">
             <div className="inline-flex items-center gap-3 mb-6 text-[#EC1F27]">
                <BarChart3 size={32} />
                <span className="text-xs font-bold uppercase tracking-[0.5em]">Measured Retail Impact</span>
             </div>
             <h2 className="text-5xl md:text-[8rem] font-tech font-bold uppercase tracking-tighter leading-[0.8] text-[#201D1E]">
               RESULTS <span className="text-[#EC1F27]">MANDATED</span>.
             </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Cash Cycle Card */}
            <div className="bg-white border border-black/5 rounded-[3.5rem] p-12 shadow-xl group hover:border-[#EC1F27]/20 transition-all flex flex-col justify-between">
               <div>
                  <div className="w-16 h-16 rounded-2xl bg-[#EC1F27]/5 flex items-center justify-center text-[#EC1F27] mb-10 group-hover:scale-110 transition-transform">
                     <TrendingUp size={32} />
                  </div>
                  <h4 className="text-2xl font-tech font-bold text-[#201D1E] uppercase tracking-tight mb-4">Cash Velocity</h4>
                  <div className="text-6xl font-bold text-[#EC1F27] tracking-tighter mb-4">20%</div>
                  <div className="text-[10px] font-bold text-[#8C8B8E] uppercase tracking-[0.3em] mb-8">Faster Cycle Realization</div>
               </div>
               <p className="text-sm text-[#8C8B8E] font-medium leading-relaxed border-t border-black/5 pt-8 italic">Automated reconciliation across ERP, payment gateways, and bank credits unblocks capital faster.</p>
            </div>

            {/* Profit Margin Card */}
            <div className="bg-[#201D1E] rounded-[3.5rem] p-12 text-white shadow-2xl relative overflow-hidden group">
               <div className="absolute top-0 right-0 p-12 opacity-10 group-hover:rotate-12 transition-transform duration-1000"><ShieldCheck size={240} /></div>
               <div className="relative z-10">
                  <h4 className="text-2xl font-tech font-bold uppercase tracking-tight mb-8">Margin Guard</h4>
                  <div className="text-7xl font-bold text-[#FFDE16] tracking-tighter mb-4">4%</div>
                  <div className="text-[10px] font-bold text-white/40 uppercase tracking-[0.3em] mb-12">Gross Margin Improvement</div>
                  <ul className="space-y-4">
                    {[
                      "90% Marketplace Recon Accuracy",
                      "Correction of Pricing Errors",
                      "Trade Spend Leakage Control"
                    ].map((item, i) => (
                      <li key={i} className="flex items-center gap-3">
                         <CheckCircle2 size={16} className="text-[#386641]" />
                         <span className="text-[10px] font-bold uppercase tracking-widest text-white/80">{item}</span>
                      </li>
                    ))}
                  </ul>
               </div>
            </div>

            {/* Inventory Card */}
            <div className="bg-white border border-black/5 rounded-[3.5rem] p-12 shadow-xl group hover:border-[#386641]/20 transition-all flex flex-col justify-between">
               <div>
                  <div className="w-16 h-16 rounded-2xl bg-[#386641]/5 flex items-center justify-center text-[#386641] mb-10 group-hover:scale-110 transition-transform">
                     <Package size={32} />
                  </div>
                  <h4 className="text-2xl font-tech font-bold text-[#201D1E] uppercase tracking-tight mb-4">Inventory Health</h4>
                  <div className="text-6xl font-bold text-[#386641] tracking-tighter mb-4">15%</div>
                  <div className="text-[10px] font-bold text-[#8C8B8E] uppercase tracking-[0.3em] mb-8">OPEX Cost Reduction</div>
               </div>
               <p className="text-sm text-[#8C8B8E] font-medium leading-relaxed border-t border-black/5 pt-8 italic">Dead-stock identification and sell-through analytics prevent working capital lock-ups.</p>
            </div>

            {/* Efficiency Card */}
            <div className="lg:col-span-2 bg-[#EC1F27] rounded-[3.5rem] p-12 text-white shadow-xl relative group">
               <div className="absolute bottom-0 right-0 p-12 opacity-10 group-hover:scale-110 transition-transform duration-1000"><FileText size={200} /></div>
               <div className="relative z-10 flex flex-col md:flex-row items-center gap-16">
                  <div className="flex-1">
                     <h4 className="text-3xl font-tech font-bold uppercase tracking-tight mb-6">Autonomous MIS</h4>
                     <p className="text-white/80 text-lg leading-relaxed mb-8">From fragmented Excel sheets to a real-time Command Center. Zenalyst eliminates the manual effort of variance explanation.</p>
                     <div className="flex items-center gap-8">
                        <div>
                           <div className="text-5xl font-bold tracking-tighter">70%</div>
                           <div className="text-[9px] font-bold uppercase tracking-[0.3em] text-white/40">Manual Effort Saved</div>
                        </div>
                        <div className="w-px h-12 bg-white/20" />
                        <div>
                           <div className="text-5xl font-bold tracking-tighter">35%</div>
                           <div className="text-[9px] font-bold uppercase tracking-[0.3em] text-white/40">Lower Returns Fraud</div>
                        </div>
                     </div>
                  </div>
                  <div className="w-full md:w-64 p-8 bg-white rounded-3xl text-[#201D1E] shadow-2xl border border-black/5 transform rotate-3 hover:rotate-0 transition-transform">
                     <div className="flex items-center gap-2 mb-4">
                        <AlertCircle size={14} className="text-[#EC1F27]" />
                        <span className="text-[9px] font-bold uppercase">System Signal</span>
                     </div>
                     <p className="text-[10px] font-bold leading-tight uppercase">Drift detected in North Region Marketplace B. Automated resolution triggered.</p>
                  </div>
               </div>
            </div>

            {/* Scale Node */}
            <div className="bg-white border border-black/5 rounded-[3.5rem] p-12 shadow-xl relative overflow-hidden flex flex-col justify-center text-center">
               <h4 className="text-lg font-tech font-bold text-[#201D1E] uppercase mb-4">Sovereign Deployment</h4>
               <p className="text-xs text-[#8C8B8E] uppercase tracking-widest leading-loose">
                  Single Source of Truth<br/>
                  Zero Hallucination Logic<br/>
                  Board-Ready Transparency<br/>
                  Cross-Channel Correlation
               </p>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-60 text-center relative overflow-hidden bg-white z-20">
        <div className="absolute inset-0 grid-pattern opacity-[0.03] pointer-events-none" />
        <div className="max-w-4xl mx-auto px-6 relative z-10">
           <h2 className="text-6xl md:text-[10rem] font-bold uppercase tracking-tighter mb-16 leading-[0.8]">
             Your AI <br/><span className="text-[#EC1F27]">Control Tower</span>.
           </h2>
           <p className="text-[#8C8B8E] text-2xl md:text-4xl font-medium mb-24 italic opacity-60">
             Dashboards show history. Zenalyst runs the future.
           </p>
           <button onClick={onTryDemo} className="px-20 py-10 bg-[#201D1E] text-white rounded-[3rem] font-bold uppercase text-sm tracking-[0.5em] hover:bg-[#EC1F27] transition-all shadow-8xl active:scale-95 group">
              BOOK A DEMO <Zap size={32} className="ml-8 inline text-[#FFDE16] group-hover:animate-pulse" />
           </button>
        </div>
      </section>
    </div>
  );
};

export default IndustryLandingRetail;
