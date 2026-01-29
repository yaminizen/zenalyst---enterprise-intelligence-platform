
import React, { useState, useEffect } from 'react';
import { 
  Home, Factory, Truck, ShoppingBag, Zap as EnergyIcon,
  ArrowRight, Layers,
  Calculator, Cpu, ChevronRight, Activity, BarChart3, Target, Workflow, Database, ShieldCheck, Landmark, RefreshCw, Search
} from 'lucide-react';
import { AppState } from '../types';
import Typewriter from './Typewriter';

interface SolutionsProps {
  onNavigateToContact: () => void;
}

const SolutionSubNav: React.FC = () => {
  const [activeSection, setActiveSection] = useState('real-estate');

  const navItems = [
    { id: 'real-estate', label: 'Real Estate', icon: <Home size={14} /> },
    { id: 'finance', label: 'Finance Ops', icon: <Calculator size={14} /> },
    { id: 'manufacturing', label: 'Manufacturing', icon: <Factory size={14} /> },
    { id: 'logistics', label: 'Logistics', icon: <Truck size={14} /> },
    { id: 'retail', label: 'Retail', icon: <ShoppingBag size={14} /> },
    { id: 'energy', label: 'Energy', icon: <EnergyIcon size={14} /> }
  ];

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 140; 
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      setActiveSection(id);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const sections = navItems.map(item => document.getElementById(item.id));
      const scrollPosition = window.scrollY + 160;

      sections.forEach(section => {
        if (section) {
          const top = section.offsetTop;
          const height = section.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section.id);
          }
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="sticky top-[72px] md:top-[88px] z-50 bg-white/80 backdrop-blur-md border-b border-black/5">
      <div className="max-w-7xl mx-auto px-6 overflow-x-auto no-scrollbar">
        <div className="flex items-center gap-2 md:gap-8 py-4 min-w-max">
          <div className="flex items-center gap-2 px-3 py-1 bg-[#201D1E] text-[#FFDE16] rounded-md text-[10px] font-tech font-bold uppercase tracking-widest mr-4">
            GO/SOLUTIONS
          </div>
          {navItems.map(item => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-[10px] font-tech font-bold uppercase tracking-widest transition-all ${
                activeSection === item.id 
                ? 'bg-[#386641] text-white shadow-lg' 
                : 'text-[#8C8B8E] hover:text-[#201D1E] hover:bg-black/5'
              }`}
            >
              {item.icon}
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

const MetricBlock: React.FC<{ label: string; value: string; detail: string; accent: string }> = ({ label, value, detail, accent }) => (
  <div className="p-8 bg-white border border-black/5 rounded-[2.5rem] shadow-sm hover:shadow-xl hover:border-black/10 transition-all group">
    <div className="text-[10px] font-tech font-bold text-[#8C8B8E] uppercase tracking-[0.3em] mb-4">{label}</div>
    <div className={`text-4xl md:text-5xl font-tech font-bold ${accent} tracking-tighter mb-2 group-hover:scale-105 transition-transform origin-left`}>{value}</div>
    <div className="text-[9px] font-tech font-bold text-[#201D1E]/40 uppercase tracking-widest">{detail}</div>
  </div>
);

const VerticalSection: React.FC<{ 
  id: string; 
  title: string; 
  subtitle: string; 
  description: string;
  accent: string;
  metrics: Array<{ label: string; value: string; detail: string }>;
  features: Array<{ title: string; desc: string; icon: React.ReactNode }>;
  goLink: string;
  onNavigate: () => void;
}> = ({ id, title, subtitle, description, accent, metrics, features, goLink, onNavigate }) => (
  <section id={id} className="py-32 scroll-mt-24">
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
        <div className="lg:col-span-5 space-y-12">
          <div className="space-y-6">
            <div className="flex items-center gap-3">
               <div className="w-10 h-10 rounded-xl bg-black/5 flex items-center justify-center text-[#201D1E] border border-black/5">
                  <Layers size={18} />
               </div>
               <div className="text-[10px] font-tech font-bold text-[#8C8B8E] uppercase tracking-[0.5em]">{goLink}</div>
            </div>
            <h2 className="text-6xl md:text-8xl font-tech font-bold uppercase tracking-tighter leading-[0.85] text-[#201D1E]">
              {title} <br/> <span className={accent}>{subtitle}</span>
            </h2>
            <p className="text-xl text-[#8C8B8E] font-medium leading-relaxed max-w-xl italic">
              "{description}"
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {metrics.map((m, i) => <MetricBlock key={i} {...m} accent={accent} />)}
          </div>
        </div>

        <div className="lg:col-span-7 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {features.map((f, i) => (
              <div key={i} className="p-10 bg-white border border-black/5 rounded-[3rem] shadow-sm hover:shadow-2xl transition-all group overflow-hidden relative">
                <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:scale-110 transition-transform pointer-events-none">
                   {React.cloneElement(f.icon as React.ReactElement, { size: 120 })}
                </div>
                <div className="relative z-10">
                   <div className="w-12 h-12 rounded-2xl bg-black/5 flex items-center justify-center text-[#201D1E] mb-8 group-hover:bg-[#201D1E] group-hover:text-white transition-all">
                      {f.icon}
                   </div>
                   <h4 className="text-xl font-tech font-bold uppercase tracking-tight text-[#201D1E] mb-4">{f.title}</h4>
                   <p className="text-sm text-[#8C8B8E] leading-relaxed font-medium">{f.desc}</p>
                   <div className="mt-8 pt-8 border-t border-black/5 flex items-center justify-between text-[10px] font-tech font-bold uppercase tracking-widest text-black/20 group-hover:text-[#386641] transition-colors">
                      Protocol Active <ArrowRight size={14} />
                   </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="bg-[#201D1E] rounded-[3.5rem] p-12 text-white overflow-hidden relative group">
             <div className="absolute top-0 right-0 p-12 opacity-10 group-hover:rotate-12 transition-transform duration-1000">
                <Cpu size={240} />
             </div>
             <div className="relative z-10">
                <h3 className="text-4xl font-tech font-bold uppercase tracking-tighter mb-6">Deploy {title} Workforce</h3>
                <p className="text-white/60 text-lg mb-10 max-w-md">Instantiate the deterministic logic engine for {title.toLowerCase()} data reconciliation and decisioning.</p>
                <button onClick={onNavigate} className="px-10 py-5 bg-[#386641] text-white rounded-2xl font-tech font-bold uppercase text-[10px] tracking-[0.4em] flex items-center gap-4 hover:bg-[#FFDE16] hover:text-[#201D1E] transition-all shadow-xl group/btn">
                  BOOK A DEMO <ChevronRight size={18} className="group-hover/btn