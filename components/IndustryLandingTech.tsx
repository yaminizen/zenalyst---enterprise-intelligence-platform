
import React, { useEffect, useState } from 'react';
import { 
  ArrowRight, Zap, CheckCircle2, 
  Monitor, 
  BarChart3, TrendingUp,
  Cpu, Database, FileText, AlertCircle, RefreshCw, Kanban, HeartHandshake, Terminal, Server, Boxes, Users, ShieldCheck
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
  <div className="group relative bg-white border border-black/[0.06] rounded-[2.5rem] p-10 flex flex-col h-full hover:shadow-[0_40px_100px_-20px_rgba(0,0,0,0.08)] hover:border-[#EC1F27]/40 transition-all duration-700 overflow-hidden">
    <div className="absolute inset-0 grid-pattern opacity-[0.02] pointer-events-none" />
    <div className="relative z-10 flex-1">
      <div className="flex items-start justify-between mb-10">
        <div className={`w-12 h-12 rounded-2xl ${accent} bg-opacity-5 flex items-center justify-center transition-all duration-500 group-hover:scale-110`}>
          {React.cloneElement(icon as React.ReactElement, { size: 20, className: accent.replace('bg-', 'text-') })}
        </div>
        <div className="text-right">
          <div className="text-[8px] font-tech font-bold text-[#8C8B8E] uppercase tracking-[0.4em] mb-1">Impact Velocity</div>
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
      <span className="text-[9px] font-tech font-bold text-black/20 uppercase tracking-[0.4em]">Node Protocol v4.0</span>
      <ArrowRight size={14} className="text-black/10 group-hover:text-[#EC1F27] group-hover:translate-x-1 transition-all" />
    </div>
  </div>
);

const IndustryLandingTech: React.FC<{ onTryDemo: () => void }> = ({ onTryDemo }) => {
  const layer2 = useParallaxOffset(0.08);

  return (
    <div className="bg-[#F8F9FA] min-h-screen font-tech selection:bg-[#EC1F27]/10 overflow-x-hidden">
      {/* Hero */}
      <section className="relative min-h-[95vh] flex items-center px-6 py-20 overflow-hidden">
        {/* Background Image Banner */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=2000" 
            alt="Technology Architecture" 
            className="w-full h-full object-cover grayscale opacity-25 scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-white via-white/98 to-transparent" />
        </div>

        <div className="absolute inset-0 grid-pattern opacity-[0.03] pointer-events-none z-10" />
        
        <div className="max-w-7xl mx-auto w-full relative z-20">
          <div className="flex flex-col lg:flex-row gap-20 items-center">
            <div className="lg:w-3/5 text-left">
              <div className="inline-flex items-center gap-3 mb-10 px-6 py-2.5 bg-[#FAF5E6] rounded-xl border border-[#EC1F27]/30 shadow-sm">
                <Monitor size={16} className="text-[#EC1F27]" />
                <span className="text-[10px] font-bold text-[#201D1E] uppercase tracking-[0.5em]">Tech Sector Logic Layer</span>
              </div>
              <h1 className="text-6xl md:text-[9rem] font-bold uppercase tracking-tighter leading-[0.8] mb-12 text-[#201D1E] min-h-[2em]">
                <Typewriter text="ZENALYST FOR" className="block" delay={30} showCursor={false} />
                <Typewriter text="TECH COs" className="block text-[#EC1F27]" startDelay={500} delay={50} showCursor={true} cursorClassName="text-[#EC1F27]" />
              </h1>
              <p className="text-[#8C8B8E] text-2xl md:text-4xl font-medium leading-tight max-w-3xl mb-16 italic opacity-80 border-l-8 border-[#EC1F27] pl-10">
                Real-Time Intelligence for Delivery, Support & Leadership. No ETL. No Data Copies. No Lag.
              </p>
              <button onClick={onTryDemo} className="px-14 py-8 bg-[#201D1E] text-white rounded-[2rem] font-bold uppercase text-xs tracking-[0.5em] hover:bg-[#386641] transition-all shadow-7xl flex items-center gap-6 group">
                BOOK A DEMO <ArrowRight size={22} className="group-hover:translate-x-3 transition-transform" />
              </button>
            </div>
            <div className="lg:w-2/5 w-full relative z-10 space-y-8" style={{ transform: `translateY(${layer2 * -0.5}px)` }}>
               <div className="bg-[#201D1E] p-12 rounded-[3.5rem] text-white shadow-2xl relative overflow-hidden group">
                  <div className="absolute -bottom-10 -right-10 p-12 opacity-5"><Kanban size={200} /></div>
                  <div className="text-[10px] font-bold text-[#FFDE16] uppercase tracking-[0.5em] mb-6">DELIVERY RISK DETECTION</div>
                  <div className="text-7xl font-bold tracking-tighter text-[#FFDE16]">30% <span className="text-2xl opacity-40">EARLIER</span></div>
                  <div className="mt-8 pt-8 border-t border-white/5 text-[9px] text-white/40 uppercase tracking-widest">Autonomous Delivery Guard</div>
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
                Speed over <span className="text-[#EC1F27]">Latency.</span>
              </h2>
              <p className="text-white/40 text-2xl leading-relaxed mb-12 italic font-medium">
                Technology companies move fast. Their intelligence systems don’t.
              </p>
              <p className="text-white/60 text-lg leading-relaxed mb-16">
                Most organizations rely on batch ETL and delayed BI. Zenalyst sits directly above Jira, CRM, ERP and Support platforms to deliver live reasoning without the lag.
              </p>
              <div className="p-8 rounded-[3rem] bg-white/5 border border-white/10 flex items-center gap-8">
                 <RefreshCw size={48} className="text-[#EC1F27]" />
                 <div>
                    <h4 className="text-xl font-bold uppercase tracking-widest text-[#FFDE16]">Powered by ZenForce™</h4>
                    <p className="text-xs text-white/40 uppercase tracking-widest mt-1">Direct-Source Reasoning Layer</p>
                 </div>
              </div>
            </div>
            <div className="lg:w-1/2 w-full grid grid-cols-1 md:grid-cols-2 gap-6">
               {[
                 "❌ No ETL pipelines",
                 "❌ No replicated data warehouses",
                 "✔ Live queries on live systems",
                 "✔ Zero-Hallucination SQL Math"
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
            <h2 className="text-5xl md:text-[10rem] font-tech font-bold uppercase tracking-tighter mb-8 text-[#201D1E]">Tech <span className="text-[#EC1F27] outline-text">Nodes</span></h2>
            <p className="text-[#8C8B8E] font-bold uppercase text-xs tracking-[0.7em]">Deterministic Intelligence for Engineering & Support Leaders</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <ProtocolNode 
              title="Project Delivery" tagline="See Risk Early" icon={<Kanban />} accent="bg-[#EC1F27]"
              impact="30% Early Alert" description="Continuously monitor Jira, ERP, and CRM for milestones and outcomes. Identify slippage before month-end."
              outcomes={["Health Scores", "Burn Analysis"]}
            />
            <ProtocolNode 
              title="Support & CX" tagline="Signals to Revenue" icon={<HeartHandshake />} accent="bg-[#386641]"
              impact="Churn Prevention" description="Unified view across tickets, usage and CRM. AI clustering for root-cause detection and SLA breach prediction."
              outcomes={["Issue Routing", "Churn Signaling"]}
            />
            <ProtocolNode 
              title="Generative BI" tagline="Ask. Answer." icon={<Terminal />} accent="bg-[#201D1E]"
              impact="Instant Insights" description="Replace static dashboards with natural language queries across projects and sales. No pre-built reports required."
              outcomes={["Cross-System Logic", "Drill-Down Truth"]}
            />
            <ProtocolNode 
              title="No-ETL Advantage" tagline="Live Engineering" icon={<Server />} accent="bg-[#FFDE16]"
              impact="Zero Latency" description="Connect securely to live systems. Execute real-time read-only queries with business logic applied on the fly."
              outcomes={["Lower Maintenance", "Data Sovereignty"]}
            />
            <ProtocolNode 
              title="Cross-System AI" tagline="Unified Logic" icon={<Boxes />} accent="bg-[#386641]"
              impact="Aligned Teams" description="Reason across ERP (cost), CRM (pipeline) and Jira (effort) to see true margin and renewal risk in one view."
              outcomes={["End-to-End Vision", "Functional Truth"]}
            />
            <ProtocolNode 
              title="Agentic Execution" tagline="Acts & Explains" icon={<Cpu />} accent="bg-[#EC1F27]"
              impact="Proactive Control" description="Orchestrating agents that monitor, validate and trigger alerts or follow-ups automatically across the organization."
              outcomes={["Correlated Risk", "Early Warning HUD"]}
            />
            <ProtocolNode 
              title="Utilization AI" tagline="Optimize Talent" icon={<Users />} accent="bg-[#201D1E]"
              impact="Margin Recovery" description="Mapping time-tracking to revenue ledgers to see true resource utilization and leakage in high-stakes projects."
              outcomes={["Capacity Vision", "Billing Efficiency"]}
            />
            <ProtocolNode 
              title="Governance Guard" tagline="Audit Ready" icon={<ShieldCheck />} accent="bg-[#FFDE16]"
              impact="Compliance" description="Complete audit trails across every query and action. Zero hallucinations for regulatory and board reporting."
              outcomes={["Safe SQL Layer", "Explainable Output"]}
            />
          </div>
        </div>
      </section>

      {/* Sovereign Impact Matrix */}
      <section className="py-40 bg-[#FAF5E6] relative overflow-hidden z-20">
        <div className="absolute inset-0 grid-pattern opacity-[0.05] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center mb-24">
             <div className="inline-flex items-center gap-3 mb-6 text-[#201D1E]">
                <BarChart3 size={32} />
                <span className="text-xs font-bold uppercase tracking-[0.5em]">Measured Technology Outcomes</span>
             </div>
             <h2 className="text-5xl md:text-[8rem] font-tech font-bold uppercase tracking-tighter leading-[0.8] text-[#201D1E]">
               RESULTS <span className="text-[#EC1F27]">MANDATED</span>.
             </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Primary Impact Cards */}
            <div className="bg-white border border-black/5 rounded-[3.5rem] p-12 shadow-xl group hover:border-[#EC1F27]/20 transition-all flex flex-col justify-between">
               <div>
                  <div className="w-16 h-16 rounded-2xl bg-[#EC1F27]/5 flex items-center justify-center text-[#EC1F27] mb-10 group-hover:scale-110 transition-transform">
                     <Kanban size={32} />
                  </div>
                  <h4 className="text-2xl font-tech font-bold text-[#201D1E] uppercase tracking-tight mb-4">Delivery Cycle</h4>
                  <div className="text-6xl font-bold text-[#EC1F27] tracking-tighter mb-4">30%</div>
                  <div className="text-[10px] font-bold text-[#8C8B8E] uppercase tracking-[0.3em] mb-8">Earlier Risk Identification</div>
               </div>
               <p className="text-sm text-[#8C8B8E] font-medium leading-relaxed border-t border-black/5 pt-8 italic">Automated cross-correlation between Jira milestones and financial burn detects margin erosion early.</p>
            </div>

            <div className="bg-[#201D1E] rounded-[3.5rem] p-12 text-white shadow-2xl relative overflow-hidden group">
               <div className="absolute top-0 right-0 p-12 opacity-10 group-hover:rotate-12 transition-transform duration-1000"><ShieldCheck size={240} /></div>
               <div className="relative z-10">
                  <h4 className="text-2xl font-tech font-bold uppercase tracking-tight mb-8">Customer Guard</h4>
                  <div className="text-7xl font-bold text-[#FFDE16] tracking-tighter mb-4">+25%</div>
                  <div className="text-[10px] font-bold text-white/40 uppercase tracking-[0.3em] mb-12">Faster Support Resolution</div>
                  <ul className="space-y-4">
                    {[
                      "90% Less Manual BI Effort",
                      "Automated Root-Cause Clustering",
                      "Predictive SLA Breach Alerts"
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
                     <Terminal size={32} />
                  </div>
                  <h4 className="text-2xl font-tech font-bold text-[#201D1E] uppercase tracking-tight mb-4">Decision Velocity</h4>
                  <div className="text-6xl font-bold text-[#386641] tracking-tighter mb-4">50%</div>
                  <div className="text-[10px] font-bold text-[#8C8B8E] uppercase tracking-[0.3em] mb-8">Reduction in MIS Preparation</div>
               </div>
               <p className="text-sm text-[#8C8B8E] font-medium leading-relaxed border-t border-black/5 pt-8 italic">Generative BI allows leadership to query data directly from live systems without analyst dependency.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-60 text-center relative overflow-hidden bg-white z-20">
        <div className="absolute inset-0 grid-pattern opacity-[0.03] pointer-events-none" />
        <div className="max-w-4xl mx-auto px-6 relative z-10">
           <h2 className="text-6xl md:text-[10rem] font-bold uppercase tracking-tighter mb-16 leading-[0.8]">
             Your AI <br/><span className="text-[#EC1F27] outline-text">Control Tower</span>.
           </h2>
           <p className="text-[#8C8B8E] text-2xl md:text-4xl font-medium mb-24 italic opacity-60">
             Warehouses show yesterday. Zenalyst reasons today.
           </p>
           <button onClick={onTryDemo} className="px-20 py-10 bg-[#201D1E] text-white rounded-[3rem] font-bold uppercase text-sm tracking-[0.5em] hover:bg-[#386641] transition-all shadow-8xl active:scale-95 group">
              BOOK A DEMO <Zap size={32} className="ml-8 inline text-[#FFDE16] group-hover:animate-pulse" />
           </button>
        </div>
      </section>
    </div>
  );
};

export default IndustryLandingTech;
