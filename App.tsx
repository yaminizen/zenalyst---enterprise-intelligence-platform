
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
// import VideoExplainer from './components/VideoExplainer'; // Replaced by CinematicFabric
import CinematicFabric from './components/CinematicFabric';
import Features from './components/Features';
import ArchitectureDiagram from './components/ArchitectureDiagram';
import ConnectorsParallax from './components/ConnectorsParallax';
import ZenChat from './components/ZenChat';
import Footer from './components/Footer';
import Comparison from './components/Comparison';
import AccuracySection from './components/AccuracySection';
import TechnologySection from './components/TechnologySection';
import UseCaseShowcase from './components/UseCaseShowcase';
import IndustryShowcase from './components/IndustryShowcase';
import IndustryLandingRealEstate from './components/IndustryLandingRealEstate';
import IndustryLandingRetail from './components/IndustryLandingRetail';
import IndustryLandingManufacturing from './components/IndustryLandingManufacturing';
import IndustryLandingBanking from './components/IndustryLandingBanking';
import IndustryLandingInsurance from './components/IndustryLandingInsurance';
import IndustryLandingTech from './components/IndustryLandingTech';
import ContactPage from './components/ContactPage';
import PartnerPage from './components/PartnerPage';
import { AppState } from './types';
import { Fingerprint, LayoutGrid, Key, Tag } from 'lucide-react';

const GovernanceItem: React.FC<{ sec: any }> = ({ sec }) => (
  <div className="p-10 bg-white border border-black/5 hover:border-[#386641]/30 transition-all duration-200 group shadow-sm rounded-2xl">
    <div className={`${sec.color} mb-4`}>{React.cloneElement(sec.icon as React.ReactElement, { size: 28 })}</div>
    <h4 className="text-xl font-tech font-bold text-[#201D1E] uppercase tracking-tight">{sec.title}</h4>
    <p className="text-[#8C8B8E] text-sm font-medium leading-relaxed">{sec.desc}</p>
  </div>
);

const App: React.FC = () => {
  const [activeState, setActiveState] = useState<AppState>(AppState.LANDING);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => { if (entry.isIntersecting) entry.target.classList.add('revealed'); });
    }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });
    const observeElements = () => document.querySelectorAll('.reveal-on-scroll').forEach(el => observer.observe(el));
    observeElements();
    return () => { window.removeEventListener('scroll', handleScroll); observer.disconnect(); };
  }, [activeState]);

  const handleNavigate = (state: AppState) => {
    setActiveState(state);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleArchitectureClick = () => {
    setActiveState(AppState.TECHNOLOGY);
    setTimeout(() => {
      const section = document.getElementById('cognitive-architecture');
      if (section) {
        const offset = 100;
        const bodyRect = document.body.getBoundingClientRect().top;
        const elementRect = section.getBoundingClientRect().top;
        const elementPosition = elementRect - bodyRect;
        const offsetPosition = elementPosition - offset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }, 100);
  };

  const renderContent = () => {
    switch (activeState) {
      case AppState.DEMO: return <div className="pt-32 pb-20 px-4 max-w-7xl mx-auto"><ZenChat /></div>;
      case AppState.TECHNOLOGY: return <TechnologySection />;
      case AppState.CONTACT: return <ContactPage />;
      case AppState.PARTNERS: return <PartnerPage />;
      case AppState.REAL_ESTATE_INFRA: return <IndustryLandingRealEstate onTryDemo={() => handleNavigate(AppState.CONTACT)} />;
      case AppState.RETAIL: return <IndustryLandingRetail onTryDemo={() => handleNavigate(AppState.CONTACT)} />;
      case AppState.MANUFACTURING: return <IndustryLandingManufacturing onTryDemo={() => handleNavigate(AppState.CONTACT)} />;
      case AppState.BANKING: return <IndustryLandingBanking onTryDemo={() => handleNavigate(AppState.CONTACT)} />;
      case AppState.INSURANCE: return <IndustryLandingInsurance onTryDemo={() => handleNavigate(AppState.CONTACT)} />;
      case AppState.TECH_COMPANIES: return <IndustryLandingTech onTryDemo={() => handleNavigate(AppState.CONTACT)} />;
      default:
        return (
          <>
            <Hero onTryDemo={() => handleNavigate(AppState.CONTACT)} onViewArchitecture={handleArchitectureClick} />
            <CinematicFabric />
            <ArchitectureDiagram />
            <AccuracySection />
            <ConnectorsParallax />
            <Features onNavigateToContact={() => handleNavigate(AppState.CONTACT)} />
            <IndustryShowcase onNavigate={(st) => handleNavigate(st)} />
            <UseCaseShowcase />
            <Comparison />
            <div className="bg-[#F8F9FA] py-32 border-t border-black/5 reveal-on-scroll">
              <div className="max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                  <div className="max-w-md">
                    <h2 className="text-5xl md:text-7xl font-tech font-bold mb-8 uppercase leading-[0.9] tracking-tighter text-[#201D1E]">Secure <span className="text-[#386641]">Governance</span></h2>
                    <p className="text-[#8C8B8E] text-lg font-medium leading-relaxed italic">Built for institutional grade compliance and sovereign data control.</p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {[
                      { title: 'Identity Sync', desc: 'Enterprise-grade OIDC/SAML integration.', icon: <Fingerprint />, color: 'text-[#386641]' },
                      { title: 'SQL Guardrails', desc: 'Enforced row-level security.', icon: <LayoutGrid />, color: 'text-[#EC1F27]' },
                      { title: 'Persona RBAC', desc: 'Granular access control.', icon: <Key />, color: 'text-[#FFDE16]' },
                      { title: 'Zero Training', desc: 'Zero data usage for external models.', icon: <Tag />, color: 'text-[#386641]' }
                    ].map((sec, i) => <GovernanceItem key={i} sec={sec} />)}
                  </div>
                </div>
              </div>
            </div>
          </>
        );
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA]">
      <Navbar activeState={activeState} onNavigate={handleNavigate} isScrolled={scrolled} />
      <main>{renderContent()}</main>
      <Footer onNavigate={handleNavigate} />
    </div>
  );
};

export default App;
