
import React, { useState, useEffect, useRef } from 'react';
import { 
  Database, Network, ShieldCheck, GitMerge, 
  BrainCircuit, Terminal, Zap, FileJson,
  Code2, Split, Search, CheckCircle2,
  ArrowRight, Layers, Binary, Lock,
  RefreshCw, FileText, Activity, AlertTriangle,
  Server, Key, Eye, FileCode, Cloud,
  Globe, LayoutGrid, Cpu, HardDrive, Share2,
  BookOpen, AlertOctagon, Play, Plus, MoveDown,
  BarChart4, PieChart, TrendingUp, MousePointer2,
  AlertCircle, XCircle, Info, MessageSquare
} from 'lucide-react';
import Typewriter from './Typewriter';

// --- Parallax Helper Hook ---
const useParallax = (speed: number = 0.1) => {
  const [offset, setOffset] = useState(0);
  useEffect(() => {
    const handleScroll = () => requestAnimationFrame(() => {
      setOffset(window.scrollY * speed);
    });
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [speed]);
  return offset;
};

// --- Visual Components ---

const BinaryFlowBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    
    interface Stream {
      x: number;
      y: number;
      speed: number;
      chars: string[];
      color: string;
      fontSize: number;
      opacity: number;
    }

    let streams: Stream[] = [];
    const colors = ['#386641', '#EC1F27', '#FFDE16', '#201D1E'];

    const createStream = (w: number, h: number): Stream => {
      const length = Math.floor(Math.random() * 15) + 8;
      const chars = Array.from({length}, () => Math.random() > 0.5 ? '1' : '0');
      return {
        x: Math.random() * w,
        y: Math.random() * h,
        speed: (Math.random() * 1.0) + 0.2, // Slower, more majestic flow
        chars,
        color: colors[Math.floor(Math.random() * colors.length)],
        fontSize: Math.floor(Math.random() * 14) + 12, // 12-26px
        opacity: Math.random() * 0.15 + 0.05
      };
    };

    const init = () => {
      const dpr = window.devicePixelRatio || 1;
      const parent = canvas.parentElement;
      const rect = parent?.getBoundingClientRect();
      const w = rect?.width || window.innerWidth;
      const h = rect?.height || window.innerHeight;

      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.scale(dpr, dpr);

      streams = [];
      const count = 45; // Density
      for (let i = 0; i < count; i++) {
        streams.push(createStream(w, h));
      }
    };

    const draw = () => {
      const width = canvas.width / (window.devicePixelRatio || 1);
      const height = canvas.height / (window.devicePixelRatio || 1);
      
      ctx.clearRect(0, 0, width, height);

      streams.forEach(s => {
        ctx.font = `700 ${s.fontSize}px 'Space Grotesk'`;
        ctx.globalAlpha = s.opacity;
        ctx.fillStyle = s.color;
        
        // Draw binary string
        ctx.fillText(s.chars.join('  '), s.x, s.y);

        // Move
        s.x += s.speed;

        // Random bit flipping
        if (Math.random() > 0.92) {
           const idx = Math.floor(Math.random() * s.chars.length);
           s.chars[idx] = s.chars[idx] === '1' ? '0' : '1';
        }

        // Reset
        const textWidth = ctx.measureText(s.chars.join('  ')).width;
        if (s.x > width) {
          s.x = -textWidth;
          s.y = Math.random() * height;
        }
      });
      
      ctx.globalAlpha = 1;
      animationFrameId = requestAnimationFrame(draw);
    };

    window.addEventListener('resize', init);
    init();
    draw();

    return () => {
      window.removeEventListener('resize', init);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none z-0" />;
};

// New: Generative BI Section
const GenerativeBISection: React.FC = () => {
  const scrollY = useParallax(0.1);
  const [activeChart, setActiveChart] = useState(0);

  return (
    <section className="py-32 bg-white relative overflow-hidden border-b border-black/5">
      <div className="absolute inset-0 grid-pattern opacity-[0.03] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-24">
          <div className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 bg-[#FAF5E6] rounded-full border border-[#FFDE16]/30">
            <BarChart4 size={14} className="text-[#386641]" />
            <span className="text-[10px] font-tech font-bold text-[#201D1E] uppercase tracking-[0.4em]">Visual Outcome Engine</span>
          </div>
          <h2 className="text-5xl md:text-8xl font-tech font-bold uppercase tracking-tighter mb-8 leading-[0.85]">
            Generative <br/><span className="text-[#EC1F27]">BI & Vision</span>
          </h2>
          <p className="text-[#8C8B8E] max-w-3xl mx-auto text-xl font-medium leading-relaxed">
            Stop building dashboards manually. Zenalyst's <span className="text-[#201D1E] font-bold">Generative AI Workforce</span> maps your Data Fabric directly to deterministic visual intelligence.
          </p>
        </div>

        {/* The End-to-End Flow Graphic */}
        <div className="relative mt-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Step 1: Sources */}
            <div className="lg:col-span-3 space-y-4" style={{ transform: `translateY(${scrollY * 0.05}px)` }}>
               <div className="text-[10px] font-tech font-bold text-[#8C8B8E] uppercase tracking-widest mb-6">01. Source Streams</div>
               {['ERP_FIN_FEED', 'CRM_SALES_LOG', 'POS_TRANS_STREAM'].map((source, i) => (
                 <div key={i} className="bg-[#F8F9FA] p-5 rounded-2xl border border-black/5 flex items-center gap-4 group hover:bg-white transition-colors">
                    <div className="w-10 h-10 rounded-xl bg-white border border-black/5 flex items-center justify-center text-[#386641] group-hover:scale-110 transition-transform">
                      <Database size={18} />
                    </div>
                    <span className="text-[10px] font-tech font-bold text-[#201D1E]">{source}</span>
                 </div>
               ))}
            </div>

            {/* Step 2: The Logic Prism (Central) */}
            <div className="lg:col-span-3 flex flex-col items-center">
               <div className="relative group cursor-pointer" style={{ transform: `scale(${1 + Math.sin(scrollY * 0.01) * 0.05})` }}>
                  <div className="absolute inset-0 bg-[#FFDE16] rounded-full blur-3xl opacity-20 group-hover:opacity-40 animate-pulse" />
                  <div className="w-40 h-40 bg-[#201D1E] rounded-[3rem] rotate-45 flex items-center justify-center shadow-2xl relative z-10">
                     <div className="-rotate-45 flex flex-col items-center gap-2">
                        <Cpu className="text-[#FFDE16]" size={40} />
                        <span className="text-[8px] font-tech font-bold text-white uppercase tracking-[0.3em]">ZenEngine</span>
                     </div>
                  </div>
                  {/* Floating Particles */}
                  <div className="absolute -top-10 -right-10 w-4 h-4 bg-[#EC1F27] rounded-full animate-bounce" />
                  <div className="absolute -bottom-5 -left-10 w-3 h-3 bg-[#386641] rounded-full animate-ping" />
               </div>
               <div className="mt-12 text-center">
                  <div className="text-[10px] font-tech font-bold text-[#201D1E] uppercase tracking-widest mb-2">Processing Fabric</div>
                  <div className="flex gap-1 justify-center">
                    {[1,2,3].map(i => <div key={i} className="w-1 h-1 bg-[#386641] rounded-full animate-pulse" style={{ animationDelay: `${i*0.2}s` }} />)}
                  </div>
               </div>
            </div>

            {/* Step 3: The Dashboard Outcome */}
            <div className="lg:col-span-6 relative" style={{ transform: `translateY(${scrollY * -0.05}px)` }}>
               <div className="text-[10px] font-tech font-bold text-[#8C8B8E] uppercase tracking-widest mb-6 text-right lg:pr-12">02. Unified Vision Dashboard</div>
               
               {/* Dashboard Mockup */}
               <div className="bg-white rounded-[3rem] border border-black/10 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.15)] overflow-hidden">
                  <div className="bg-[#FAF5E6] px-8 py-4 border-b border-black/5 flex items-center justify-between">
                     <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-[#EC1F27]" />
                        <span className="text-[8px] font-tech font-bold text-[#201D1E] uppercase tracking-widest">Live Execution Trace</span>
                     </div>
                     <div className="flex gap-2">
                        <div className="w-12 h-2 bg-black/5 rounded-full" />
                        <div className="w-8 h-2 bg-black/5 rounded-full" />
                     </div>
                  </div>
                  <div className="p-10 grid grid-cols-2 gap-6">
                     {/* Big Metric */}
                     <div className="col-span-2 bg-[#F8F9FA] p-8 rounded-3xl border border-black/5">
                        <div className="flex items-center justify-between mb-4">
                           <span className="text-[10px] font-tech font-bold text-[#8C8B8E] uppercase tracking-widest">Consolidated Revenue</span>
                           <TrendingUp size={14} className="text-[#386641]" />
                        </div>
                        <div className="text-4xl font-tech font-bold text-[#201D1E]">$4,821,092.44</div>
                        <div className="mt-4 h-16 w-full flex items-end gap-1">
                           {[40, 70, 45, 90, 65, 80, 50, 85, 95].map((h, i) => (
                             <div key={i} className="flex-1 bg-[#386641]/10 rounded-t-md hover:bg-[#386641] transition-all duration-300" style={{ height: `${h}%` }} />
                           ))}
                        </div>
                     </div>
                     {/* Small Metric 1 */}
                     <div className="bg-[#F8F9FA] p-6 rounded-3xl border border-black/5">
                        <span className="text-[9px] font-tech font-bold text-[#8C8B8E] uppercase tracking-widest block mb-2">Margin Delta</span>
                        <div className="text-xl font-tech font-bold text-[#EC1F27]">+4.2%</div>
                     </div>
                     {/* Small Metric 2 */}
                     <div className="bg-[#F8F9FA] p-6 rounded-3xl border border-black/5">
                        <span className="text-[9px] font-tech font-bold text-[#8C8B8E] uppercase tracking-widest block mb-2">Data Veracity</span>
                        <div className="text-xl font-tech font-bold text-[#386641]">100%</div>
                     </div>
                  </div>
                  {/* Tooltip Overlay (Parallax) */}
                  <div 
                    className="absolute bottom-10 -right-6 bg-white border border-black/10 rounded-2xl p-4 shadow-2xl flex items-center gap-4 group"
                    style={{ transform: `translateY(${scrollY * 0.1}px)` }}
                  >
                     <div className="w-8 h-8 rounded-lg bg-[#386641] flex items-center justify-center text-white">
                        <MousePointer2 size={16} />
                     </div>
                     <div>
                        <div className="text-[10px] font-tech font-bold text-[#201D1E] uppercase">Drill-Down Active</div>
                        <div className="text-[8px] text-[#8C8B8E] uppercase font-bold">Trace to Source 0x33A</div>
                     </div>
                  </div>
               </div>
            </div>

          </div>

          {/* Connection Lines (Desktop) */}
          <div className="hidden lg:block absolute top-[55%] left-[23%] w-[10%] h-[2px] border-t border-dashed border-black/20" />
          <div className="hidden lg:block absolute top-[55%] left-[45%] w-[10%] h-[2px] border-t border-dashed border-black/20" />
        </div>

        {/* Feature Highlights */}
        <div className="mt-32 grid grid-cols-1 md:grid-cols-3 gap-12">
           <div className="flex flex-col gap-4">
              <div className="w-12 h-12 rounded-2xl bg-[#386641]/5 flex items-center justify-center text-[#386641]">
                 <Search size={24} />
              </div>
              <h4 className="text-lg font-tech font-bold uppercase tracking-tight text-[#201D1E]">Query to Viz</h4>
              <p className="text-sm text-[#8C8B8E] leading-relaxed font-medium">Ask for "Revenue vs Burn over last 6 months" and Zenalyst auto-generates the charts with verified data points.</p>
           </div>
           <div className="flex flex-col gap-4">
              <div className="w-12 h-12 rounded-2xl bg-[#EC1F27]/5 flex items-center justify-center text-[#EC1F27]">
                 <Activity size={24} />
              </div>
              <h4 className="text-lg font-tech font-bold uppercase tracking-tight text-[#201D1E]">Live Drift Detection</h4>
              <p className="text-sm text-[#8C8B8E] leading-relaxed font-medium">Dashboards auto-correct and alert when underlying system data shifts or re-normalizes.</p>
           </div>
           <div className="flex flex-col gap-4">
              <div className="w-12 h-12 rounded-2xl bg-[#FFDE16]/5 flex items-center justify-center text-[#201D1E]">
                 <Layers size={24} />
              </div>
              <h4 className="text-lg font-tech font-bold uppercase tracking-tight text-[#201D1E]">Persona Views</h4>
              <p className="text-sm text-[#8C8B8E] leading-relaxed font-medium">Automatic dashboard personalization. A CEO sees IRR; a Project Manager sees WBS cost variances.</p>
           </div>
        </div>
      </div>
    </section>
  );
};

// 0. Data Ingestion Section (Redesigned as Zenalyst Data Fabric)
const DataIngestionSection: React.FC = () => {
  const scrollY = useParallax(0.1);
  const card1Y = useParallax(0.08);
  const card2Y = useParallax(0.12);
  const card3Y = useParallax(0.05);

  return (
    <section className="py-32 bg-[#F8F9FA] text-[#201D1E] relative overflow-hidden border-y border-black/5">
      <div className="absolute inset-0 grid-pattern opacity-[0.05] pointer-events-none" />
      
      {/* Abstract Background Shapes */}
      <div 
        className="absolute top-0 right-[-10%] w-[500px] h-[500px] bg-[#386641]/5 rounded-full blur-[120px] pointer-events-none"
        style={{ transform: `translateY(${scrollY * 0.2}px)` }}
      />
      <div 
        className="absolute bottom-0 left-[-10%] w-[600px] h-[600px] bg-[#EC1F27]/5 rounded-full blur-[140px] pointer-events-none"
        style={{ transform: `translateY(${-scrollY * 0.1}px)` }}
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-24 reveal-on-scroll">
             <div className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 bg-white rounded-full border border-black/5 shadow-sm">
                <div className="w-2 h-2 rounded-full bg-[#386641] animate-ping" />
                <span className="text-[10px] font-tech font-bold text-[#201D1E] uppercase tracking-[0.4em]">Fabric Connectivity Node</span>
             </div>
             <h2 className="text-5xl md:text-8xl font-tech font-bold uppercase tracking-tighter mb-8 leading-[0.85]">
                Zenalyst <br/><span className="text-[#386641]">Data Fabric</span>
             </h2>
             <p className="text-[#8C8B8E] max-w-3xl mx-auto text-xl font-medium leading-relaxed">
                Connect and unify fragmented <span className="text-[#201D1E] font-bold">structured, semi-structured, and unstructured</span> streams into a single deterministic source of truth.
             </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-stretch relative">
            {/* Connection Visuals */}
            <div className="hidden lg:flex absolute top-1/2 left-[32%] z-20 items-center justify-center pointer-events-none">
              <Plus className="text-[#386641] opacity-20" size={48} strokeWidth={1} />
            </div>
            <div className="hidden lg:flex absolute top-1/2 right-[32%] z-20 items-center justify-center pointer-events-none">
              <Plus className="text-[#EC1F27] opacity-20" size={48} strokeWidth={1} />
            </div>

            {/* Structured Card */}
            <div 
              className="bg-white border border-black/5 rounded-[3.5rem] p-10 flex flex-col items-center text-center group hover:shadow-2xl hover:border-[#386641]/20 transition-all duration-700 h-full relative"
              style={{ transform: `translateY(${card1Y * 0.4}px)` }}
            >
                <div className="absolute top-6 left-6 text-[8px] font-tech font-bold text-black/10 uppercase tracking-widest">Type_01: RDBMS</div>
                <div className="mb-10 p-8 bg-[#386641]/5 rounded-[2.5rem] border border-[#386641]/10 group-hover:scale-105 transition-transform duration-700">
                    <div className="grid grid-cols-5 gap-2.5">
                        {Array.from({length: 25}).map((_, i) => (
                            <div key={i} className={`w-3.5 h-3.5 rounded-[3px] transition-colors duration-500 ${i % 3 === 0 ? 'bg-[#386641]' : 'bg-black/5'}`} />
                        ))}
                    </div>
                </div>
                <h3 className="text-[#201D1E] text-2xl font-tech font-bold uppercase tracking-widest mb-4">Structured</h3>
                <p className="text-[11px] text-[#8C8B8E] mb-10 min-h-[40px] font-bold uppercase tracking-widest leading-relaxed">Organized in Fixed Fields, <br/>Rows & Tables</p>
                
                <div className="w-full bg-[#F8F9FA] rounded-3xl p-6 text-left border border-black/5 mt-auto group-hover:bg-white transition-colors">
                    <div className="flex items-center gap-2 mb-3">
                      <Database size={14} className="text-[#386641]" />
                      <span className="text-[#386641] text-[9px] font-black uppercase tracking-widest">Connectors Active</span>
                    </div>
                    <p className="text-[10px] text-[#8C8B8E] leading-relaxed font-bold uppercase">SAP, Oracle, Zoho, Salesforce, SQL, Data Warehouses</p>
                </div>
            </div>

            {/* Semi-Structured Card */}
            <div 
              className="bg-white border border-[#FFDE16]/30 rounded-[3.5rem] p-10 flex flex-col items-center text-center group hover:shadow-2xl hover:border-[#FFDE16] transition-all duration-700 relative z-10 h-full"
              style={{ transform: `translateY(${card2Y * -0.3}px)` }}
            >
                <div className="absolute top-6 left-6 text-[8px] font-tech font-bold text-black/10 uppercase tracking-widest">Type_02: SCHEMA_FLEX</div>
                <div className="mb-10 p-8 bg-[#FFDE16]/5 rounded-[2.5rem] border border-[#FFDE16]/20 group-hover:scale-105 transition-transform duration-700">
                    <div className="grid grid-cols-5 gap-2.5 relative">
                        {Array.from({length: 25}).map((_, i) => (
                            <div key={i} className={`w-3.5 h-3.5 rounded-full transition-all duration-700 ${[2,7,12,14,24].includes(i) ? 'bg-[#FFDE16]' : 'bg-black/5'} ${[5,9,18].includes(i) ? 'opacity-30' : 'opacity-100'}`} />
                        ))}
                    </div>
                </div>
                <h3 className="text-[#201D1E] text-2xl font-tech font-bold uppercase tracking-widest mb-4">Semi-Structured</h3>
                <p className="text-[11px] text-[#8C8B8E] mb-10 min-h-[40px] font-bold uppercase tracking-widest leading-relaxed">Dynamic Schemas, <br/>Tags & Key-Value Pairs</p>
                
                <div className="w-full bg-[#F8F9FA] rounded-3xl p-6 text-left border border-black/5 mt-auto group-hover:bg-white transition-colors">
                    <div className="flex items-center gap-2 mb-3">
                      <FileJson size={14} className="text-[#FFDE16]" />
                      <span className="text-[#FFDE16] text-[9px] font-black uppercase tracking-widest">Parsing Engine Active</span>
                    </div>
                    <p className="text-[10px] text-[#8C8B8E] leading-relaxed font-bold uppercase">NoSQL, Mongo, JSON, XML, Email Headers, Bank Statements</p>
                </div>
            </div>

            {/* Unstructured Card */}
            <div 
              className="bg-white border border-black/5 rounded-[3.5rem] p-10 flex flex-col items-center text-center group hover:shadow-2xl hover:border-[#EC1F27]/20 transition-all duration-700 h-full relative"
              style={{ transform: `translateY(${card3Y * 0.6}px)` }}
            >
                <div className="absolute top-6 left-6 text-[8px] font-tech font-bold text-black/10 uppercase tracking-widest">Type_03: RAW_BLOB</div>
                <div className="mb-10 p-8 bg-[#EC1F27]/5 rounded-[2.5rem] border border-[#EC1F27]/10 group-hover:scale-105 transition-transform duration-700">
                     <div className="grid grid-cols-5 gap-2.5 relative">
                        {Array.from({length: 25}).map((_, i) => (
                            <div key={i} className={`w-3.5 h-3.5 rounded-[2px] transition-all duration-700 ${[1,4,11,15,22].includes(i) ? 'bg-[#EC1F27]' : 'bg-black/5'} transform`} style={{ transform: `translate(${Math.sin(scrollY * 0.01 + i)*3}px, ${Math.cos(scrollY * 0.01 + i)*3}px) rotate(${i*15}deg)` }} />
                        ))}
                    </div>
                </div>
                <h3 className="text-[#201D1E] text-2xl font-tech font-bold uppercase tracking-widest mb-4">Unstructured</h3>
                <p className="text-[11px] text-[#8C8B8E] mb-10 min-h-[40px] font-bold uppercase tracking-widest leading-relaxed">Raw Documents, <br/>Media & Free-Text</p>
                
                <div className="w-full bg-[#F8F9FA] rounded-3xl p-6 text-left border border-black/5 mt-auto group-hover:bg-white transition-colors">
                    <div className="flex items-center gap-2 mb-3">
                      <FileText size={14} className="text-[#EC1F27]" />
                      <span className="text-[#EC1F27] text-[9px] font-black uppercase tracking-widest">OCR & Vision Active</span>
                    </div>
                    <p className="text-[10px] text-[#8C8B8E] leading-relaxed font-bold uppercase">PDFs, Contracts, Invoices, GRNs, Images, Voice, Scanned Docs</p>
                </div>
            </div>
        </div>

        {/* Unified Data Source Visualization */}
        <div className="mt-8 relative flex flex-col items-center">
             <div className="text-center mb-8">
                <h3 className="text-2xl md:text-4xl font-tech font-bold text-[#201D1E] uppercase tracking-tighter">THE NEURAL COMMAND CENTER</h3>
                <div className="flex items-center justify-center gap-2 mt-2">
                   <div className="w-1 h-1 rounded-full bg-[#386641] animate-pulse" />
                   <span className="text-[9px] font-tech font-bold text-[#8C8B8E] uppercase tracking-[0.4em]">Autonomous Unified Intelligence Fabric</span>
                </div>
             </div>
             
             <div className="h-14 w-px bg-gradient-to-b from-[#386641] via-[#FFDE16] to-[#EC1F27] mb-8" />
             
             <div className="group relative w-full max-w-5xl">
                <div className="absolute inset-0 bg-gradient-to-r from-[#386641] via-[#FFDE16] to-[#EC1F27] rounded-[3rem] blur-2xl opacity-10 group-hover:opacity-20 transition-opacity" />
                <div className="bg-white border border-black/5 rounded-[3rem] p-1 shadow-2xl relative overflow-hidden">
                    <div className="bg-[#FAF5E6]/40 backdrop-blur-xl rounded-[2.8rem] py-10 px-16 flex flex-col md:flex-row items-center justify-between gap-10">
                        <div className="flex items-center gap-8">
                            <div className="w-20 h-20 bg-[#201D1E] rounded-3xl flex items-center justify-center text-[#FFDE16] shadow-xl group-hover:rotate-[360deg] transition-transform duration-1000">
                                <Cpu size={36} />
                            </div>
                            <div className="text-left">
                                <h3 className="text-3xl font-tech font-bold text-[#201D1E] uppercase tracking-tighter mb-1">Unified Intelligence Fabric</h3>
                                <div className="flex items-center gap-3">
                                    <Activity size={14} className="text-[#386641]" />
                                    <p className="text-[#8C8B8E] text-[10px] font-black uppercase tracking-[0.2em]">Synchronizing 200+ Nodes • 0% Hallucination Index</p>
                                </div>
                            </div>
                        </div>
                        <div className="flex flex-col items-end gap-2">
                            <div className="px-6 py-2.5 bg-[#386641] text-white rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg">Normalized Core v8.0</div>
                            <div className="text-[9px] font-tech font-bold text-[#8C8B8E] uppercase tracking-widest opacity-60">Deterministic Execution Ready</div>
                        </div>
                    </div>
                </div>
             </div>
             
             {/* Indicators */}
             <div className="mt-12 flex items-center gap-12 text-[9px] font-tech font-bold uppercase text-[#8C8B8E] tracking-[0.4em]">
                <div className="flex items-center gap-2"><CheckCircle2 size={14} className="text-[#386641]" /> Scalable</div>
                <div className="flex items-center gap-2"><CheckCircle2 size={14} className="text-[#386641]" /> Secure</div>
                <div className="flex items-center gap-2"><CheckCircle2 size={14} className="text-[#386641]" /> Universal</div>
             </div>
        </div>
      </div>
    </section>
  );
};

// 1. Terminal Simulation (Restored Feature)
const SelfHealingTerminal: React.FC = () => {
  const [lines, setLines] = useState<Array<{text: string, color: string, id: number}>>([]);
  const [step, setStep] = useState(0);
  
  const script = [
    { text: "> INITIATING QUERY: SELECT profit_margin FROM sales_data WHERE region = 'APAC'", color: "text-white" },
    { text: "> PARSING SQL AST...", color: "text-blue-400" },
    { text: "⚠ ERROR: Column 'profit_margin' not found in relation 'sales_data'", color: "text-red-500" },
    { text: "> AUTONOMOUS TRIGGER: SCHEMA_RECON_V2", color: "text-yellow-400" },
    { text: "> SEARCHING METADATA DICTIONARY...", color: "text-gray-400" },
    { text: "✔ FOUND: 'margin_pct' in table 'sales_fact_apac'", color: "text-green-400" },
    { text: "> REWRITING AST NODE [Selection]...", color: "text-blue-400" },
    { text: "> EXECUTING: SELECT margin_pct FROM sales_fact_apac WHERE region = 'APAC'", color: "text-white" },
    { text: "✔ SUCCESS: 142ms execution time", color: "text-green-400" },
    { text: "> SYSTEM READY.", color: "text-gray-500 animate-pulse" }
  ];

  useEffect(() => {
    if (step < script.length) {
      const timeout = setTimeout(() => {
        setLines(prev => [...prev, { ...script[step], id: Date.now() }]);
        setStep(prev => prev + 1);
      }, step === 0 ? 1000 : step === 3 ? 1500 : 600);
      return () => clearTimeout(timeout);
    } else {
       // Reset loop
       const timeout = setTimeout(() => {
         setLines([]);
         setStep(0);
       }, 5000);
       return () => clearTimeout(timeout);
    }
  }, [step]);

  return (
    <div className="w-full max-w-2xl mx-auto bg-[#1E1E1E] rounded-xl overflow-hidden shadow-2xl border border-white/10 font-mono text-xs md:text-sm my-12">
      <div className="bg-[#2D2D2D] px-4 py-2 flex items-center gap-2 border-b border-white/5">
        <div className="w-3 h-3 rounded-full bg-red-500/80" />
        <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
        <div className="w-3 h-3 rounded-full bg-green-500/80" />
        <div className="ml-auto text-[10px] text-gray-500 font-bold uppercase tracking-widest">Self-Heal Protocol Active</div>
      </div>
      <div className="p-6 h-[320px] flex flex-col justify-end">
        {lines.map((line) => (
          <div key={line.id} className={`${line.color} mb-1.5 font-medium tracking-tight`}>
            {line.text}
          </div>
        ))}
      </div>
    </div>
  );
};

// 2. Architecture Node (Deep Tech Version)
const ArchitectureNode: React.FC<{
  title: string;
  type: 'process' | 'decision' | 'storage';
  color: string;
  icon: React.ReactNode;
  specs?: string[]; // Added specs back
  children?: React.ReactNode;
}> = ({ title, type, color, icon, specs, children }) => {
  const baseClasses = "relative p-6 border border-black/5 flex flex-col items-center text-center transition-all duration-300 hover:shadow-xl hover:-translate-y-1 group z-10";
  const shapeClasses = type === 'decision' 
    ? "rotate-45 w-40 h-40 justify-center rounded-[2rem] bg-white mx-auto my-8 shadow-sm" 
    : "w-full rounded-[2rem] bg-white shadow-sm";
  
  const contentRotation = type === 'decision' ? "-rotate-45" : "";
  const textColor = color.replace('bg-', 'text-').replace('-500', '-700');

  return (
    <div className={`${baseClasses} ${shapeClasses}`}>
      <div className={`${contentRotation} flex flex-col items-center w-full`}>
        <div className={`w-10 h-10 rounded-xl ${color} bg-opacity-10 flex items-center justify-center mb-3 ${textColor}`}>
          {icon}
        </div>
        <h4 className="text-xs font-tech font-bold uppercase tracking-widest text-[#201D1E] mb-2">{title}</h4>
        
        {/* Technical Badges (Restored) */}
        {specs && specs.length > 0 && (
          <div className="flex flex-wrap justify-center gap-1 mb-2">
            {specs.map(s => (
              <span key={s} className="px-1.5 py-0.5 bg-black/5 rounded text-[8px] font-mono text-[#8C8B8E]">{s}</span>
            ))}
          </div>
        )}

        {children && <div className="text-[10px] text-[#8C8B8E] leading-relaxed font-medium">{children}</div>}
      </div>
    </div>
  );
};

// 3. Security Diagram
const SecurityDiagram: React.FC = () => {
  return (
    <div className="w-full bg-white rounded-[3rem] border border-black/5 shadow-2xl p-6 md:p-12 overflow-hidden relative">
      <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-[#386641] via-[#FFDE16] to-[#EC1F27]" />
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-2 mb-2 px-4 py-1 bg-[#386641]/10 rounded-full">
           <Lock size={12} className="text-[#386641]" />
           <span className="text-[10px] font-tech font-bold text-[#386641] uppercase tracking-[0.3em]">Bank-Grade Security Architecture</span>
        </div>
        <h3 className="text-3xl font-tech font-bold text-[#201D1E] uppercase tracking-tight">Data Flow & <span className="text-[#386641]">Encryption</span></h3>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 relative">
        
        {/* Zone 1: Client Apps */}
        <div className="relative p-6 border border-dashed border-black/20 rounded-3xl bg-[#F8F9FA]">
          <div className="absolute -top-4 left-6 px-4 py-1 bg-[#E9ECEF] text-[10px] font-tech font-bold uppercase tracking-widest text-[#8C8B8E]">Client Environment</div>
          <div className="grid grid-cols-2 gap-4 mb-4">
             {['SAP', 'Salesforce', 'Azure Blob', 'PostgreSQL'].map(app => (
               <div key={app} className="bg-white p-3 rounded-xl border border-black/5 flex items-center gap-2 shadow-sm">
                 <Database size={14} className="text-[#201D1E]" />
                 <span className="text-[10px] font-bold text-[#201D1E]">{app}</span>
               </div>
             ))}
          </div>
          <div className="mt-8 flex justify-center">
             <div className="text-center">
                <div className="text-[#EC1F27] text-[10px] font-bold mb-1">TLS 1.2 Encrypted</div>
                <ArrowRight className="text-[#EC1F27] animate-pulse mx-auto" />
                <div className="text-[#386641] text-[10px] font-bold mt-1">Meta-Data Pull Only</div>
             </div>
          </div>
        </div>

        {/* Zone 2: Zenalyst App (Proprietary) */}
        <div className="relative p-8 bg-[#201D1E] rounded-3xl text-white shadow-xl z-10">
          <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-[#FFDE16] text-[#201D1E] text-[10px] font-tech font-bold uppercase tracking-widest shadow-lg rounded-full">Zenalyst Core</div>
          
          <div className="space-y-6">
            <div className="bg-white/10 p-4 rounded-xl border border-white/10 backdrop-blur-sm">
               <div className="flex items-center gap-3 mb-2">
                 <Binary size={16} className="text-[#FFDE16]" />
                 <span className="text-xs font-bold uppercase tracking-widest">Semantic Ontology</span>
               </div>
               <p className="text-[10px] text-white/60 leading-relaxed">
                 Mapping raw data to business logic. No data storage in this layer.
               </p>
            </div>

            <div className="bg-white/10 p-4 rounded-xl border border-white/10 backdrop-blur-sm">
               <div className="flex items-center gap-3 mb-2">
                 <BrainCircuit size={16} className="text-[#EC1F27]" />
                 <span className="text-xs font-bold uppercase tracking-widest">Proprietary LLM</span>
               </div>
               <p className="text-[10px] text-white/60 leading-relaxed">
                 Mathematical reasoning engine. <span className="text-[#EC1F27] font-bold">NOT exposed to internet.</span>
               </p>
            </div>

            <div className="bg-white/10 p-4 rounded-xl border border-white/10 backdrop-blur-sm">
               <div className="flex items-center gap-3 mb-2">
                 <Network size={16} className="text-[#386641]" />
                 <span className="text-xs font-bold uppercase tracking-widest">Knowledge Graph</span>
               </div>
               <p className="text-[10px] text-white/60 leading-relaxed">
                 Relationship mapping across ERP and CRM entities.
               </p>
            </div>
          </div>
        </div>

        {/* Zone 3: Backend Storage */}
        <div className="relative p-6 border border-dashed border-black/20 rounded-3xl bg-[#F8F9FA]">
          <div className="absolute -top-4 right-6 px-4 py-1 bg-[#E9ECEF] text-[10px] font-tech font-bold uppercase tracking-widest text-[#8C8B8E]">Secure Backend</div>
          
          <div className="space-y-4 h-full flex flex-col justify-center">
             <div className="bg-white p-4 rounded-2xl border border-black/5 shadow-sm">
                <div className="flex items-center justify-between mb-2">
                   <div className="flex items-center gap-2">
                      <Server size={16} className="text-[#386641]" />
                      <span className="text-xs font-bold text-[#201D1E]">MongoDB</span>
                   </div>
                   <Lock size={12} className="text-[#386641]" />
                </div>
                <div className="text-[10px] font-bold text-[#386641] uppercase bg-[#386641]/10 px-2 py-1 rounded inline-block">AES-256 at Rest</div>
             </div>

             <div className="bg-white p-4 rounded-2xl border border-black/5 shadow-sm">
                <div className="flex items-center justify-between mb-2">
                   <div className="flex items-center gap-2">
                      <Zap size={16} className="text-[#EC1F27]" />
                      <span className="text-xs font-bold text-[#201D1E]">Redis</span>
                   </div>
                </div>
                <div className="text-[10px] text-[#8C8B8E]">Metadata Caching</div>
             </div>

             <div className="bg-white p-4 rounded-2xl border border-black/5 shadow-sm">
                <div className="flex items-center justify-between mb-2">
                   <div className="flex items-center gap-2">
                      <Layers size={16} className="text-[#FFDE16]" />
                      <span className="text-xs font-bold text-[#201D1E]">Chroma DB</span>
                   </div>
                </div>
                <div className="text-[10px] text-[#8C8B8E]">Vector Embeddings</div>
             </div>
          </div>
        </div>

        {/* Connecting Arrows (Desktop) */}
        <div className="hidden lg:block absolute top-1/2 left-[30%] -translate-y-1/2 w-[10%] h-[2px] border-t-2 border-dashed border-[#EC1F27]" />
        <div className="hidden lg:block absolute top-1/2 right-[30%] -translate-y-1/2 w-[10%] h-[2px] border-t-2 border-dashed border-[#EC1F27]" />

      </div>
      
      <div className="mt-8 flex items-center justify-center gap-6 text-[10px] font-tech font-bold uppercase text-[#8C8B8E] tracking-widest">
         <span className="flex items-center gap-2"><CheckCircle2 size={12} className="text-[#386641]" /> Firewall</span>
         <span className="flex items-center gap-2"><CheckCircle2 size={12} className="text-[#386641]" /> VPN</span>
         <span className="flex items-center gap-2"><CheckCircle2 size={12} className="text-[#386641]" /> IP Whitelisting</span>
      </div>
    </div>
  );
};

// --- Main Component ---

const TechnologySection: React.FC = () => {
  // Parallax offsets
  const yHero = useParallax(0.2);

  return (
    <div className="bg-[#F8F9FA] min-h-screen relative overflow-hidden">
       {/* Background Elements */}
       <div className="fixed inset-0 grid-pattern opacity-[0.03] pointer-events-none" />
       
       {/* --- 1. Hero Section --- */}
       <section className="relative pt-48 pb-32 px-6 overflow-hidden">
          <BinaryFlowBackground />
          <div className="max-w-7xl mx-auto text-center relative z-10" style={{ transform: `translateY(${yHero * 0.5}px)` }}>
            <div className="inline-flex items-center gap-2 mb-8 px-4 py-1.5 bg-white border border-black/5 rounded-full shadow-sm">
                <BrainCircuit size={14} className="text-[#EC1F27] animate-pulse" />
                <span className="text-[10px] font-tech font-bold text-[#201D1E] uppercase tracking-[0.3em]">Zenalyst Technology Stack v4.0</span>
            </div>
            <h1 className="text-6xl md:text-9xl font-tech font-bold text-[#201D1E] uppercase tracking-tighter mb-8 leading-[0.85] min-h-[2em]">
              <Typewriter text="Universal" className="block" delay={80} showCursor={false} />
              <Typewriter 
                text="Intelligence" 
                className="block text-transparent bg-clip-text bg-gradient-to-r from-[#386641] to-[#201D1E]" 
                startDelay={1500} 
                delay={150} 
                showCursor={true}
                hideCursorOnComplete={false}
                cursorClassName="text-[#386641]" 
              />
            </h1>
            <p className="text-[#8C8B8E] text-xl md:text-2xl font-medium max-w-2xl mx-auto leading-relaxed">
              We don't force LLMs to do math. We built a <span className="text-[#201D1E] font-bold decoration-[#FFDE16] underline decoration-4 underline-offset-4">Hybrid Engine</span> that combines generative understanding with deterministic execution.
            </p>
          </div>
       </section>

       {/* --- 1.5. Data Ingestion (Zenalyst Data Fabric) --- */}
       <DataIngestionSection />

       {/* --- 1.6. Generative BI Section (New) --- */}
       <GenerativeBISection />

       {/* --- 2. Cognitive Architecture (Deep Tech Flow) --- */}
       <section id="cognitive-architecture" className="py-20 relative bg-white border-y border-black/5">
          <div className="max-w-7xl mx-auto px-6">
             <div className="text-center mb-20">
                <h2 className="text-4xl md:text-6xl font-tech font-bold text-[#201D1E] uppercase tracking-tighter mb-4">
                  Cognitive <span className="text-[#EC1F27]">Architecture</span>
                </h2>
                <p className="text-[#8C8B8E] max-w-2xl mx-auto text-lg">
                   Our proprietary logic flow. From raw input to verifiable truth through a 4-pass hybrid pipeline.
                </p>
             </div>

             <div className="relative">
                {/* Visual Flowchart Connections (Background) */}
                <div className="absolute inset-0 z-0 pointer-events-none hidden lg:block">
                  <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-black/10 to-transparent" />
                  {/* Branch Lines */}
                  <svg className="absolute top-[340px] left-0 w-full h-[150px]" preserveAspectRatio="none">
                     <path d="M 50% 0 L 50% 40 L 25% 80 L 25% 150" fill="none" stroke="#E5E7EB" strokeWidth="2" strokeDasharray="5,5" />
                     <path d="M 50% 0 L 50% 40 L 75% 80 L 75% 150" fill="none" stroke="#E5E7EB" strokeWidth="2" strokeDasharray="5,5" />
                  </svg>
                </div>

                {/* Layer 1: Input & Metadata */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 relative z-10 mb-24">
                   {/* Left: Metadata Engine */}
                   <div className="lg:col-span-4 lg:col-start-2">
                      <div className="bg-[#F8F9FA] p-8 rounded-[2.5rem] border border-black/5 h-full relative overflow-hidden">
                         <div className="flex items-center gap-3 mb-6">
                            <Database className="text-[#386641]" />
                            <h3 className="text-sm font-tech font-bold text-[#386641] uppercase tracking-widest">Metadata Layer</h3>
                         </div>
                         <div className="space-y-3">
                            <div className="bg-white p-4 rounded-2xl border border-black/5 shadow-sm text-xs font-medium text-[#8C8B8E]">
                               <span className="block font-bold text-[#201D1E] mb-1">Source Ingestion</span>
                               PostgreSQL / ERP / Data Warehouse
                            </div>
                            <div className="flex justify-center"><ArrowRight className="rotate-90 text-[#8C8B8E]" size={14} /></div>
                            <div className="bg-[#201D1E] p-4 rounded-2xl border border-black/5 shadow-lg text-white text-xs">
                               <div className="flex items-center gap-2 mb-2">
                                  <Binary size={12} className="text-[#FFDE16]" />
                                  <span className="font-bold uppercase">Metadata Generator</span>
                               </div>
                               <div className="grid grid-cols-2 gap-2 text-[9px] text-white/60">
                                  <span className="bg-white/10 px-2 py-1 rounded">Column Stats</span>
                                  <span className="bg-white/10 px-2 py-1 rounded">Foreign Keys</span>
                               </div>
                            </div>
                         </div>
                      </div>
                   </div>

                   {/* Center: Query Intent */}
                   <div className="lg:col-span-2 flex flex-col items-center pt-12 gap-6">
                      <ArchitectureNode 
                        title="User Query" 
                        type="process" 
                        color="bg-blue-500" 
                        icon={<Terminal size={20} />}
                        specs={['NLP Ingest', 'Tokenization']}
                      >
                        Natural Language
                      </ArchitectureNode>
                      <ArrowRight className="rotate-90 text-[#386641]" />
                      <ArchitectureNode 
                        title="Intent Classifier" 
                        type="decision" 
                        color="bg-purple-500" 
                        icon={<Split size={20} />}
                        specs={['Math vs Text', 'Context: 128k']}
                      >
                         Routing Logic
                      </ArchitectureNode>
                   </div>
                   
                   {/* Right: Domain Knowledge Injection */}
                   <div className="lg:col-span-4">
                      <div className="bg-[#F8F9FA] p-8 rounded-[2.5rem] border border-black/5 h-full flex flex-col justify-center">
                         <div className="flex items-center gap-3 mb-6">
                            <BookOpen className="text-[#EC1F27]" />
                            <h3 className="text-sm font-tech font-bold text-[#EC1F27] uppercase tracking-widest">Domain Knowledge</h3>
                         </div>
                         <div className="bg-white p-6 rounded-2xl border border-black/5 shadow-sm mb-4">
                            <div className="text-[10px] font-bold text-[#201D1E] uppercase mb-2">Mathematical Training</div>
                            <p className="text-[10px] text-[#8C8B8E] leading-relaxed">
                               LLM trained on GAAP/IFRS logic, accounting formulas, and complex debit/credit relationships.
                            </p>
                         </div>
                         <div className="bg-white p-6 rounded-2xl border border-black/5 shadow-sm">
                            <div className="text-[10px] font-bold text-[#201D1E] uppercase mb-2">Query Rewriter</div>
                            <p className="text-[10px] text-[#8C8B8E] leading-relaxed">
                               Injects specific business context (e.g. "Profit" = "EBITDA - Capex").
                            </p>
                         </div>
                      </div>
                   </div>
                </div>

                {/* Layer 2: The Pipelines */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 relative z-10 mb-20">
                   {/* Structured Pipeline */}
                   <div className="relative p-8 bg-white border border-[#386641]/20 rounded-[3rem] shadow-xl">
                      <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#386641] text-white px-6 py-2 rounded-full text-[10px] font-tech font-bold uppercase tracking-widest shadow-lg">
                         Structured Pipeline (SQL)
                      </div>
                      <div className="mt-4 space-y-3">
                         {["Pass 1: Analysis & Cardinality", "Pass 2: SQL Generation (PostgreSQL)", "Pass 3: Schema Validation", "Pass 4: Safe Execution"].map((step, i) => (
                           <div key={i} className="flex items-center gap-4 p-3 bg-[#F8F9FA] rounded-xl border border-black/5">
                             <div className="w-6 h-6 rounded bg-white flex items-center justify-center text-[#386641] font-bold text-xs border border-black/5">{i+1}</div>
                             <span className="text-xs font-bold text-[#201D1E] uppercase">{step}</span>
                           </div>
                         ))}
                      </div>
                   </div>

                   {/* Unstructured Pipeline */}
                   <div className="relative p-8 bg-white border border-[#EC1F27]/20 rounded-[3rem] shadow-xl">
                      <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#EC1F27] text-white px-6 py-2 rounded-full text-[10px] font-tech font-bold uppercase tracking-widest shadow-lg">
                         Unstructured Pipeline (RAG)
                      </div>
                      <div className="mt-4 space-y-3">
                         {["PDF/Doc Batch Processor", "Vector Embedding (Chroma)", "Vision API Analysis", "Context Synthesis"].map((step, i) => (
                           <div key={i} className="flex items-center gap-4 p-3 bg-[#F8F9FA] rounded-xl border border-black/5">
                             <div className="w-6 h-6 rounded bg-white flex items-center justify-center text-[#EC1F27] font-bold text-xs border border-black/5">{String.fromCharCode(65+i)}</div>
                             <span className="text-xs font-bold text-[#201D1E] uppercase">{step}</span>
                           </div>
                         ))}
                      </div>
                   </div>
                </div>

                {/* Layer 3: Safety & Output */}
                <div className="max-w-3xl mx-auto relative z-10">
                   <div className="bg-[#FFDE16]/10 p-8 rounded-[3rem] border border-[#FFDE16] text-center">
                      <div className="flex flex-col items-center gap-6">
                         <div className="inline-flex items-center gap-2 px-4 py-1 bg-[#FFDE16] text-[#201D1E] rounded-full text-[10px] font-bold uppercase tracking-widest">
                            <ShieldCheck size={12} /> Safety Layer
                         </div>
                         <div className="flex gap-4 w-full max-w-lg">
                            <div className="flex-1 bg-white p-4 rounded-xl border border-[#FFDE16]/50 shadow-sm flex flex-col items-center">
                               <span className="text-[10px] font-bold text-[#201D1E] uppercase mb-1">SQL Safe?</span>
                               <div className="flex gap-2 text-[9px] font-bold"><span className="text-[#386641]">EXECUTE</span> / <span className="text-[#EC1F27]">BLOCK</span></div>
                            </div>
                            <div className="flex-1 bg-white p-4 rounded-xl border border-[#FFDE16]/50 shadow-sm flex flex-col items-center">
                               <div className="flex items-center gap-2 mb-1">
                                  <RefreshCw size={12} className="text-[#386641]" />
                                  <span className="text-[10px] font-bold text-[#201D1E] uppercase">Self-Heal</span>
                               </div>
                               <span className="text-[9px] text-[#8C8B8E]">Auto-Retry Logic</span>
                            </div>
                         </div>
                         <div className="bg-[#201D1E] text-white w-full py-4 rounded-2xl font-tech font-bold uppercase tracking-widest shadow-lg flex items-center justify-center gap-3">
                            <CheckCircle2 size={16} className="text-[#FFDE16]" /> Final Synthesis & Audit Trail
                         </div>
                      </div>
                   </div>
                </div>

             </div>
          </div>
       </section>

       {/* --- 2.5: Self-Healing Terminal Demo (Restored) --- */}
       <section className="py-20 bg-[#111] text-white overflow-hidden">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-12">
               <div className="inline-flex items-center gap-2 mb-4 text-[#FFDE16] text-[10px] font-tech font-bold uppercase tracking-[0.3em]">
                 <AlertOctagon size={14} className="animate-pulse" />
                 <span>Autonomous Error Correction</span>
               </div>
               <h2 className="text-3xl md:text-5xl font-tech font-bold uppercase tracking-tight mb-4">Self-Healing <span className="text-[#386641]">SQL Logic</span></h2>
               <p className="text-gray-400 max-w-2xl mx-auto text-sm">
                 Watch Zenalyst detect a schema drift (missing column) and autonomously correct the query using metadata awareness, without human intervention.
               </p>
            </div>
            <SelfHealingTerminal />
          </div>
       </section>

       {/* --- 3. Zero-Training Protocol (Privacy) --- */}
       <section className="py-20">
         <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
               <div>
                  <div className="inline-block px-3 py-1 bg-[#201D1E] text-white text-[10px] font-tech font-bold uppercase tracking-[0.3em] mb-6">Privacy First Architecture</div>
                  <h2 className="text-4xl md:text-6xl font-tech font-bold text-[#201D1E] uppercase tracking-tighter mb-6">
                     We Do <span className="text-[#EC1F27] line-through decoration-4">NOT</span> Train<br/>On Your Data.
                  </h2>
                  <p className="text-lg text-[#8C8B8E] leading-relaxed mb-8">
                     Zenalyst uses a <strong>Semantic Ontology approach</strong>. We map your data schema to understand <em>structure</em>, but we do not use your row-level data to train our base models.
                  </p>
                  
                  <div className="space-y-4">
                     {[
                        { title: "Ontology Only", desc: "We ingest metadata (column names, types) to build a graph, not the values." },
                        { title: "Mathematical Training", desc: "Our models are trained on accounting formulas (GAAP/IFRS) and SQL logic, not your customer lists." },
                        { title: "Ephemeral Context", desc: "Data processed for a query exists in memory only for the duration of that query." }
                     ].map((item, i) => (
                        <div key={i} className="flex gap-4 p-4 bg-white border border-black/5 rounded-2xl shadow-sm">
                           <div className="w-10 h-10 rounded-full bg-[#386641]/10 flex items-center justify-center text-[#386641] shrink-0">
                              <ShieldCheck size={20} />
                           </div>
                           <div>
                              <h4 className="font-tech font-bold text-[#201D1E] uppercase text-sm mb-1">{item.title}</h4>
                              <p className="text-xs text-[#8C8B8E]">{item.desc}</p>
                           </div>
                        </div>
                     ))}
                  </div>
               </div>
               
               {/* Visual: Training vs Ontology */}
               <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-tr from-[#386641]/20 to-transparent rounded-[3rem] blur-3xl opacity-50" />
                  <div className="bg-white p-8 rounded-[3rem] border border-black/5 shadow-2xl relative z-10">
                     <div className="flex items-center justify-between mb-8 pb-8 border-b border-black/5">
                        <div className="w-1/2 pr-4 border-r border-black/5 opacity-40 grayscale">
                           <div className="text-[10px] font-bold text-[#EC1F27] uppercase tracking-widest mb-2">Standard LLM (Others)</div>
                           <div className="h-24 bg-black/5 rounded-xl flex items-center justify-center mb-2">
                              <Database className="animate-pulse" />
                           </div>
                           <div className="text-[9px] text-center">Ingests Data {'>'} Updates Weights</div>
                        </div>
                        <div className="w-1/2 pl-4">
                           <div className="text-[10px] font-bold text-[#386641] uppercase tracking-widest mb-2">Zenalyst Engine</div>
                           <div className="h-24 bg-[#386641]/10 rounded-xl flex items-center justify-center mb-2 border border-[#386641]">
                              <FileCode className="text-[#386641]" />
                           </div>
                           <div className="text-[9px] text-center font-bold">Reads Schema {'>'} Executes Logic</div>
                        </div>
                     </div>
                     <div className="text-center">
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#F8F9FA] rounded-full border border-black/5">
                           <Eye size={14} className="text-[#201D1E]" />
                           <span className="text-[10px] font-bold text-[#8C8B8E] uppercase tracking-widest">Read-Only Access</span>
                        </div>
                     </div>
                  </div>
               </div>
            </div>
         </div>
       </section>

       {/* --- 4. Security Architecture (The Diagram) --- */}
       <section className="py-20 bg-[#F1F3F5] border-y border-black/5">
          <div className="max-w-7xl mx-auto px-6">
             <SecurityDiagram />
          </div>
       </section>

       {/* --- 5. Deployment Topology --- */}
       <section className="py-32 px-6">
          <div className="max-w-7xl mx-auto">
             <div className="text-center mb-20">
                <h2 className="text-4xl md:text-6xl font-tech font-bold text-[#201D1E] uppercase tracking-tighter mb-6">
                   Multi-Cloud <span className="text-[#386641]">Sovereignty</span>
                </h2>
                <p className="text-[#8C8B8E] max-w-2xl mx-auto text-lg">
                   Deploy where your data lives. We support complete isolation for regulated industries.
                </p>
             </div>

             <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Option A: Zenalyst Cloud */}
                <div className="p-10 bg-white border border-black/5 rounded-[3rem] shadow-xl hover:border-[#386641] transition-all group">
                   <div className="w-16 h-16 bg-[#386641] rounded-2xl flex items-center justify-center text-white mb-8 shadow-lg group-hover:scale-110 transition-transform">
                      <Cloud size={32} />
                   </div>
                   <div className="text-[10px] font-tech font-bold text-[#386641] uppercase tracking-[0.3em] mb-2">Managed Service</div>
                   <h3 className="text-2xl font-tech font-bold text-[#201D1E] uppercase tracking-tight mb-4">Zenalyst Private Cloud</h3>
                   <ul className="space-y-4 mb-8">
                      <li className="flex items-center gap-3 text-sm font-medium text-[#8C8B8E]"><CheckCircle2 size={16} className="text-[#386641]" /> Single-Tenant Isolation Available</li>
                      <li className="flex items-center gap-3 text-sm font-medium text-[#8C8B8E]"><CheckCircle2 size={16} className="text-[#386641]" /> ISO 27001:2022 Certified Infra</li>
                      <li className="flex items-center gap-3 text-sm font-medium text-[#8C8B8E]"><CheckCircle2 size={16} className="text-[#386641]" /> 99.9% Uptime SLA</li>
                   </ul>
                </div>

                {/* Option B: VPC / On-Prem */}
                <div className="p-10 bg-[#201D1E] border border-black/5 rounded-[3rem] shadow-xl text-white group">
                   <div className="w-16 h-16 bg-[#FFDE16] rounded-2xl flex items-center justify-center text-[#201D1E] mb-8 shadow-lg group-hover:scale-110 transition-transform">
                      <HardDrive size={32} />
                   </div>
                   <div className="text-[10px] font-tech font-bold text-[#FFDE16] uppercase tracking-[0.3em] mb-2">Enterprise Self-Host</div>
                   <h3 className="text-2xl font-tech font-bold text-white uppercase tracking-tight mb-4">Client VPC / On-Premise</h3>
                   <ul className="space-y-4 mb-8">
                      <li className="flex items-center gap-3 text-sm font-medium text-white/60"><CheckCircle2 size={16} className="text-[#FFDE16]" /> Data never leaves your network</li>
                      <li className="flex items-center gap-3 text-sm font-medium text-white/60"><CheckCircle2 size={16} className="text-[#FFDE16]" /> Air-gapped deployment capable</li>
                      <li className="flex items-center gap-3 text-sm font-medium text-white/60"><CheckCircle2 size={16} className="text-[#FFDE16]" /> Docker / Kubernetes Support</li>
                   </ul>
                </div>
             </div>
          </div>
       </section>

       {/* --- 6. Deterministic Edge Matrix (Redesigned) --- */}
       <section className="py-32 bg-white border-t border-black/5">
          <div className="max-w-7xl mx-auto px-6">
             <div className="text-center mb-20">
                <div className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 bg-[#EC1F27]/5 rounded-full border border-[#EC1F27]/20">
                   <Activity size={14} className="text-[#EC1F27]" />
                   <span className="text-[10px] font-tech font-bold text-[#EC1F27] uppercase tracking-[0.4em]">Comparative Advantage</span>
                </div>
                <h2 className="text-4xl md:text-6xl font-tech font-bold text-[#201D1E] uppercase tracking-tighter mb-4">
                   The <span className="text-[#386641]">Deterministic</span> Edge
                </h2>
                <p className="text-[#8C8B8E] text-sm font-bold uppercase tracking-[0.3em] max-w-xl mx-auto">
                   Why Zenalyst is the only architecture capable of high-stakes financial reasoning.
                </p>
             </div>

             <div className="overflow-x-auto no-scrollbar rounded-[3rem] border border-black/5 shadow-3xl bg-white">
                <table className="w-full border-collapse">
                   <thead>
                      <tr>
                         <th className="p-8 text-left border-b border-black/5 bg-[#F8F9FA] min-w-[200px]">
                            <span className="text-[10px] font-tech font-bold text-[#8C8B8E] uppercase tracking-[0.4em]">Capability Area</span>
                         </th>
                         <th className="p-8 text-center border-b-[6px] border-[#386641] bg-[#386641]/5 min-w-[250px] relative">
                            <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#386641]" />
                            <div className="flex flex-col items-center">
                               <Cpu size={24} className="text-[#386641] mb-2" />
                               <span className="font-tech font-bold text-[#386641] text-xl uppercase tracking-tighter">Zenalyst.ai</span>
                            </div>
                         </th>
                         <th className="p-8 text-center border-b border-black/5 min-w-[200px] opacity-60">
                            <div className="flex flex-col items-center">
                               <MessageSquare size={18} className="text-[#8C8B8E] mb-2" />
                               <span className="font-tech font-bold text-[#201D1E] text-xs uppercase tracking-widest">Generic LLMs</span>
                            </div>
                         </th>
                         <th className="p-8 text-center border-b border-black/5 min-w-[200px] opacity-60">
                            <div className="flex flex-col items-center">
                               <Search size={18} className="text-[#8C8B8E] mb-2" />
                               <span className="font-tech font-bold text-[#201D1E] text-xs uppercase tracking-widest">AI Search Tools</span>
                            </div>
                         </th>
                         <th className="p-8 text-center border-b border-black/5 min-w-[200px] opacity-60">
                            <div className="flex flex-col items-center">
                               <LayoutGrid size={18} className="text-[#8C8B8E] mb-2" />
                               <span className="font-tech font-bold text-[#201D1E] text-xs uppercase tracking-widest">Ecosystem Assistants</span>
                            </div>
                         </th>
                      </tr>
                   </thead>
                   <tbody>
                      {[
                         { 
                            feature: "Core Focus", 
                            zen: "Financial Decision Intelligence Platform", 
                            gen: "General-purpose conversational AI", 
                            search: "Research / summarization assistant", 
                            assist: "Productivity & document assistant" 
                         },
                         { 
                            feature: "Underlying Model", 
                            zen: "Proprietary Finance-Tuned LLM (Deterministic)", 
                            gen: "Generic LLM (language-based)", 
                            search: "Generic LLM with retrieval", 
                            assist: "GPT-based assistant integrated with Office 365" 
                         },
                         { 
                            feature: "Numerical Accuracy", 
                            zen: "100% verified across balance sheets & ledgers", 
                            gen: "Often hallucinates or approximates numbers", 
                            search: "Limited quantitative validation", 
                            assist: "Basic formula recognition only" 
                         },
                         { 
                            feature: "Data Sources", 
                            zen: "100+ sources — ERP, SQL, CRM, HRMS, APIs", 
                            gen: "Text-based or uploaded single files", 
                            search: "PDFs, Docs, limited structured data", 
                            assist: "Microsoft 365 apps (Excel, Word, etc.)" 
                         },
                         { 
                            feature: "Knowledge Graph", 
                            zen: "Built-in financial entity & relationship graph", 
                            gen: "None", 
                            search: "None", 
                            assist: "None" 
                         },
                         { 
                            feature: "Explainability", 
                            zen: "Every answer linked to data source; audit-ready", 
                            gen: "No traceability", 
                            search: "Limited citations", 
                            assist: "Basic citation only" 
                         },
                         { 
                            feature: "Deployment", 
                            zen: "On-prem / VPC / Private Cloud / API-first", 
                            gen: "SaaS only", 
                            search: "SaaS only", 
                            assist: "Ecosystem tenant only" 
                         },
                         { 
                            feature: "Use Case Strength", 
                            zen: "Due diligence, portfolio monitoring, CFO analytics", 
                            gen: "General Q&A", 
                            search: "Research summaries", 
                            assist: "Office automation" 
                         }
                      ].map((row, i) => (
                         <tr key={i} className="group hover:bg-[#FAF5E6]/30 transition-colors">
                            <td className="p-6 border-b border-black/5">
                               <span className="text-xs font-tech font-bold text-[#201D1E] uppercase tracking-tight">{row.feature}</span>
                            </td>
                            <td className="p-6 text-center border-b border-black/5 bg-[#386641]/5 border-x border-[#386641]/10">
                               <div className="flex flex-col items-center gap-2">
                                  <CheckCircle2 size={14} className="text-[#386641]" />
                                  <span className="text-[11px] font-black text-[#386641] uppercase leading-tight">{row.zen}</span>
                               </div>
                            </td>
                            <td className="p-6 text-center border-b border-black/5 bg-[#F8F9FA]/30 group-hover:bg-transparent">
                               <div className="flex flex-col items-center gap-1 opacity-60">
                                  <AlertCircle size={12} className="text-[#EC1F27]" />
                                  <span className="text-[10px] font-medium text-[#8C8B8E] uppercase">{row.gen}</span>
                               </div>
                            </td>
                            <td className="p-6 text-center border-b border-black/5 bg-[#F8F9FA]/30 group-hover:bg-transparent">
                               <div className="flex flex-col items-center gap-1 opacity-60">
                                  <AlertCircle size={12} className="text-[#EC1F27]" />
                                  <span className="text-[10px] font-medium text-[#8C8B8E] uppercase">{row.search}</span>
                               </div>
                            </td>
                            <td className="p-6 text-center border-b border-black/5 bg-[#F8F9FA]/30 group-hover:bg-transparent">
                               <div className="flex flex-col items-center gap-1 opacity-60">
                                  <AlertCircle size={12} className="text-[#EC1F27]" />
                                  <span className="text-[10px] font-medium text-[#8C8B8E] uppercase">{row.assist}</span>
                               </div>
                            </td>
                         </tr>
                      ))}
                   </tbody>
                </table>
             </div>
             
             <div className="mt-16 bg-[#201D1E] p-10 rounded-[3rem] flex flex-col md:flex-row items-center justify-between text-white overflow-hidden relative group">
                <div className="absolute top-0 right-0 p-10 opacity-10 pointer-events-none group-hover:scale-110 transition-transform"><Info size={140} /></div>
                <div className="relative z-10 max-w-xl text-center md:text-left">
                  <h4 className="text-[#FFDE16] text-[10px] font-tech font-bold uppercase tracking-[0.4em] mb-2">The Sovereign Mandate</h4>
                  <p className="text-xl font-tech font-bold uppercase tracking-tight">Stop using "Wrappers" for high-stakes financial decisions.</p>
                </div>
                <button className="relative z-10 mt-8 md:mt-0 px-10 py-5 bg-[#386641] hover:bg-[#6A994E] text-white rounded-2xl font-tech font-bold uppercase text-[10px] tracking-widest transition-all shadow-xl flex items-center gap-4 group/btn">
                  Request Technical Deep-Dive <ArrowRight size={18} className="group-hover/btn:translate-x-2 transition-transform" />
                </button>
             </div>
          </div>
       </section>

    </div>
  );
};

export default TechnologySection;
