
import React from 'react';
import { AppState } from '../types';
import { 
  Cpu, Mail, Phone, MapPin, Youtube, Instagram, 
  Linkedin, Facebook, ArrowUpRight,
  Globe, ShieldCheck, Zap,
  ChevronRight
} from 'lucide-react';

interface FooterProps {
  onNavigate: (state: AppState) => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const socialLinks = [
    { 
      icon: <Youtube size={18} />, 
      url: 'https://www.youtube.com/@ZenalystAI', 
      label: 'Youtube' 
    },
    { 
      icon: <Instagram size={18} />, 
      url: 'https://www.instagram.com/zenalyst.ai/', 
      label: 'Instagram' 
    },
    { 
      icon: (
        <svg width="14" height="14" viewBox="0 0 1200 1227" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
          <path d="M714.163 519.284L1160.89 0H1055.03L667.137 450.887L357.328 0H0L468.492 681.821L0 1226.37H105.866L515.491 750.218L842.672 1226.37H1200L714.137 519.284H714.163ZM569.165 687.828L521.697 619.934L144.011 79.6944H306.615L611.412 515.685L658.88 583.579L1055.08 1150.3H892.476L569.165 687.854V687.828Z" />
        </svg>
      ), 
      url: 'https://x.com/zenalyst', 
      label: 'X' 
    },
    { 
      icon: <Linkedin size={18} />,
      url: 'https://www.linkedin.com/company/zenalyst--ai/posts/?feedView=all',
      label: 'LinkedIn'
    },
    {
      icon: <Facebook size={18} />,
      url: 'https://www.facebook.com/people/Zenalyst-AI/61583847891592/',
      label: 'Facebook'
    }
  ];

  const sitemap = {
    platform: [
      { label: 'Platform Core', state: AppState.LANDING },
      { label: 'Technology Stack', state: AppState.TECHNOLOGY },
      { label: 'Partners Portal', state: AppState.PARTNERS },
      { label: 'Accuracy Protocol', state: AppState.LANDING },
      { label: 'Security & Trust', state: AppState.LANDING },
    ],
    verticals: [
      { label: 'Real Estate & Infra', state: AppState.REAL_ESTATE_INFRA },
      { label: 'Retail & E-commerce', state: AppState.RETAIL },
      { label: 'Modern Manufacturing', state: AppState.MANUFACTURING },
      { label: 'Banking & Fintech', state: AppState.BANKING },
      { label: 'Insurance Intel', state: AppState.INSURANCE },
      { label: 'Technology Co.', state: AppState.TECH_COMPANIES },
    ],
    company: [
      { label: 'Leadership', state: AppState.LANDING },
      { label: 'Careers', state: AppState.LANDING },
      { label: 'Contact Node', state: AppState.CONTACT },
      { label: 'Book a Demo', state: AppState.CONTACT },
    ]
  };

  const offices = [
    {
      city: "Bangalore, India",
      role: "APAC HQ / Engineering",
      address: "4th Floor, 917, 5th Main Rd, 7th Sector, HSR Layout, Bengaluru, Karnataka 560102",
      id: "NODE_IN_080",
      accent: "text-[#FFDE16]"
    },
    {
      city: "Delaware, USA",
      role: "Global Headquarters",
      address: "8 The Green, Ste A, Dover City, Kent County, Delaware 19901, United States",
      id: "NODE_US_302",
      accent: "text-white"
    },
    {
      city: "Chicago, USA",
      role: "North America Node",
      address: "350 N Orleans St, Chicago, IL 60654, United States",
      id: "NODE_US_312",
      accent: "text-white/60"
    }
  ];

  return (
    <footer className="bg-[#386641] text-white pt-24 pb-12 overflow-hidden relative border-t-8 border-[#FFDE16]">
      <div className="absolute inset-0 grid-pattern-dark opacity-[0.1] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Main Sitemap Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-16 mb-24 pb-24 border-b border-white/10">
          
          {/* Brand Info Column */}
          <div className="lg:col-span-4 space-y-10">
            <div 
              className="flex items-center gap-3 cursor-pointer group w-fit"
              onClick={() => onNavigate(AppState.LANDING)}
            >
              <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-[#386641] shadow-lg group-hover:rotate-12 transition-transform">
                <Cpu size={20} strokeWidth={2.5} />
              </div>
              <span className="text-2xl font-tech font-bold tracking-tight text-white uppercase">Zenalyst<span className="opacity-40">.ai</span></span>
            </div>
            <p className="text-white/70 font-medium leading-relaxed text-sm max-w-xs italic">
              "Architecting deterministic logic for the world's most complex enterprise data silos."
            </p>
            
            <div className="space-y-4">
              <div className="flex items-center gap-4 text-white font-tech font-bold text-xs uppercase tracking-widest">
                 <Mail size={16} className="text-[#FFDE16]" />
                 <a href="mailto:hello@zenalyst.ai" className="hover:text-[#FFDE16] transition-colors">hello@zenalyst.ai</a>
              </div>
              <div className="flex items-center gap-4 text-white font-tech font-bold text-xs uppercase tracking-widest">
                 <Phone size={16} className="text-[#FFDE16]" />
                 <span>+91 7877070519</span>
              </div>
            </div>

            <div className="flex gap-3">
              {socialLinks.map((social, idx) => (
                <a 
                  key={idx} 
                  href={social.url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white/60 hover:text-[#FFDE16] hover:border-[#FFDE16]/50 transition-all shadow-sm"
                  aria-label={social.label}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Core Sitemap Columns */}
          <div className="lg:col-span-2">
            <h4 className="text-[10px] font-tech font-bold text-[#FFDE16] uppercase tracking-[0.4em] mb-10">Intelligence</h4>
            <ul className="space-y-4">
              {sitemap.platform.map((link, i) => (
                <li key={i}>
                  <button 
                    onClick={() => onNavigate(link.state)}
                    className="text-white/60 hover:text-white transition-colors text-xs font-tech font-bold uppercase tracking-widest flex items-center gap-2 group"
                  >
                    <ChevronRight size={10} className="opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all text-[#FFDE16]" />
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="text-[10px] font-tech font-bold text-[#FFDE16] uppercase tracking-[0.4em] mb-10">Market Verticals</h4>
            <div className="grid grid-cols-1 gap-4">
              {sitemap.verticals.map((link, i) => (
                <button 
                  key={i}
                  onClick={() => onNavigate(link.state)}
                  className="text-white/60 hover:text-white transition-colors text-xs font-tech font-bold uppercase tracking-widest text-left flex items-center gap-2 group"
                >
                  <ArrowUpRight size={12} className="opacity-40 group-hover:opacity-100 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all text-[#FFDE16]" />
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-3">
            <h4 className="text-[10px] font-tech font-bold text-[#FFDE16] uppercase tracking-[0.4em] mb-10">Organization</h4>
            <ul className="space-y-4 mb-12">
              {sitemap.company.map((link, i) => (
                <li key={i}>
                  <button 
                    onClick={() => onNavigate(link.state)}
                    className="text-white/60 hover:text-white transition-colors text-xs font-tech font-bold uppercase tracking-widest flex items-center gap-2"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
            <button 
              onClick={() => onNavigate(AppState.CONTACT)}
              className="w-full py-5 bg-white text-[#386641] rounded-2xl font-tech font-bold uppercase text-[10px] tracking-[0.4em] hover:bg-[#FFDE16] transition-all flex items-center justify-center gap-3 shadow-lg"
            >
              START DEPLOYMENT <Zap size={14} className="text-[#386641] fill-current" />
            </button>
          </div>
        </div>

        {/* Global Node Detailed Addresses */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-24">
           {offices.map((office, idx) => (
             <div key={idx} className="group relative">
                <div className="flex items-start gap-5">
                   <div className={`mt-1 w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0 ${office.accent} group-hover:bg-white/10 group-hover:border-[#FFDE16]/40 transition-all shadow-sm`}>
                      <MapPin size={20} />
                   </div>
                   <div className="space-y-2">
                      <div className="flex items-center gap-3">
                         <h5 className="text-lg font-tech font-bold uppercase tracking-tight text-white">{office.city}</h5>
                         <span className="text-[8px] font-tech font-bold text-white/20 uppercase tracking-widest">{office.id}</span>
                      </div>
                      <div className="text-[9px] font-tech font-bold text-[#FFDE16] uppercase tracking-[0.2em]">{office.role}</div>
                      <p className="text-xs text-white/50 leading-relaxed font-medium italic pr-8">
                         {office.address}
                      </p>
                   </div>
                </div>
             </div>
           ))}
        </div>

        {/* Bottom Utility Bar */}
        <div className="pt-12 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-10">
           <div className="flex items-center gap-8">
              <div className="flex items-center gap-3 text-[9px] font-tech font-bold text-white uppercase tracking-[0.2em]">
                 <ShieldCheck size={16} className="text-[#FFDE16]" />
                 <span className="px-2 py-1 bg-white/10 border border-white/10 rounded shadow-sm font-black">ISO 27001:2022 CERTIFIED</span>
              </div>
              <div className="h-4 w-px bg-white/10 hidden md:block" />
              <div className="flex items-center gap-3 text-[9px] font-tech font-bold text-white/40 uppercase tracking-[0.2em]">
                 <Globe size={16} className="text-white/40" />
                 <span>GLOBAL SOVEREIGN FABRIC v8.4.1</span>
              </div>
           </div>

           <div className="flex flex-wrap justify-center gap-8 text-[9px] font-tech font-bold uppercase tracking-[0.3em]">
              <a href="https://zenalyst.ai/privacy-policy" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-[#FFDE16] transition-colors">Privacy Protocol</a>
              <a href="https://zenalyst.ai/terms-of-service" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-[#FFDE16] transition-colors">Terms of Service</a>
              <a href="https://zenalyst.ai/cookie-settings" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-[#FFDE16] transition-colors">Cookie Ledger</a>
              <span className="text-white/20 select-none ml-4">© 2026 ZENALYST INNOVATION INC.</span>
           </div>
        </div>
      </div>
      
      {/* Visual Metadata Decoration */}
      <div className="absolute -bottom-24 left-1/2 -translate-x-1/2 text-[16rem] font-tech font-bold text-white/[0.03] uppercase tracking-tighter pointer-events-none whitespace-nowrap select-none leading-none">
        ZENFORCE REASONING CORE
      </div>
    </footer>
  );
};

export default Footer;
