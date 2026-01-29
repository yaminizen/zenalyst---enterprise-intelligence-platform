
import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Network, ShieldCheck, ChevronRight } from 'lucide-react';
import Typewriter from './Typewriter';

const NeuralNetworkBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let particles: {x: number, y: number, vx: number, vy: number}[] = [];
    
    // Config
    const particleCount = 60; // Increased density for mesh effect
    const connectionDistance = 200;
    const flowSpeed = 0.5;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.scale(dpr, dpr);
      
      // Re-init particles on resize
      particles = Array.from({length: particleCount}, () => ({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      
      const time = Date.now() * 0.001;

      // Update positions
      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;

        // Bounce off walls
        if (p.x < 0 || p.x > window.innerWidth) p.vx *= -1;
        if (p.y < 0 || p.y > window.innerHeight) p.vy *= -1;
      });

      // Draw mesh and flow
      particles.forEach((p, i) => {
        // Draw Node
        ctx.beginPath();
        ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(32, 29, 30, 0.2)'; // Subtle node
        ctx.fill();

        // Connect
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const dist = Math.hypot(dx, dy);

          if (dist < connectionDistance) {
            const opacity = 1 - (dist / connectionDistance);
            
            // Draw Line
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(56, 102, 65, ${opacity * 0.15})`; // Mesh line color
            ctx.lineWidth = 1;
            ctx.stroke();

            // Draw Flowing Data Packet
            // We animate a point along the line based on time
            // Add randomness to direction/offset based on indices
            const uniqueOffset = (i * 13 + j * 7); 
            const progress = (time * flowSpeed + uniqueOffset * 0.1) % 1;
            
            // Calculate packet position
            // Make some flow p->p2 and others p2->p
            const flowDir = (uniqueOffset % 2 === 0) ? progress : (1 - progress);
            
            const px = p.x + (p2.x - p.x) * flowDir;
            const py = p.y + (p2.y - p.y) * flowDir;

            ctx.beginPath();
            ctx.arc(px, py, 1.5, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(56, 102, 65, ${opacity * 0.8})`; // Packet color (Zen Green)
            ctx.fill();
          }
        }
      });

      animationFrameId = requestAnimationFrame(draw);
    };

    window.addEventListener('resize', resize);
    resize(); 
    draw();
    
    return () => { 
      window.removeEventListener('resize', resize); 
      cancelAnimationFrame(animationFrameId); 
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none z-0" />;
};

const Hero: React.FC<{ onTryDemo: () => void; onViewArchitecture: () => void }> = ({ onTryDemo, onViewArchitecture }) => {
  const [textIndex, setTextIndex] = useState(0);
  
  // Defined text items with specific colors (Red, Green, Yellow sequence)
  // Yellow uses a darker shade (#D9A300) for readability on white background
  const textItems = [
    { text: "Operational Intelligence", color: "text-[#EC1F27]" },
    { text: "Generative BI", color: "text-[#386641]" },
    { text: "Autonomous Operations", color: "text-[#D9A300]" },
    { text: "Unified Intelligence", color: "text-[#EC1F27]" },
    { text: "Real-Time Control", color: "text-[#386641]" },
    { text: "Leaders", color: "text-[#D9A300]" },
    { text: "Finance", color: "text-[#EC1F27]" },
    { text: "Support", color: "text-[#386641]" },
    { text: "Fraud Detection", color: "text-[#D9A300]" },
    { text: "Reconciliation", color: "text-[#EC1F27]" },
    { text: "Manufacturing", color: "text-[#386641]" },
    { text: "Retail", color: "text-[#D9A300]" },
    { text: "Banking", color: "text-[#EC1F27]" },
    { text: "Real Estate", color: "text-[#386641]" },
    { text: "Insurance", color: "text-[#D9A300]" },
    { text: "Technology", color: "text-[#EC1F27]" }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setTextIndex((prev) => (prev + 1) % textItems.length);
    }, 2000); // 2 seconds per item for good reading pace
    return () => clearInterval(interval);
  }, [textItems.length]);

  return (
    <div className="relative pt-48 pb-32 md:pt-64 md:pb-48 overflow-hidden bg-[#F8F9FA]">
      <NeuralNetworkBackground />
      <div className="absolute inset-0 grid-pattern opacity-[0.03] pointer-events-none" />
      
      {/* Background gradients for depth */}
      <div className="absolute top-0 right-0 w-[60vw] h-[60vw] bg-[#386641]/5 rounded-full blur-[150px] pointer-events-none translate-x-1/2 -translate-y-1/2" />
      
      <div className="max-w-[90rem] mx-auto px-6 relative z-10">
        <div className="flex flex-col items-start max-w-6xl">
            
            {/* Top Meta Tag */}
            <div className="inline-flex items-center gap-3 px-4 py-2 bg-white border border-black/5 text-[#201D1E] text-[10px] font-tech font-bold uppercase tracking-[0.3em] mb-12 shadow-sm rounded-lg hover:border-[#386641]/30 transition-colors cursor-default">
              <div className="w-1.5 h-1.5 bg-[#386641] rounded-full animate-pulse" />
              <span>System Status: Online</span>
              <span className="text-black/20">|</span>
              <span className="text-[#8C8B8E]">v4.0.2 Stable</span>
            </div>
            
            {/* Main Headline - Animated Typewriter */}
            <h1 className="text-6xl md:text-[9rem] font-tech font-bold leading-[0.85] tracking-tighter uppercase mb-12 text-[#201D1E] min-h-[3em]">
              <Typewriter 
                as="span" 
                text="The Sovereign" 
                className="block text-[#B0B0B0] font-thin tracking-normal text-[0.3em] mb-2 pl-2" 
                delay={80}
                showCursor={false}
              />
              <Typewriter 
                as="span" 
                text="Neural Layer" 
                className="block text-[#201D1E]" 
                startDelay={1500} 
                delay={150}
                showCursor={true}
                hideCursorOnComplete={true}
              />
              <Typewriter 
                as="span" 
                text="AI Workforce" 
                className="block text-[#386641]" 
                startDelay={3500} 
                delay={150}
                showCursor={true}
                hideCursorOnComplete={false}
                cursorClassName="text-[#386641]"
              />
            </h1>

            {/* Sub-headline / Context */}
            <div className="border-l-4 border-[#386641] pl-8 mb-16 max-w-4xl w-full">
               <div className="text-2xl md:text-3xl text-[#201D1E] font-medium leading-tight mb-4 flex flex-wrap items-center gap-x-3 h-12">
                 <span className="shrink-0">For</span>
                 {/* Rolling Text Container - Strict height and line-height for single item visibility */}
                 <div className="h-[1.2em] overflow-hidden relative inline-block align-top min-w-[360px] md:min-w-[600px] leading-[1.2em]">
                    <div 
                        className="transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] absolute top-0 left-0 w-full"
                        style={{ transform: `translateY(-${textIndex * 1.2}em)` }} 
                    >
                        {textItems.map((item, i) => (
                            <div key={i} className={`h-[1.2em] flex items-center font-bold whitespace-nowrap ${item.color}`}>
                                {item.text}
                            </div>
                        ))}
                    </div>
                 </div>
               </div>
               <p className="text-[#8C8B8E] text-lg md:text-xl leading-relaxed italic">
                 Enterprise intelligence at machine scale. <br className="hidden md:block"/>
                 <span className="text-[#386641] font-bold not-italic">Deterministic. Trained for Mathematical Accuracy. Zero Hallucinations.</span>
               </p>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row items-center gap-8 w-full sm:w-auto">
              <button 
                onClick={onTryDemo} 
                className="w-full sm:w-auto px-12 py-6 bg-[#201D1E] text-white font-tech font-bold text-xs tracking-[0.3em] uppercase hover:bg-[#386641] transition-all flex items-center justify-center gap-4 shadow-[0_20px_40px_-10px_rgba(0,0,0,0.2)] rounded-2xl group"
              >
                Initialize Workforce <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
              
              <button 
                onClick={onViewArchitecture}
                className="flex items-center gap-3 text-[#201D1E] font-tech text-[10px] font-bold uppercase tracking-[0.2em] hover:text-[#386641] transition-colors group"
              >
                <div className="w-10 h-10 rounded-full bg-white border border-black/10 flex items-center justify-center group-hover:border-[#386641] transition-colors shadow-sm">
                   <ChevronRight size={14} />
                </div>
                View Architecture
              </button>
            </div>

            {/* Trust Badges - Bottom aligned */}
            <div className="mt-24 pt-10 border-t border-black/5 w-full flex flex-wrap gap-12 text-[#8C8B8E] opacity-60">
               <div className="flex items-center gap-3">
                  <ShieldCheck size={18} />
                  <span className="text-[10px] font-tech font-bold uppercase tracking-[0.2em]">SOC2 Type II</span>
               </div>
               <div className="flex items-center gap-3">
                  <Network size={18} />
                  <span className="text-[10px] font-tech font-bold uppercase tracking-[0.2em]">On-Premise Ready</span>
               </div>
               <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-[#386641] rounded-full" />
                  <span className="text-[10px] font-tech font-bold uppercase tracking-[0.2em]">Deterministic Logic</span>
               </div>
            </div>

        </div>
      </div>
    </div>
  );
};

export default Hero;
