
import React, { useEffect, useState, useRef } from 'react';
import { 
  Database, Share2, Server, Cloud, MessageSquare, Workflow, Terminal, 
  Layers, Box, Zap, Mail, HardDrive, Network, Activity
} from 'lucide-react';

const row1 = [
  { name: 'SAP S/4HANA', cat: 'ERP', icon: <Database size={18} />, color: 'text-[#386641]' },
  { name: 'Salesforce', cat: 'CRM', icon: <Share2 size={18} />, color: 'text-[#EC1F27]' },
  { name: 'AWS S3', cat: 'STORAGE', icon: <HardDrive size={18} />, color: 'text-[#201D1E]' },
  { name: 'PostgreSQL', cat: 'DATABASE', icon: <Database size={18} />, color: 'text-[#386641]' },
  { name: 'Snowflake', cat: 'WAREHOUSE', icon: <Server size={18} />, color: 'text-[#386641]' },
  { name: 'Oracle Cloud', cat: 'ERP', icon: <Database size={18} />, color: 'text-[#EC1F27]' },
];

const row2 = [
  { name: 'Zoho CRM', cat: 'CRM', icon: <Share2 size={18} />, color: 'text-[#FFDE16]' },
  { name: 'HubSpot', cat: 'MARKETING', icon: <Activity size={18} />, color: 'text-[#EC1F27]' },
  { name: 'MS Teams', cat: 'COLLAB', icon: <MessageSquare size={18} />, color: 'text-[#201D1E]' },
  { name: 'Jira Software', cat: 'AGILE', icon: <Workflow size={18} />, color: 'text-[#386641]' },
  { name: 'NetSuite', cat: 'ERP', icon: <Layers size={18} />, color: 'text-[#386641]' },
  { name: 'Slack', cat: 'SYNC', icon: <Zap size={18} />, color: 'text-[#FFDE16]' },
];

const row3 = [
  { name: 'BigQuery', cat: 'ANALYTICS', icon: <Terminal size={18} />, color: 'text-[#201D1E]' },
  { name: 'Outlook 365', cat: 'EMAIL', icon: <Mail size={18} />, color: 'text-[#386641]' },
  { name: 'MongoDB', cat: 'NOSQL', icon: <Database size={18} />, color: 'text-[#386641]' },
  { name: 'GCS', cat: 'CLOUD', icon: <Cloud size={18} />, color: 'text-[#EC1F27]' },
  { name: 'Zoho Books', cat: 'FINANCE', icon: <HardDrive size={18} />, color: 'text-[#FFDE16]' },
  { name: 'Workday', cat: 'HRIS', icon: <Box size={18} />, color: 'text-[#386641]' },
];

const ConnectorNode: React.FC<{ item: any }> = ({ item }) => (
  <div className="flex-shrink-0 w-64 p-6 bg-white border border-black/5 rounded-[2rem] flex items-center gap-4 group hover:border-[#386641]/30 transition-all shadow-sm">
    <div className={`w-12 h-12 rounded-2xl bg-black/5 flex items-center justify-center transition-transform group-hover:scale-110 ${item.color}`}>{item.icon}</div>
    <div>
      <div className="text-[8px] font-tech font-bold text-[#8C8B8E] uppercase tracking-[0.3em] mb-1">{item.cat}</div>
      <div className="text-sm font-tech font-bold text-[#201D1E] uppercase tracking-tighter whitespace-nowrap">{item.name}</div>
    </div>
  </div>
);

const ConnectorsParallax: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        const viewportHeight = window.innerHeight;
        if (rect.top < viewportHeight && rect.bottom > 0) {
          setScrollY(window.scrollY);
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const getScale = (offset: number) => {
    if (!containerRef.current) return 1;
    const rect = containerRef.current.getBoundingClientRect();
    const progress = Math.abs(rect.top) / 1000;
    return 1 + Math.sin(progress + offset) * 0.05;
  };

  return (
    <section ref={containerRef} className="py-44 bg-[#E9ECEF] border-y border-black/5 relative overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-[0.06] pointer-events-none" />
      <div className="max-w-7xl mx-auto px-6 mb-24 relative z-20 text-center">
        <div className="inline-flex items-center gap-3 px-4 py-1.5 bg-white border border-black/5 rounded-full text-[#386641] text-[10px] font-tech font-bold uppercase tracking-[0.5em] mb-10 shadow-sm"><Network size={14} className="animate-pulse" /><span>Universal Semantic Gateway</span></div>
        <h2 className="text-5xl md:text-8xl font-tech font-bold text-[#201D1E] uppercase tracking-tighter leading-none mb-6">200+ <span className="text-[#386641]">Logic</span> Connectors.</h2>
      </div>

      <div className="flex flex-col gap-8 relative z-10 py-10">
        <div className="flex gap-8 transition-all duration-300 ease-out will-change-transform" style={{ transform: `translateX(calc(-20% + ${scrollY * 0.05}px)) scale(${getScale(0)})` }}>
          {[...row1, ...row1].map((item, i) => <ConnectorNode key={i} item={item} />)}
        </div>
        <div className="flex gap-8 transition-all duration-300 ease-out will-change-transform" style={{ transform: `translateX(calc(-40% - ${scrollY * 0.12}px)) scale(${getScale(1)})` }}>
          {[...row2, ...row2].map((item, i) => <ConnectorNode key={i} item={item} />)}
        </div>
        <div className="flex gap-8 transition-all duration-300 ease-out will-change-transform" style={{ transform: `translateX(calc(-30% + ${scrollY * 0.08}px)) scale(${getScale(2)})` }}>
          {[...row3, ...row3].map((item, i) => <ConnectorNode key={i} item={item} />)}
        </div>
      </div>
    </section>
  );
};

export default ConnectorsParallax;
