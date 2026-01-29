
import React, { useRef, useEffect, useState } from 'react';
import { 
  Cpu, Target, Landmark, BookOpen, 
  ArrowRight, Zap, ChevronRight
} from 'lucide-react';

const products = [
  { id: "ZF-01", title: "ZenForce Core", desc: "The central nervous system of the enterprise. It orchestrates autonomous reasoning across every fragmented data silo.", icon: <Cpu />, accent: "#EC1F27", tag: "Orchestration", specs: { latency: "12ms", throughput: "4.2B", mode: "Deterministic" } },
  { id: "ZR-02", title: "ZenRecon", desc: "A mathematical reconciliation engine built for zero-hallucination audits. Resolves value leaks in real-time.", icon: <Target />, accent: "#FFDE16", tag: "Reconciliation", specs: { accuracy: "100.00%", engine: "Logic V2", status: "Active" } },
  { id: "ZB-03", title: "ZenBank", desc: "Automated liquidity logic connecting directly to banking protocols. Predict cashflows without manual data entry.", icon: <Landmark />, accent: "#386641", tag: "Treasury", specs: { protocol: "ISO 20022", sync: "Live", security: "Secure" } },
  { id: "ZK-04", title: "ZenBooks", desc: "Autonomous financial close engine. Maps complex accounting rules to transactional truth.", icon: <BookOpen />, accent: "#6A994E", tag: "Compliance", specs: { framework: "GAAP", closeTime: "-85%", audit: "Immutable" } }
];

const ProductCard: React.FC<{ product: any, focus: number, onNavigate: () => void }> = ({ product, focus, onNavigate }) => {
  return (
    <div className="flex-shrink-0 w-[85vw] md:w-[60vw] lg:w-[45vw] px-8 md:px-12" style={{ transform: `scale(${0.8 + (focus * 0.2)})`, opacity: 0.4 + (focus * 0.6), transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)' }}>
      <div className={`relative aspect-video rounded-[3rem] md:rounded-[4rem] overflow-hidden border border-black/5 p-8 md:p-12 lg:p-16 flex flex-col justify-between ${focus > 0.6 ? 'bg-white shadow-2xl border-[#386641]/20' : 'bg-[#F8F9FA]'}`}>
          <div className="relative z-10 flex justify-between items-start gap-6">
            <div className="flex flex-col gap-2">
              <span className={`text-[10px] font-tech font-bold uppercase tracking-[0.4em] px-3 py-1 rounded-md mb-2`} style={{ color: focus > 0.8 ? 'white' : product.accent, backgroundColor: focus > 0.8 ? product.accent : 'rgba(0,0,0,0.05)' }}>{product.tag}</span>
              <h3 className="text-2xl md:text-5xl lg:text-6xl font-tech font-bold text-[#201D1E] uppercase tracking-tighter leading-[0.95] mb-4">{product.title}</h3>
              <p className="text-[#201D1E]/40 text-xs md:text-base font-medium leading-relaxed max-w-sm">{product.desc}</p>
            </div>
            <div className="w-14 h-14 md:w-20 lg:w-28 rounded-2xl bg-black/5 flex items-center justify-center text-[#201D1E] border border-black/10 transition-all duration-700">{React.cloneElement(product.icon as React.ReactElement, { size: 36, strokeWidth: 1.2 })}</div>
          </div>
          <div className="relative z-10 grid grid-cols-3 gap-4 md:gap-8 pt-8 md:pt-12 border-t border-black/5">
            {Object.entries(product.specs).map(([key, val], idx) => (
              <div key={idx} className="flex flex-col gap-1">
                <span className="text-[8px] font-tech font-bold text-[#201D1E]/20 uppercase tracking-widest">{key}</span>
                <span className="text-[10px] md:text-[11px] font-tech font-bold text-[#201D1E] uppercase">{val as string}</span>
              </div>
            ))}
          </div>
          {focus > 0.8 && (
            <button onClick={onNavigate} className="absolute bottom-8 right-8 w-12 h-12 rounded-full bg-[#201D1E] text-white flex items-center justify-center hover:bg-[#386641] transition-all animate-in fade-in slide-in-from-bottom-2"><ArrowRight size={20} /></button>
          )}
      </div>
    </div>
  );
};

const Features: React.FC<{ onNavigateToContact: () => void }> = ({ onNavigateToContact }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current || !railRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const progress = Math.max(0, Math.min(1, -rect.top / (rect.height - window.innerHeight)));
      setScrollProgress(progress);
      railRef.current.style.transform = `translateX(-${progress * (railRef.current.scrollWidth - window.innerWidth)}px)`;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section ref={containerRef} className="relative bg-[#F1F3F5]" style={{ height: '600vh' }}>
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <div className="absolute inset-0 grid-pattern opacity-[0.08] pointer-events-none" />
        <div className="absolute top-24 left-8 md:left-20 max-w-2xl z-50">
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-tech font-bold text-[#201D1E] uppercase tracking-tighter leading-[0.9] mb-4">The Sovereign <br/><span className="text-[#386641]">Intelligence</span> Stack.</h2>
        </div>
        <div ref={railRef} className="flex items-center h-full pt-[15rem] px-[30vw]">
          <div className="flex-shrink-0 w-[90vw] md:w-[65vw] lg:w-[50vw] px-12">
             <div className="p-12 md:p-32 rounded-[3.5rem] bg-[#FFDE16] text-[#201D1E] relative overflow-hidden group shadow-2xl">
                <Zap size={500} className="absolute -bottom-32 -right-32 text-black/5 rotate-12" />
                <h3 className="text-3xl md:text-5xl font-tech font-bold uppercase tracking-tighter mb-10 leading-[0.85]">Zenalyst AI <br/><span className="text-[#386641]">Workforce</span>.</h3>
                <button onClick={onNavigateToContact} className="px-10 py-5 bg-[#201D1E] text-white rounded-2xl font-tech font-bold uppercase text-xs tracking-widest hover:bg-[#386641] transition-all flex items-center gap-6 shadow-2xl group">BOOK A DEMO <ChevronRight size={22} className="group-hover:translate-x-2 transition-transform" /></button>
             </div>
          </div>
          {products.map((p, i) => {
            const pos = (i + 1) / products.length;
            const focus = Math.max(0, 1 - (Math.abs(scrollProgress - pos) * 3));
            return <ProductCard key={p.id} product={p} focus={focus} onNavigate={onNavigateToContact} />;
          })}
        </div>
      </div>
    </section>
  );
};

export default Features;
