
import React, { useRef, useState, useEffect } from 'react';
import { Zap } from 'lucide-react';

const CinematicFabric: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const totalScrollHeight = rect.height - viewportHeight;
      
      if (totalScrollHeight <= 0) {
          setProgress(0); 
          return;
      }
      
      // Calculate progress 0 to 1 based on container position
      const p = Math.max(0, Math.min(1, -rect.top / totalScrollHeight));
      setProgress(p);
    };
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);
    handleScroll(); // Initial check
    
    return () => {
        window.removeEventListener('scroll', handleScroll);
        window.removeEventListener('resize', handleScroll);
    };
  }, []);

  return (
    <section ref={containerRef} className="h-[400vh] bg-[#EBECEF] relative z-20 font-tech">
      <div className="sticky top-0 h-screen w-full flex flex-col justify-between overflow-hidden">
         
         {/* --- Top Metadata Bar --- */}
         <div className="w-full px-6 py-6 flex justify-between items-start text-[10px] font-bold tracking-[0.2em] text-[#201D1E]/40 z-50 uppercase">
            <div className="flex flex-col gap-2">
                <div className="flex items-center gap-3">
                    <div className="w-4 h-4 border border-[#201D1E]/20 rounded-full flex items-center justify-center">
                        <div className="w-1.5 h-1.5 bg-[#386641] rounded-full animate-pulse" />
                    </div>
                    <span>SCAN_MODE: DEEP_FABRIC</span>
                </div>
                <span className="pl-7 opacity-50">SYSTEMS_ALIGNED</span>
            </div>
            
            <div className="flex flex-col items-end gap-2">
                <span>SYNC_STATUS</span>
                <div className="flex items-center gap-2">
                    <div className="w-24 h-1 bg-[#201D1E]/10 rounded-full overflow-hidden">
                        <div className="h-full bg-[#386641] transition-all duration-100 ease-out" style={{ width: `${Math.min(100, (progress * 100) + 10)}%` }} />
                    </div>
                    <span className="text-[#386641]">{Math.floor(progress * 100)}%</span>
                </div>
            </div>
         </div>

         {/* --- Main Parallax Content --- */}
         <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            
            {/* Header Tag */}
            <div className="absolute top-[15vh] text-[10px] font-bold tracking-[0.8em] text-[#201D1E]/30 uppercase flex items-center gap-2 animate-in fade-in slide-in-from-top-4 duration-1000">
                <Zap size={12} className="text-[#386641]" fill="currentColor" /> The Unified Interface
            </div>

            {/* Layer 1: One Single Fabric (Starts visible, grows and fades out) */}
            <div 
                className="absolute text-center transition-transform duration-75 will-change-transform origin-center"
                style={{
                    transform: `scale(${1 + progress * 2.5}) translateY(${progress * -50}px)`,
                    opacity: Math.max(0, 1 - progress * 2), // Fades out by 50% scroll
                    filter: `blur(${Math.max(0, progress * 10)}px)`
                }}
            >
                <h1 className="text-[13vw] leading-[0.8] font-bold text-[#8C8B8E] tracking-tighter uppercase mix-blend-multiply">
                    One Single<br/>
                    <span className="text-[#386641] drop-shadow-sm">Fabric.</span>
                </h1>
            </div>

            {/* Layer 2: Infinite Truth (Starts invisible/small, grows into view) */}
            <div 
                className="absolute text-center transition-transform duration-75 will-change-transform origin-center"
                style={{
                    transform: `scale(${0.5 + progress * 2.5})`, // Starts smaller
                    opacity: Math.max(0, (progress - 0.2) * 2), // Fades in after 20% scroll
                    filter: `blur(${Math.max(0, 20 - (progress * 40))}px)` // Starts blurry, becomes sharp
                }}
            >
                <h1 className="text-[13vw] leading-[0.8] font-bold text-[#8C8B8E] tracking-tighter uppercase mix-blend-multiply">
                    Infinite<br/>
                    <span className="text-[#EC1F27] drop-shadow-sm">Truth.</span>
                </h1>
            </div>

         </div>

         {/* --- Bottom Metadata Bar --- */}
         <div className="w-full py-12 text-center z-50">
            <span className="inline-block px-6 py-2 bg-[#201D1E]/5 text-[#201D1E]/40 text-[10px] font-bold uppercase tracking-[0.5em] backdrop-blur-sm rounded-full">
                Autonomous Reasoning at Scale
            </span>
         </div>

      </div>
    </section>
  );
};

export default CinematicFabric;
