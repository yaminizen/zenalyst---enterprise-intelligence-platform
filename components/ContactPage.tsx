
import React, { useState, useEffect, useCallback } from 'react';
import { 
  Mail, Zap, CheckCircle2, Building2, User, 
  MessageSquare, Globe, ArrowRight, ShieldCheck, 
  Target, ChevronDown, Network, Activity, Compass, Fingerprint,
  Phone, MapPin, ExternalLink, RefreshCcw
} from 'lucide-react';
import Typewriter from './Typewriter';

const ContactPage: React.FC = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  
  // Captcha State
  const [captcha, setCaptcha] = useState({ q: '', a: 0 });
  const [userCaptcha, setUserCaptcha] = useState('');
  const [captchaError, setCaptchaError] = useState(false);

  const generateCaptcha = useCallback(() => {
    const num1 = Math.floor(Math.random() * 10) + 1;
    const num2 = Math.floor(Math.random() * 10) + 1;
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
    
    console.log("SYSTEM: Transmitting encrypted payload to hello@zenalyst.ai", payload);

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1800);
  };

  const inputClasses = "w-full bg-white border border-black/10 rounded-2xl px-5 py-4 text-sm focus:outline-none focus:border-[#386641] focus:ring-4 focus:ring-[#386641]/5 transition-all placeholder:text-[#8C8B8E]/40 text-[#201D1E] font-tech shadow-sm hover:border-black/20";
  const labelClasses = "block text-[10px] font-tech font-bold text-[#8C8B8E] mb-2 uppercase tracking-[0.2em]";

  return (
    <div className="min-h-screen bg-[#F8F9FA] pt-32 pb-32 relative overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-[0.04] pointer-events-none z-0" style={{ transform: `translateY(${scrollY * 0.1}px)` }} />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start mb-32">
          <div className="lg:col-span-5 space-y-12">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-white rounded-full border border-black/5 shadow-sm">
                <div className="w-1.5 h-1.5 rounded-full bg-[#386641] animate-pulse" />
                <span className="text-[10px] font-tech font-bold text-[#201D1E] uppercase tracking-[0.4em]">Establish Handshake</span>
              </div>
              <h1 className="text-6xl md:text-[7rem] font-tech font-bold uppercase tracking-tighter leading-[0.8] text-[#201D1E] min-h-[3em]">
                <Typewriter text="Connect" className="block" delay={40} showCursor={false} />
                <span className="block">
                  <Typewriter text="with " startDelay={400} delay={40} showCursor={false} />
                  <Typewriter text="ZenForce" startDelay={600} delay={50} className="text-[#386641]" showCursor={true} cursorClassName="text-[#386641]" />
                </span>
              </h1>
              <p className="text-lg text-[#8C8B8E] font-medium leading-relaxed max-w-md italic">"Our workforce is ready to ingest your enterprise parameters. Initialize a direct line to our technical leadership nodes."</p>
              <div className="flex flex-col gap-6 pt-10 border-t border-black/5">
                 <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-white border border-black/5 flex items-center justify-center text-[#EC1F27] shadow-sm"><Mail size={24} /></div>
                    <div>
                        <div className="text-[9px] font-tech font-bold text-[#8C8B8E] uppercase tracking-widest">Global Intelligence Hub</div>
                        <a href="mailto:hello@zenalyst.ai" className="text-2xl font-tech font-bold text-[#201D1E] hover:text-[#386641] transition-colors tracking-tight">hello@zenalyst.ai</a>
                    </div>
                 </div>
                 <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-white border border-black/5 flex items-center justify-center text-[#386641] shadow-sm"><Phone size={24} /></div>
                    <div>
                        <div className="text-[9px] font-tech font-bold text-[#8C8B8E] uppercase tracking-widest">Direct Access Line</div>
                        <div className="text-2xl font-tech font-bold text-[#201D1E] tracking-tight">+91 7877070519</div>
                    </div>
                 </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="bg-white border border-black/[0.06] rounded-[4rem] shadow-[0_50px_100px_-30px_rgba(0,0,0,0.08)] p-8 md:p-14 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-12 opacity-[0.02] pointer-events-none text-black"><Network size={350} /></div>
              
              {isSuccess ? (
                <div className="py-24 text-center animate-in fade-in zoom-in duration-700">
                  <div className="w-24 h-24 bg-[#386641] rounded-[2rem] flex items-center justify-center text-white mx-auto mb-10 shadow-2xl rotate-12"><CheckCircle2 size={48} /></div>
                  <h2 className="text-4xl font-tech font-bold uppercase tracking-tight text-[#201D1E] mb-6">Fabric Connected</h2>
                  <p className="text-[#8C8B8E] text-lg font-medium max-w-sm mx-auto leading-relaxed italic">"Your parameters have been successfully transmitted. A technical workforce lead will initialize contact shortly."</p>
                  <button onClick={() => { setIsSuccess(false); generateCaptcha(); }} className="mt-14 px-10 py-4 rounded-2xl bg-[#F8F9FA] text-[10px] font-tech font-bold uppercase tracking-[0.4em] text-[#386641] hover:bg-[#386641] hover:text-white transition-all shadow-sm border border-black/5">Transmit Another Request</button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-8 relative z-10">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                      <label className={labelClasses}>Identity Protocol*</label>
                      <input type="text" name="firstName" required placeholder="First Name" className={inputClasses} />
                    </div>
                    <div className="md:pt-[22px]">
                      <input type="text" name="lastName" required placeholder="Last Name" className={inputClasses} />
                    </div>
                  </div>

                  <div>
                    <label className={labelClasses}>Corporate Node Name*</label>
                    <div className="relative">
                      <input type="text" name="company" required placeholder="Enter Entity Name" className={inputClasses} />
                      <Building2 className="absolute right-6 top-1/2 -translate-y-1/2 text-black/10" size={18} />
                    </div>
                  </div>

                  <div>
                    <label className={labelClasses}>Secure Gateway*</label>
                    <div className="relative">
                      <Mail className="absolute left-6 top-1/2 -translate-y-1/2 text-[#8C8B8E]" size={16} />
                      <input type="email" name="email" required placeholder="name@enterprise.ai" className={`${inputClasses} pl-14`} />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                      <label className={labelClasses}>Target Vertical*</label>
                      <div className="relative">
                        <Target className="absolute left-6 top-1/2 -translate-y-1/2 text-[#8C8B8E]" size={16} />
                        <select name="vertical" className={`${inputClasses} pl-14 appearance-none cursor-pointer`}>
                          <option>Select Industry</option>
                          <option>Real Estate & Infra</option>
                          <option>Manufacturing</option>
                          <option>Retail & E-comm</option>
                          <option>Banking & Finance</option>
                          <option>Insurance</option>
                          <option>Technology</option>
                        </select>
                        <ChevronDown className="absolute right-6 top-1/2 -translate-y-1/2 text-[#8C8B8E] pointer-events-none" size={16} />
                      </div>
                    </div>
                    <div>
                      <label className={labelClasses}>Verification Code (Captcha)*</label>
                      <div className="flex gap-4">
                        <div className="bg-[#F8F9FA] border border-black/10 rounded-2xl px-6 flex items-center justify-center font-mono font-bold text-[#201D1E] shadow-inner select-none whitespace-nowrap min-w-[100px]">
                           {captcha.q}
                        </div>
                        <div className="relative flex-1">
                          <input 
                            type="number" 
                            value={userCaptcha} 
                            onChange={(e) => setUserCaptcha(e.target.value)} 
                            required 
                            placeholder="=" 
                            className={`${inputClasses} ${captchaError ? 'border-red-500 bg-red-50' : ''}`} 
                          />
                          <button type="button" onClick={generateCaptcha} className="absolute right-4 top-1/2 -translate-y-1/2 text-[#8C8B8E] hover:text-[#201D1E] transition-colors"><RefreshCcw size={14} /></button>
                        </div>
                      </div>
                      {captchaError && <p className="text-[8px] font-bold text-red-500 uppercase tracking-widest mt-2 ml-1">Logic Mismatch: Try again.</p>}
                    </div>
                  </div>

                  <div>
                    <label className={labelClasses}>Message Context</label>
                    <div className="relative">
                      <MessageSquare className="absolute left-6 top-6 text-[#8C8B8E]" size={16} />
                      <textarea name="message" rows={4} placeholder="Detail your deterministic reasoning requirements..." className={`${inputClasses} pl-14 resize-none pt-5`} />
                    </div>
                  </div>

                  <button type="submit" disabled={isSubmitting} className="w-full py-7 bg-[#201D1E] text-white rounded-[2rem] font-tech font-bold uppercase text-xs tracking-[0.5em] flex items-center justify-center gap-4 hover:bg-[#386641] transition-all shadow-xl active:scale-[0.98] disabled:opacity-50 group">
                    {isSubmitting ? <span className="animate-pulse">SYNCHRONIZING...</span> : <>Initialize Connection <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" /></>}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
