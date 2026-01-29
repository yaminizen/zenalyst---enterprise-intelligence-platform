
import React, { useEffect, useState, useRef, useCallback } from 'react';
import { X, Check } from 'lucide-react';

const ComparisonBox: React.FC<{ 
  title: string; 
  items: string[]; 
  isMain?: boolean; 
  scaleFactor?: number;
  type: 'market' | 'zenalyst' | 'legacy'
}> = ({ title, items, isMain, scaleFactor = 1, type }) => {
  const boxRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!boxRef.current) return;
    const rect = boxRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const tiltX = (y - centerY) / 25;
    const tiltY = (centerX - x) / 25;
    setTilt({ x: tiltX, y: tiltY });
  }, []);

  const handleMouseLeave = useCallback(() => {
    setTilt({ x: 0, y: 0 });
  }, []);

  if (isMain) {
    return (
      <div 
        ref={boxRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="p-12 bg-[#FFDE16] relative overflow-hidden reveal-on-scroll shadow-[0_0_60px_rgba(255,222,22,0.2)] z-10 will-change-transform perspective-[1000px] transition-all duration-200"
        style={{ 
          transform: `scale(${scaleFactor}) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
          transformStyle: 'preserve-3d'
        }}
      >
        <div className="absolute top-0 right-0 p-4 opacity-10" style={{ transform: 'translateZ(-20px)' }}>
          <Check size={120} className="text-black" />
        </div>
        <div className="inline-block px-3 py-1 bg-[#201D1E] text-[#FFDE16] text-[9px] font-tech font-bold uppercase tracking-widest mb-8" style={{ transform: 'translateZ(30px)' }}>
          AGENTIC AI LAYER
        </div>
        <h3 className="text-3xl font-tech font-bold text-[#201D1E] uppercase mb-10 pb-4 border-b border-black/10 tracking-tighter" style={{ transform: 'translateZ(50px)' }}>
          {title}
        </h3>
        <ul className="space-y-6" style={{ transform: 'translateZ(20px)' }}>
          {items.map(item => (
            <li key={item} className="flex gap-4 text-[#201D1E] text-sm font-bold uppercase tracking-tight">
              <Check size={20} className="text-[#201D1E] shrink-0" strokeWidth={3} /> {item}
            </li>
          ))}
        </ul>
      </div>
    );
  }

  return (
    <div 
      ref={boxRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`p-12 reveal-on-scroll perspective-[1000px] transition-all duration-200 ${type === 'market' ? 'border-r border-black/5' : ''}`}
      style={{ 
        transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        transformStyle: 'preserve-3d'
      }}
    >
      <h3 className="text-xl font-tech font-bold text-[#201D1E] uppercase mb-10 pb-4 border-b border-black/5 tracking-widest" style={{ transform: 'translateZ(30px)' }}>
        {title}
      </h3>
      <ul className="space-y-6" style={{ transform: 'translateZ(10px)' }}>
        {items.map(item => (
          <li key={item} className="flex gap-4 text-[#8C8B8E] text-sm font-bold">
            <X size={18} className="text-[#EC1F27] shrink-0" /> {item}
          </li>
        ))}
      </ul>
    </div>
  );
};

const Comparison: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scaleFactor, setScaleFactor] = useState(1);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const center = viewportHeight / 2;
      const itemCenter = rect.top + rect.height / 2;
      const distance = Math.abs(itemCenter - center);
      const s = Math.max(1, 1.1 - (distance / viewportHeight) * 0.2);
      setScaleFactor(s);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section ref={containerRef} className="py-40 bg-[#F8F9FA] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-24 reveal-on-scroll">
          <h2 className="text-4xl md:text-7xl font-tech font-bold mb-6 uppercase tracking-tighter text-[#201D1E]">The <span className="text-[#EC1F27]">Zenforce</span> Edge.</h2>
          <p className="text-[#8C8B8E] font-tech font-bold uppercase text-xs tracking-[0.4em]">Autonomous Reasoning vs Conventional Analytics.</p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-0 border border-black/5 bg-white shadow-2xl items-stretch">
          <ComparisonBox 
            type="market"
            title="Market AI Tools" 
            items={["General knowledge only", "Hallucination on math", "No multi-system context", "Brittle reasoning logic"]} 
          />
          <ComparisonBox 
            type="zenalyst"
            isMain 
            scaleFactor={scaleFactor}
            title="Zenalyst.ai" 
            items={["No ETL BI Architecture", "Deterministic Decisions", "100% Math Accuracy", "Unified Multi-System truth"]} 
          />
          <ComparisonBox 
            type="legacy"
            title="Legacy Systems" 
            items={["Fragile ETL pipelines", "Static, reactive reporting", "High maintenance cost", "Manual data engineering"]} 
          />
        </div>
      </div>
    </section>
  );
};

export default Comparison;
