
import React, { useState, useEffect, useCallback } from 'react';
import { 
  Zap, Handshake, Globe, ArrowRight, ShieldCheck, 
  Cpu, LayoutGrid, Network, Target, 
  CheckCircle2, Building2, User, Mail, MessageSquare,
  ChevronDown, Activity, Lock, Key, RefreshCcw, 
  Code2, Share2, Boxes, Rocket, Terminal, ExternalLink, LogIn
} from 'lucide-react';
import Typewriter from './Typewriter';

const PartnerPage: React.FC = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  // Captcha State
  const [captcha, setCaptcha] = useState({ q: '', a: 0 });
  const [userCaptcha, setUserCaptcha] = useState('');
  const [captchaError, setCaptchaError] = useState(false);

  const generateCaptcha = useCallback(() => {
    const num1 = Math.floor(Math.random() * 9) + 1;
    const num2 = Math.floor(Math.random() * 9) + 1;
    setCaptcha({ q: `${num1} + ${num2}`, a: num1 + num2 });
    setUserCaptcha('');
    setCaptchaError(false);
  }, []);

  useEffect(() => {
    generateCaptcha();
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [generateCaptcha]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (parseInt(userCaptcha) !== captcha.a) {
      setCaptchaError(true);
      return;
    }

    setIsSubmitting(true);
    const formData = new FormData(e.currentTarget);
    const payload = Object.fromEntries(formData.entries());
    console.log("SYSTEM: Transmitting encrypted partner logic to hello@zenalyst.ai", payload);

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 2000);
  };

  const inputClasses = "w-full bg-white border border-black/10 rounded-2xl px-5 py-4 text-sm focus:outline-none focus:border-[#386641] focus:ring-4 focus:ring-[#386641]/5 transition-all placeholder:text-[#8C8B8E]/40 text-[#201D1E] font-tech shadow-sm";
  const labelClasses = "block text-[10px] font-tech font-bold text-[#8C8B8E] mb-2 uppercase tracking-[0.2em]";

  const partnerTiers = [
    {
      id: "ISV",
      title: "Technology Alliances",
      tag: "ISV Nodes",
      desc: "Integrate ZenForce™ directly into your SaaS or Enterprise software stack. Provide your customers with zero-hallucination deterministic reasoning.",
      icon: <Cpu size={24} />,
      accent: "text-[#386641]",
      bg: "bg-[#386641]/5"
    },
    {
      id: "SI",
      title: "Strategic Integrators",
      tag: "Implementation Partners",
      desc: "Architect and deploy the Zenalyst Data Fabric for global enterprises. Transform fragmented silos into a single source of intelligence.",
      icon: <Network size={24} />,
      accent: "text-[#EC1F27]",
      bg: "bg-[#EC1F27]/5"
    },
    {
      id: "ADV",
      title: "Strategic Advisors",
      tag: "Domain Experts",
      desc: "Bring domain-specific financial logic (GAAP/IFRS) to the ZenForce core. Build industry-leading reasoning nodes together.",
      icon: <Target size={24} />,
      accent: "text-[#201D1E]",
      bg: "bg-black/5"
    }
  ];

  return (
    <div className="min-h-screen bg-[#F8F9FA] pt-32 pb-32 relative overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-[0.04] pointer-events-none z-0" style={{ transform: `translateY(${scrollY * 0.15}px)` }} />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Hero Section */}
        <div className="text-center mb-32 relative">
          <div className="inline-flex items-center gap-2 mb-10 px-6 py-2.5 bg-white rounded-full border border-black/5 shadow-sm">
            <Handshake size={18} className="text-[#386641]" />
            <span className="text-[10px] font-tech font-bold text-[#201D1E] uppercase tracking-[0.6em]">Partner Ecosystem v2.1</span>
          </div>
          <h1 className="text-6xl md:text-[8rem] font-tech font-bold uppercase tracking-tighter leading-[0.8] mb-12 text-[#201D1E] min-h-[2em]">
            <Typewriter text="Multiply " delay={40} showCursor={false} />
            <Typewriter text="Intelligence." className="text-[#386641]" startDelay={400} delay={40} showCursor={false} /><br/>
            <Typewriter text="Amplify " startDelay={1000} delay={40} showCursor={false} />
            <Typewriter text="Value." className="text-[#EC1F27]" startDelay={1400} delay={40} showCursor={true} cursorClassName="text-[#EC1F27]" />
          </h1>
          <p className="text-xl md:text-3xl text-[#8C8B8E] font-medium leading-relaxed max-w-4xl mx-auto italic mb-16 opacity-80">"Joining the Zenalyst ecosystem means moving from probabilistic 'wrappers' to deterministic enterprise architecture."</p>
          
          <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
             <a 
               href="https://zenalyst.ai/partner-portal/claim" 
               target="_blank" 
               rel="noopener noreferrer"
               className="w-full sm:w-auto px-10 py-5 bg-[#FFDE16] text-[#201D1E] rounded-2xl font-tech font-bold uppercase text-xs tracking-[0.3em] hover:bg-[#201D1E] hover:text-white transition-all shadow-[0_20px_50px_rgba(255,222,22,0.3)] hover:shadow-2xl flex items-center justify-center gap-4 group active:scale-95 border-2 border-[#FFDE16]"
             >
               Become a Partner <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
             </a>
             <a 
               href="https://zenalyst.ai/partner-portal/login" 
               target="_blank" 
               rel="noopener noreferrer"
               className="w-full sm:w-auto px-10 py-5 bg-white text-[#201D1E] rounded-2xl font-tech font-bold uppercase text-xs tracking-[0.3em] hover:bg-[#F8F9FA] transition-all shadow-sm hover:shadow-xl flex items-center justify-center gap-4 group active:scale-95 border border-black/10"
             >
               Partner Login <LogIn size={18} className="group-hover:translate-x-1 transition-transform" />
             </a>
          </div>
        </div>

        {/* Restored Partnership Tiers Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-40">
           {partnerTiers.map((tier) => (
             <div key={tier.id} className="group bg-white border border-black/5 rounded-[3rem] p-10 shadow-sm hover:shadow-2xl transition-all duration-700 hover:border-[#386641]/20 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-8 opacity-[0.02] group-hover:scale-110 transition-transform pointer-events-none">
                   {tier.icon}
                </div>
                <div className={`w-14 h-14 rounded-2xl ${tier.bg} flex items-center justify-center ${tier.accent} mb-8 transition-transform group-hover:scale-110`}>
                   {tier.icon}
                </div>
                <div className="text-[9px] font-tech font-bold text-[#8C8B8E] uppercase tracking-[0.4em] mb-4">{tier.tag}</div>
                <h3 className="text-2xl font-tech font-bold text-[#201D1E] uppercase tracking-tight mb-6">{tier.title}</h3>
                <p className="text-sm text-[#8C8B8E] leading-relaxed font-medium mb-10 italic">"{tier.desc}"</p>
                <div className="pt-8 border-t border-black/5 flex items-center justify-between">
                   <span className="text-[8px] font-tech font-bold text-black/20 uppercase tracking-widest">Protocol Node Enabled</span>
                   <CheckCircle2 size={16} className="text-[#386641]" />
                </div>
             </div>
           ))}
        </div>

        {/* Technology Multiplier Section */}
        <div className="bg-[#201D1E] rounded-[4rem] p-12 md:p-24 text-white mb-40 relative overflow-hidden group">
           <div className="absolute top-0 right-0 p-24 opacity-[0.05] pointer-events-none group-hover:rotate-12 transition-transform duration-[2000ms]">
              <Share2 size={500} />
           </div>
           <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center relative z-10">
              <div>
                 <div className="inline-flex items-center gap-3 mb-8 text-[#FFDE16]">
                    <Terminal size={20} />
                    <span className="text-[10px] font-tech font-bold uppercase tracking-[0.5em]">Sandbox Availability</span>
                 </div>
                 <h2 className="text-5xl md:text-7xl font-tech font-bold uppercase tracking-tighter leading-none mb-10">The Partner <br/><span className="text-[#FFDE16]">Multiplier</span>.</h2>
                 <p className="text-white/60 text-lg leading-relaxed mb-12 max-w-lg italic font-medium">
                    Partners get deep access to the Zenalyst Semantic Gateway. Build custom implementation logic on top of our 200+ connectors.
                 </p>
                 <div className="grid grid-cols-2 gap-8">
                    <div>
                       <div className="text-4xl font-bold text-[#386641] tracking-tighter">0%</div>
                       <div className="text-[8px] font-bold text-white/40 uppercase tracking-widest mt-2">Hallucination Delta</div>
                    </div>
                    <div>
                       <div className="text-4xl font-bold text-[#FFDE16] tracking-tighter">100%</div>
                       <div className="text-[8px] font-bold text-white/40 uppercase tracking-widest mt-2">Audit Traceability</div>
                    </div>
                 </div>
              </div>
              <div className="space-y-6">
                 {[
                   { title: "Co-Marketing Support", desc: "Access global marketing nodes and joint lead-gen campaigns." },
                   { title: "Technical Enablement", desc: "Direct training on the Zenalyst hybrid reasoning architecture." },
                   { title: "Strategic Pricing", desc: "Incentivized tiers for resellers and implementation partners." }
                 ].map((item, i) => (
                   <div key={i} className="p-8 bg-white/5 rounded-3xl border border-white/10 hover:bg-white/10 transition-all flex items-start gap-6">
                      <div className="w-10 h-10 rounded-xl bg-[#386641] flex items-center justify-center text-white shrink-0 shadow-lg">
                        <Rocket size={18} />
                      </div>
                      <div>
                        <h4 className="font-tech font-bold text-sm uppercase tracking-widest text-[#FFDE16] mb-1">{item.title}</h4>
                        <p className="text-xs text-white/40 leading-relaxed">{item.desc}</p>
                      </div>
                   </div>
                 ))}
              </div>
           </div>
        </div>

        {/* Initialization Protocol (The Form) */}
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
             <h2 className="text-4xl md:text-6xl font-tech font-bold text-[#201D1E] uppercase tracking-tighter">Initialization <span className="text-[#386641]">Protocol</span></h2>
             <p className="text-[#8C8B8E] text-[10px] font-tech font-bold uppercase tracking-[0.4em] mt-4">Secure Gateway for Partner Onboarding</p>
          </div>
          <div className="bg-white border border-black/[0.06] rounded-[4rem] shadow-2xl p-8 md:p-16 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-12 opacity-[0.02] pointer-events-none text-black"><Handshake size={350} /></div>
            
            {isSuccess ? (
              <div className="py-24 text-center animate-in fade-in zoom-in duration-700">
                <div className="w-24 h-24 bg-[#386641] rounded-[2rem] flex items-center justify-center text-white mx-auto mb-10 shadow-2xl rotate-12"><CheckCircle2 size={48} /></div>
                <h2 className="text-4xl font-tech font-bold uppercase tracking-tight text-[#201D1E] mb-6">Handshake Established</h2>
                <p className="text-[#8C8B8E] text-lg font-medium max-w-sm mx-auto leading-relaxed italic">"Your partnership parameters have been transmitted. Our ecosystem lead will initialize contact within 2 cycles."</p>
                <button onClick={() => { setIsSuccess(false); generateCaptcha(); }} className="mt-14 px-10 py-4 rounded-2xl bg-[#F8F9FA] text-[10px] font-tech font-bold uppercase tracking-[0.4em] text-[#386641] hover:bg-[#386641] hover:text-white transition-all shadow-sm">Return to Form</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <label className={labelClasses}>Full Name*</label>
                    <div className="relative">
                      <User className="absolute left-6 top-1/2 -translate-y-1/2 text-[#8C8B8E]" size={16} />
                      <input type="text" name="name" required placeholder="Partner Lead Name" className={`${inputClasses} pl-14`} />
                    </div>
                  </div>
                  <div>
                    <label className={labelClasses}>Corporate Entity*</label>
                    <div className="relative">
                      <Building2 className="absolute left-6 top-1/2 -translate-y-1/2 text-[#8C8B8E]" size={16} />
                      <input type="text" name="company" required placeholder="Company Name" className={`${inputClasses} pl-14`} />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <label className={labelClasses}>Work Email*</label>
                    <div className="relative">
                      <Mail className="absolute left-6 top-1/2 -translate-y-1/2 text-[#8C8B8E]" size={16} />
                      <input type="email" name="email" required placeholder="name@company.com" className={`${inputClasses} pl-14`} />
                    </div>
                  </div>
                  <div>
                    <label className={labelClasses}>Partner Category*</label>
                    <div className="relative">
                      <LayoutGrid className="absolute left-6 top-1/2 -translate-y-1/2 text-[#8C8B8E]" size={16} />
                      <select name="category" required className={`${inputClasses} pl-14 appearance-none cursor-pointer`}>
                        <option value="">Select Category</option>
                        <option>Technology Partner (ISV)</option>
                        <option>Channel Partner (Reseller)</option>
                        <option>Strategic Advisor / SI</option>
                      </select>
                      <ChevronDown className="absolute right-6 top-1/2 -translate-y-1/2 text-[#8C8B8E] pointer-events-none" size={16} />
                    </div>
                  </div>
                </div>

                <div>
                   <label className={labelClasses}>Verification Logic (Captcha)*</label>
                   <div className="flex gap-4">
                      <div className="bg-[#F8F9FA] border border-black/10 rounded-2xl px-8 flex items-center justify-center font-mono font-bold text-[#201D1E] shadow-inner select-none whitespace-nowrap min-w-[120px]">
                         {captcha.q}
                      </div>
                      <div className="relative flex-1">
                        <input type="number" value={userCaptcha} onChange={(e) => setUserCaptcha(e.target.value)} required placeholder="=" className={`${inputClasses} ${captchaError ? 'border-red-500 bg-red-50' : ''}`} />
                        <button type="button" onClick={generateCaptcha} className="absolute right-4 top-1/2 -translate-y-1/2 text-[#8C8B8E] hover:text-[#201D1E]"><RefreshCcw size={14} /></button>
                      </div>
                   </div>
                   {captchaError && <p className="text-[8px] font-bold text-red-500 uppercase tracking-widest mt-2 ml-1">Logic Mismatch: Try again.</p>}
                </div>

                <button type="submit" disabled={isSubmitting} className="w-full py-7 bg-[#201D1E] text-white rounded-[2rem] font-tech font-bold uppercase text-xs tracking-[0.6em] flex items-center justify-center gap-4 hover:bg-[#386641] transition-all shadow-xl active:scale-[0.98] disabled:opacity-50 group">
                  {isSubmitting ? <span className="animate-pulse">SYNCHRONIZING...</span> : <>INITIATE HANDSHAKE <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" /></>}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PartnerPage;
