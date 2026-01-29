
import React, { useState } from 'react';
import ReactPlayer from 'react-player';
import { Play, X, Cpu, Activity, Maximize2 } from 'lucide-react';

const VideoExplainer: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <section className="py-32 bg-white relative overflow-hidden border-b border-black/5">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 bg-[#FAF5E6] rounded-full border border-black/5 shadow-sm">
             <div className="w-2 h-2 rounded-full bg-[#EC1F27] animate-pulse" />
             <span className="text-[10px] font-tech font-bold text-[#201D1E] uppercase tracking-[0.4em]">System Demo</span>
          </div>
          <h2 className="text-5xl md:text-7xl font-tech font-bold text-[#201D1E] uppercase tracking-tighter mb-6">
            The <span className="text-[#386641]">Neural Layer</span> in Action.
          </h2>
          <p className="text-[#8C8B8E] text-lg md:text-xl font-medium max-w-2xl mx-auto leading-relaxed">
            See how Zenalyst connects to your ERP, ingests raw data, and generates deterministic financial intelligence in milliseconds.
          </p>
        </div>

        {/* Video Container */}
        <div className="relative max-w-5xl mx-auto group">
          {/* Decorative Backdrops */}
          <div className="absolute -inset-4 bg-gradient-to-r from-[#386641] via-[#FFDE16] to-[#EC1F27] rounded-[2.5rem] opacity-20 blur-2xl group-hover:opacity-30 transition-opacity duration-700" />
          
          <div className="relative rounded-[2rem] overflow-hidden bg-[#201D1E] shadow-2xl border border-black/10 aspect-video flex items-center justify-center">
            {!isPlaying ? (
              <div className="absolute inset-0 w-full h-full bg-[#111] flex flex-col items-center justify-center cursor-pointer overflow-hidden" onClick={() => setIsPlaying(true)}>
                
                {/* Abstract Data Flow Background (CSS Animation) */}
                <div className="absolute inset-0 opacity-30">
                   <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:40px_40px] [transform:perspective(500px)_rotateX(60deg)] origin-top" />
                </div>

                <div className="relative z-10 flex flex-col items-center gap-8 group/btn">
                   <div className="w-24 h-24 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 group-hover/btn:scale-110 transition-transform duration-500 shadow-[0_0_40px_rgba(255,222,22,0.3)]">
                      <Play size={40} className="text-[#FFDE16] ml-2 fill-current" />
                   </div>
                   <div className="text-center">
                      <div className="text-white text-sm font-tech font-bold uppercase tracking-[0.3em] mb-2">Initialize Product Tour</div>
                      <div className="text-white/40 text-[10px] font-tech font-bold uppercase tracking-widest">Duration: 01:42 • 1080p HQ</div>
                   </div>
                </div>

                {/* Dashboard UI Mockup overlay (subtle) */}
                <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#111] to-transparent pointer-events-none" />
                <div className="absolute bottom-8 left-8 flex gap-4 pointer-events-none opacity-60">
                   <div className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-[9px] text-white font-tech font-bold uppercase tracking-widest flex items-center gap-2">
                      <Cpu size={12} className="text-[#386641]" /> Live Reasoning
                   </div>
                   <div className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-[9px] text-white font-tech font-bold uppercase tracking-widest flex items-center gap-2">
                      <Activity size={12} className="text-[#EC1F27]" /> Real-time Recon
                   </div>
                </div>
              </div>
            ) : (
              <div className="w-full h-full bg-black relative">
                <ReactPlayer 
                  url="https://www.youtube.com/watch?v=LXb3EKWsInQ" 
                  width="100%" 
                  height="100%" 
                  playing={true} 
                  controls={true}
                  onEnded={() => setIsPlaying(false)}
                />
                <button 
                  onClick={() => setIsPlaying(false)} 
                  className="absolute top-4 right-4 w-10 h-10 bg-black/50 hover:bg-black/80 text-white rounded-full flex items-center justify-center transition-colors backdrop-blur-sm z-20"
                >
                  <X size={18} />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Video Footer Metadata */}
        <div className="max-w-5xl mx-auto mt-8 flex flex-wrap justify-between items-center gap-6 text-[10px] font-tech font-bold text-[#8C8B8E] uppercase tracking-widest px-4">
           <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-[#386641] rounded-full" />
              Agentic Workflow Demo
           </div>
           <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-[#EC1F27] rounded-full" />
              Cross-System Sync
           </div>
           <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-[#FFDE16] rounded-full" />
              Automated Remediation
           </div>
        </div>

      </div>
    </section>
  );
};

export default VideoExplainer;
