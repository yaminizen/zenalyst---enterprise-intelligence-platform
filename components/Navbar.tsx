
import React, { useState } from 'react';
import { AppState } from '../types';
import { Cpu, Zap, Menu, X, ChevronDown, Home, ShoppingBag, Factory, Landmark, ShieldCheck, Monitor, Calendar } from 'lucide-react';

interface NavbarProps {
  activeState: AppState;
  onNavigate: (state: AppState) => void;
  isScrolled: boolean;
}

const Navbar: React.FC<NavbarProps> = ({ activeState, onNavigate, isScrolled }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSolutionsOpen, setIsSolutionsOpen] = useState(false);

  const handleMobileNav = (state: AppState) => {
    onNavigate(state);
    setIsMobileMenuOpen(false);
    setIsSolutionsOpen(false);
  };

  const industryNavItems = [
    { state: AppState.TECH_COMPANIES, label: 'Technology', desc: 'Delivery, Support & Engineering', icon: <Monitor size={20} />, accent: 'text-[#EC1F27]', bg: 'bg-[#EC1F27]/5' },
    { state: AppState.BANKING, label: 'Banking & Finance', desc: 'Risk, Liquidity & Compliance', icon: <Landmark size={20} />, accent: 'text-[#201D1E]', bg: 'bg-[#201D1E]/5' },
    { state: AppState.INSURANCE, label: 'Insurance', desc: 'Claims, Premium & Actuarial', icon: <ShieldCheck size={20} />, accent: 'text-[#386641]', bg: 'bg-[#386641]/5' },
    { state: AppState.REAL_ESTATE_INFRA, label: 'Real Estate', desc: 'Capital Stack & Cost Control', icon: <Home size={20} />, accent: 'text-[#386641]', bg: 'bg-[#FAF5E6]' },
    { state: AppState.RETAIL, label: 'Retail & E-comm', desc: 'Margin & Profitability Control', icon: <ShoppingBag size={20} />, accent: 'text-[#EC1F27]', bg: 'bg-[#EC1F27]/5' },
    { state: AppState.MANUFACTURING, label: 'Manufacturing', desc: 'Industrial Finance & MES Sync', icon: <Factory size={20} />, accent: 'text-[#386641]', bg: 'bg-[#386641]/5' },
  ];

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-[1000] transition-all duration-300 ${
        isScrolled ? 'bg-white/95 backdrop-blur-xl border-b border-black/5 py-2' : 'bg-transparent py-4 md:py-6'
      }`}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <div 
            className="flex items-center gap-2 md:gap-3 cursor-pointer group z-[1001]"
            onClick={() => handleMobileNav(AppState.LANDING)}
          >
            <div className="w-8 h-8 md:w-10 md:h-10 rounded-lg md:rounded-xl bg-[#201D1E] flex items-center justify-center text-[#FFDE16] shadow-lg group-hover:scale-110 transition-transform duration-500">
              <Cpu size={18} strokeWidth={2.5} />
            </div>
            <span className="text-base md:text-xl font-tech font-bold tracking-tighter text-[#201D1E] uppercase">
              Zenalyst<span className="opacity-40">.ai</span>
            </span>
          </div>

          <div className="hidden lg:flex items-center gap-10">
            <button onClick={() => onNavigate(AppState.LANDING)} className={`text-[10px] font-tech font-bold uppercase tracking-[0.3em] transition-all duration-300 py-2 border-b-2 ${activeState === AppState.LANDING ? 'text-[#386641] border-[#386641]' : 'text-[#8C8B8E] border-transparent hover:text-[#201D1E]'}`}>Platform</button>
            <button onClick={() => onNavigate(AppState.TECHNOLOGY)} className={`text-[10px] font-tech font-bold uppercase tracking-[0.3em] transition-all duration-300 py-2 border-b-2 ${activeState === AppState.TECHNOLOGY ? 'text-[#386641] border-[#386641]' : 'text-[#8C8B8E] border-transparent hover:text-[#201D1E]'}`}>Technology</button>
            <div className="relative group h-full flex items-center" onMouseEnter={() => setIsSolutionsOpen(true)} onMouseLeave={() => setIsSolutionsOpen(false)}>
               <button className={`text-[10px] font-tech font-bold uppercase tracking-[0.3em] transition-all duration-300 py-2 border-b-2 flex items-center gap-1 ${[AppState.REAL_ESTATE_INFRA, AppState.RETAIL, AppState.MANUFACTURING, AppState.BANKING, AppState.INSURANCE, AppState.TECH_COMPANIES].includes(activeState) ? 'text-[#386641] border-[#386641]' : 'text-[#8C8B8E] border-transparent hover:text-[#201D1E]'}`}>Industry Solutions <ChevronDown size={12} className={`transition-transform duration-300 ${isSolutionsOpen ? 'rotate-180' : ''}`} /></button>
                <div className={`absolute top-full left-0 w-[32rem] pt-4 transition-all duration-300 origin-top-left ${isSolutionsOpen ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 -translate-y-2 scale-95 pointer-events-none'}`}>
                   <div className="bg-white border border-black/5 rounded-[2.5rem] shadow-[0_30px_100px_rgba(0,0,0,0.15)] overflow-hidden">
                      <div className="p-4">
                        <div className="grid grid-cols-2 gap-2 mt-2">
                           {industryNavItems.map((item) => (
                             <button key={item.state} onClick={() => handleMobileNav(item.state)} className="flex items-center gap-4 p-4 rounded-2xl hover:bg-black/5 transition-all group/item text-left border border-transparent hover:border-black/5">
                                <div className={`w-10 h-10 rounded-xl ${item.bg} flex items-center justify-center ${item.accent} group-hover/item:scale-110 transition-all shadow-sm`}>{item.icon}</div>
                                <div className="flex-1 overflow-hidden">
                                   <div className="text-[10px] font-tech font-bold uppercase text-[#201D1E] truncate">{item.label}</div>
                                   <div className="text-[7px] font-tech text-[#8C8B8E] uppercase tracking-widest leading-tight line-clamp-1">{item.desc}</div>
                                </div>
                             </button>
                           ))}
                        </div>
                      </div>
                   </div>
                </div>
            </div>
            <button onClick={() => onNavigate(AppState.PARTNERS)} className={`text-[10px] font-tech font-bold uppercase tracking-[0.3em] transition-all duration-300 py-2 border-b-2 ${activeState === AppState.PARTNERS ? 'text-[#386641] border-[#386641]' : 'text-[#8C8B8E] border-transparent hover:text-[#201D1E]'}`}>Partners</button>
            <button onClick={() => onNavigate(AppState.CONTACT)} className={`text-[10px] font-tech font-bold uppercase tracking-[0.3em] transition-all duration-300 py-2 border-b-2 ${activeState === AppState.CONTACT ? 'text-[#386641] border-[#386641]' : 'text-[#8C8B8E] border-transparent hover:text-[#201D1E]'}`}>Contact</button>
          </div>

          <div className="flex items-center gap-3">
            <button 
              onClick={() => onNavigate(AppState.CONTACT)}
              className="px-6 py-2.5 rounded-lg bg-[#FFDE16] text-[#201D1E] text-[10px] font-tech font-bold uppercase tracking-widest hover:bg-white hover:shadow-xl transition-all items-center gap-2 border border-[#FFDE16]/50 shadow-md active:scale-95"
            >
              <Calendar size={14} /> Book a Demo
            </button>
            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="lg:hidden p-2 rounded-lg bg-black/5 text-[#201D1E]">{isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}</button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <div className={`lg:hidden fixed inset-0 bg-white z-[999] transition-all duration-500 ease-in-out ${isMobileMenuOpen ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'}`}>
        <div className="pt-32 pb-12 px-6 h-full flex flex-col">
          <div className="flex-1 overflow-y-auto no-scrollbar space-y-4">
            <button onClick={() => handleMobileNav(AppState.LANDING)} className="w-full text-left p-6 rounded-2xl bg-[#F8F9FA] border border-black/5 font-tech font-bold text-[11px] tracking-widest text-[#201D1E] uppercase">Platform</button>
            <button onClick={() => handleMobileNav(AppState.TECHNOLOGY)} className="w-full text-left p-6 rounded-2xl bg-[#F8F9FA] border border-black/5 font-tech font-bold text-[11px] tracking-widest text-[#201D1E] uppercase">Technology</button>
            <button onClick={() => handleMobileNav(AppState.CONTACT)} className="w-full text-left p-6 rounded-2xl bg-[#FFDE16] border border-black/5 font-tech font-bold text-[11px] tracking-widest text-[#201D1E] uppercase flex items-center justify-between">Book a Demo <Calendar size={18} /></button>
            <div className="pt-4 px-2">
               <div className="text-[8px] font-tech font-bold text-[#8C8B8E] uppercase tracking-[0.4em] mb-4">Core Verticals</div>
               <div className="grid grid-cols-1 gap-3">
                  {industryNavItems.map(item => (
                    <button key={item.state} onClick={() => handleMobileNav(item.state)} className="w-full flex items-center gap-4 p-4 rounded-xl bg-white text-left border border-black/5">
                      <div className={item.accent}>{item.icon}</div>
                      <span className="font-tech font-bold text-[10px] uppercase text-[#201D1E]">{item.label}</span>
                    </button>
                  ))}
               </div>
            </div>
            <button onClick={() => handleMobileNav(AppState.PARTNERS)} className="w-full text-left p-6 rounded-2xl bg-[#F8F9FA] border border-black/5 font-tech font-bold text-[11px] tracking-widest text-[#201D1E] uppercase">Partners</button>
            <button onClick={() => handleMobileNav(AppState.CONTACT)} className="w-full text-left p-6 rounded-2xl bg-[#F8F9FA] border border-black/5 font-tech font-bold text-[11px] tracking-widest text-[#201D1E] uppercase">Contact</button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
