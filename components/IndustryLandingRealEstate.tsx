
import React, { useEffect, useState } from 'react';
import { 
  ArrowRight, Zap, CheckCircle2, 
  Target, Construction, 
  Landmark, 
  ShoppingCart, BarChart3, TrendingUp,
  Cpu, Database, Scale, Key, Map, AlertCircle, Activity, ShieldCheck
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
  <div className="group relative bg-white border border-black/[0.06] rounded-[2.5rem] p-10 flex flex-col h-full hover:shadow-[0_40px_100px_-20px_rgba(0,0,0,0.08)] hover:border-[#386641]/20 transition-all duration-700 overflow-hidden">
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
      <span className="text-[9px] font-tech font-bold text-black/20 uppercase tracking-[0.4em]">Autonomous Logic Active</span>
      <ArrowRight size={14} className="text-black/10 group-hover:text-[#386641] group-hover:translate-x-1 transition-all" />
    </div>
  </div>
);

const IndustryLandingRealEstate: React.FC<{ onTryDemo: () => void }> = ({ onTryDemo }) => {
  const layer2 = useParallaxOffset(0.08);

  return (
    <div className="bg-[#F8F9FA] min-h-screen font-tech selection:bg-[#386641]/10 overflow-x-hidden">
      {/* Hero */}
      <section className="relative min-h-[95vh] flex items-center px-6 py-20 overflow-hidden">
        {/* Background Image Banner */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=2000" 
            alt="Corporate Real Estate" 
            className="w-full h-full object-cover grayscale opacity-30 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-white via-white/95 to-transparent" />
        </div>
        
        <div className="absolute inset-0 grid-pattern opacity-[0.03] pointer-events-none z-10" />
        
        <div className="max-w-7xl mx-auto w-full relative z-20">
          <div className="flex flex-col lg:flex-row gap-20 items-center">
            <div className="lg:w-3/5 text-left">
              <div className="inline-flex items-center gap-3 mb-10 px-6 py-2.5 bg-[#FAF5E6] rounded-xl border border-[#FFDE16]/30 shadow-sm">
                <Target size={16} className="text-[#386641]" />
                <span className="text-[10px] font-bold text-[#201D1E] uppercase tracking-[0.5em]">Real Estate Sector Protocol</span>
              </div>
              <h1 className="text-6xl md:text-[10rem] font-bold uppercase tracking-tighter leading-[0.8] mb-12 text-[#201D1E] min-h-[2em]">
                <Typewriter text="ZENALYST FOR" className="block" delay={30} showCursor={false} />
                <Typewriter text="REAL ESTATE" className="block text-[#386641]" startDelay={500} delay={50} showCursor={true} cursorClassName="text-[#386641]" />
              </h1>
              <p className="text-[#8C8B8E] text-2xl md:text-4xl font-medium leading-tight max-w-3xl mb-16 italic opacity-80 border-l-8 border-[#386641] pl-10">
                The AI Control Tower for Promoters, CFOs & Boards. Unify data across systems for deterministic clarity.
              </p>
              <button onClick={onTryDemo} className="px-14 py-8 bg-[#201D1E] text-white rounded-[2rem] font-bold uppercase text-xs tracking-[0.5em] hover:bg-[#386641] transition-all shadow-7xl flex items-center gap-6 group">
                BOOK A DEMO <ArrowRight size={22} className="group-hover:translate-x-3 transition-transform" />
              </button>
            </div>
            <div className="lg:w-2/5 w-full relative z-10 space-y-8" style={{ transform: `translateY(${layer2 * -0.5}px)` }}>
               <div className="bg-[#201D1E] p-12 rounded-[3.5rem] text-white shadow-2xl relative overflow-hidden group">
                  <div className="absolute -bottom-10 -right-10 p-12 opacity-5"><Construction size={200} /></div>
                  <div className="text-[10px] font-bold text-[#FFDE16] uppercase tracking-[0.5em] mb-6">IRR PROTECTION DELTA</div>
                  <div className="text-7xl font-bold tracking-tighter text-[#FFDE16]">+600 <span className="text-2xl opacity-40">BPS</span></div>
                  <div className="mt-8 pt-8 border-t border-white/5 text-[9px] text-white/40 uppercase tracking-widest">Autonomous Drift Mitigation</div>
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
                Clarity is <span className="text-[#386641]">Control.</span>
              </h2>
              <p className="text-white/40 text-2xl leading-relaxed mb-12 italic font-medium">
                Real estate is not short of systems. It is short of clarity, timing, and control.
              </p>
              <p className="text-white/60 text-lg leading-relaxed mb-16">
                Most developers rely on fragmented dashboards. Zenalyst sits above your stack (SAP, SFDC, banking) to deliver real-time intelligence and executive control.
              </p>
              <div className="p-8 rounded-[3rem] bg-white/5 border border-white/10 flex items-center gap-8">
                 <Cpu size={48} className="text-[#386641]" />
                 <div>
                    <h4 className="text-xl font-bold uppercase tracking-widest text-[#FFDE16]">Powered by ZenForce™</h4>
                    <p className="text-xs text-white/40 uppercase tracking-widest mt-1">Agentic AI Decision Layer</p>
                 </div>
              </div>
            </div>
            <div className="lg:w-1/2 w-full grid grid-cols-1 md:grid-cols-2 gap-6">
               {[
                 "Unified Source of Truth",
                 "Automated MIS Generator",
                 "Deterministic Reporting",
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
            <h2 className="text-5xl md:text-[10rem] font-tech font-bold uppercase tracking-tighter mb-8 text-[#201D1E]">Sovereign <span className="text-[#386641]">Nodes</span></h2>
            <p className="text-[#8C8B8E] font-bold uppercase text-xs tracking-[0.7em]">Deterministic Intelligence Across the Asset Lifecycle</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <ProtocolNode 
              title="Finance & Bank" tagline="Control Cash Flow" icon={<Landmark />} accent="bg-[#386641]"
              impact="5-10% Recovery" description="Unified real-time cash visibility across all projects and SPVs. Automated recon with AI resolution of receipts."
              outcomes={["Zero Breaches", "Predictive Forecasting"]}
            />
            <ProtocolNode 
              title="Sales & CRM" tagline="Turn Demand to Cash" icon={<ShoppingCart />} accent="bg-[#EC1F27]"
              impact="8-15% Conversion" description="Unified customer intelligence across CRM and D2C. AI lead qualification and voice bots for pre-sales."
              outcomes={["Reduced Cancellations", "Faster Cycles"]}
            />
            <ProtocolNode 
              title="Legal & CLM" tagline="Visible Risk" icon={<Scale />} accent="bg-[#FFDE16]"
              impact="40% Fewer Disputes" description="AI contract lifecycle management for JDAs and EPCs. Clause deviation detection and compliance tracking."
              outcomes={["Milestone Tracking", "Legal Sovereignty"]}
            />
            <ProtocolNode 
              title="Land Engine" tagline="Strategic Deployment" icon={<Map />} accent="bg-[#201D1E]"
              impact="600 BPS Protected" description="AI-driven corridor scoring and automated title/zoning risk assessment. Deal structuring simulations."
              outcomes={["Title Guard", "Scenario Logic"]}
            />
            <ProtocolNode 
              title="Construction" tagline="Detect Overruns" icon={<Construction />} accent="bg-[#386641]"
              impact="3-7% Cost Saving" description="AI construction progress validation. RA bill and claim verification against BOQs and actual site progress."
              outcomes={["Bill Leakage Guard", "WBS Control"]}
            />
            <ProtocolNode 
              title="Commercial Lease" tagline="Maximize NOI" icon={<BarChart3 />} accent="bg-[#EC1F27]"
              impact="NOI Optimization" description="Lease abstraction and clause intelligence. Recovery of missed escalations and CAM leakage detection."
              outcomes={["Revenue Assurance", "Benchmarking"]}
            />
            <ProtocolNode 
              title="Asset Handover" tagline="Protect Value" icon={<Key />} accent="bg-[#201D1E]"
              impact="Lower OPEX" description="Digital handover workflows and document intelligence. Society automation and predictive maintenance."
              outcomes={["OC Compliance Vault", "Dispute Risk Pred."]}
            />
            <ProtocolNode 
              title="Executive Intel" tagline="Board-Ready Decisions" icon={<Cpu />} accent="bg-[#FFDE16]"
              impact="65% Faster Close" description="Explainable AI reasoning behind every alert. Cross-project and cross-asset risk correlation for leadership."
              outcomes={["Single Source Truth", "Early Warnings"]}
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
                <span className="text-xs font-bold uppercase tracking-[0.5em]">Cumulative Business Impact</span>
             </div>
             <h2 className="text-5xl md:text-[8rem] font-tech font-bold uppercase tracking-tighter leading-[0.8] text-[#201D1E]">
               RESULTS <span className="text-[#386641]">MANDATED</span>.
             </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Primary Impact Card */}
            <div className="lg:col-span-2 bg-[#201D1E] rounded-[3.5rem] p-12 text-white shadow-2xl relative overflow-hidden group">
               <div className="absolute top-0 right-0 p-12 opacity-10 group-hover:scale-110 transition-transform"><TrendingUp size={240} /></div>
               <div className="relative z-10 flex flex-col h-full justify-between">
                  <div>
                    <h4 className="text-2xl font-tech font-bold uppercase tracking-tight mb-8">Financial Acceleration</h4>
                    <div className="grid grid-cols-2 gap-12">
                       <div className="space-y-2">
                          <div className="text-6xl font-bold text-[#FFDE16] tracking-tighter">65%</div>
                          <div className="text-[10px] font-bold text-white/40 uppercase tracking-[0.3em]">Faster Financial Close</div>
                       </div>
                       <div className="space-y-2">
                          <div className="text-6xl font-bold text-[#386641] tracking-tighter">90%</div>
                          <div className="text-[10px] font-bold text-white/40 uppercase tracking-[0.3em]">Reconciliation Automation</div>
                       </div>
                    </div>
                  </div>
                  <div className="mt-12 p-6 bg-white/5 rounded-2xl border border-white/10">
                     <p className="text-xs text-white/60 leading-relaxed font-medium">Zenalyst typically accelerates cashflow by double digits across large Indian real estate groups within the first 6 months of deployment.</p>
                  </div>
               </div>
            </div>

            {/* Risk Card */}
            <div className="bg-white border border-black/5 rounded-[3.5rem] p-12 shadow-xl group hover:border-[#EC1F27]/20 transition-all">
               <div className="w-16 h-16 rounded-2xl bg-[#EC1F27]/5 flex items-center justify-center text-[#EC1F27] mb-10 group-hover:scale-110 transition-transform">
                  <ShieldCheck size={32} />
               </div>
               <h4 className="text-2xl font-tech font-bold text-[#201D1E] uppercase tracking-tight mb-4">IRR Protection</h4>
               <div className="text-6xl font-bold text-[#EC1F27] tracking-tighter mb-4">600</div>
               <div className="text-[10px] font-bold text-[#8C8B8E] uppercase tracking-[0.3em] mb-10">BPS Delta Guarded</div>
               <p className="text-sm text-[#8C8B8E] font-medium leading-relaxed italic">Early-warning signals across residential and commercial portfolios prevent margin erosion before capital is misallocated.</p>
            </div>

            {/* Scale Card */}
            <div className="bg-[#386641] rounded-[3.5rem] p-12 text-white shadow-xl relative group">
               <div className="absolute -bottom-10 -right-10 p-12 opacity-10"><Database size={160} /></div>
               <h4 className="text-xl font-tech font-bold uppercase tracking-tight mb-8">Infrastructure Hub</h4>
               <ul className="space-y-6">
                  {[
                    "3-7% Cost Overrun Reduction",
                    "Single Source of Truth across SPVs",
                    "Deterministic Close Audit Trail",
                    "Board-Ready Intelligence"
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-4">
                       <CheckCircle2 size={20} className="text-[#FFDE16]" />
                       <span className="text-xs font-bold uppercase tracking-widest">{item}</span>
                    </li>
                  ))}
               </ul>
            </div>

            {/* Comparison Card */}
            <div className="lg:col-span-2 bg-white border border-black/5 rounded-[3.5rem] p-12 shadow-xl relative overflow-hidden">
               <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                  <div className="opacity-40">
                     <div className="flex items-center gap-3 mb-6 text-[#8C8B8E]">
                        <AlertCircle size={16} />
                        <span className="text-[10px] font-bold uppercase tracking-[0.4em]">Legacy Approach</span>
                     </div>
                     <h5 className="text-lg font-tech font-bold text-[#201D1E] uppercase mb-4">Lagging MIS</h5>
                     <p className="text-xs text-[#8C8B8E] leading-relaxed">Manual reconciliations, fragmented dashboards, and reactive decision-making based on weeks-old data.</p>
                  </div>
                  <div className="relative">
                     <div className="absolute -right-4 -top-4"><Zap size={40} className="text-[#FFDE16]" /></div>
                     <div className="flex items-center gap-3 mb-6 text-[#386641]">
                        <Activity size={16} />
                        <span className="text-[10px] font-bold uppercase tracking-[0.4em]">Zenalyst Standard</span>
                     </div>
                     <h5 className="text-lg font-tech font-bold text-[#201D1E] uppercase mb-4">Proactive Control</h5>
                     <p className="text-xs text-[#8C8B8E] leading-relaxed">Agentic AI executing checks, validations, and follow-ups in real-time. Decisions based on foresight, not hindsight.</p>
                  </div>
               </div>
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
             Visuals show history. Zenalyst runs the future.
           </p>
           <button onClick={onTryDemo} className="px-20 py-10 bg-[#201D1E] text-white rounded-[3rem] font-bold uppercase text-sm tracking-[0.5em] hover:bg-[#386641] transition-all shadow-8xl active:scale-95 group">
              BOOK A DEMO <Zap size={32} className="ml-8 inline text-[#FFDE16] group-hover:animate-pulse" />
           </button>
        </div>
      </section>
    </div>
  );
};

export default IndustryLandingRealEstate;
