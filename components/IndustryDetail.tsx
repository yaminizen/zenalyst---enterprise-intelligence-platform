
import React, { useState } from 'react';
import { 
  ArrowLeft, ShieldCheck, TrendingUp, Database, Zap, Activity, PieChart, Target, ArrowRight, ChevronRight, Layers, BarChart3, Cpu, Workflow, Landmark, Truck, Zap as EnergyIcon
} from 'lucide-react';
import { AppState } from '../types';

interface IndustryDetailProps {
  type: 'real-estate' | 'retail' | 'manufacturing' | 'banking' | 'logistics' | 'energy';
  onBack: () => void;
  onTryDemo: () => void;
}

const IndustryDetail: React.FC<IndustryDetailProps> = ({ type, onBack, onTryDemo }) => {
  const [activeUseCase, setActiveUseCase] = useState(0);

  const industryContent = {
    'real-estate': {
      title: "Real Estate Development",
      subtitle: "The AI Control Tower for Promoters",
      heroDesc: "Achieve CFO-level accuracy across fragmented systems. Unify capital decisions, cost control, and exit intelligence in real-time.",
      results: [
        { value: "300-600", unit: "BPS", label: "IRR Protection", color: "text-[#386641]" },
        { value: "3-7%", unit: "Reduction", label: "Cost Savings", color: "text-[#EC1F27]" },
        { value: "65%", unit: "Faster", label: "Financial Close", color: "text-[#386641]" }
      ],
      useCases: [
        { title: "Land Feasibility", desc: "AI-driven land feasibility analysis uncovers hidden risks in seconds.", details: ["Automated title risk", "Scenario planning"], metrics: "+12% Accuracy", icon: <Target /> },
        { title: "Construction P2P", desc: "Real-time budget tracking at WBS level across vendors.", details: ["3-way matching", "Scope creep alerts"], metrics: "3-7% Savings", icon: <Activity /> }
      ]
    },
    'retail': {
      title: "Retail & E-commerce",
      subtitle: "Intelligence for Dynamic Commerce",
      heroDesc: "Bridge the gap between sales velocity and inventory health. Automate reconciliations and optimize trade spend.",
      results: [
        { value: "92%", unit: "Automation", label: "Reconciliation", color: "text-[#386641]" },
        { value: "15%", unit: "Optimized", label: "Working Capital", color: "text-[#EC1F27]" },
        { value: "100%", unit: "Audit", label: "Accuracy", color: "text-[#386641]" }
      ],
      useCases: [
        { title: "SKU Profitability", desc: "Real-time P&L per SKU and channel with margin delta analysis.", details: ["Direct cost tracking", "Channel attribution"], metrics: "+15% Margin", icon: <BarChart3 /> },
        { title: "Automated Recon", desc: "Automated matching between order, logistics, and bank settlements.", details: ["Fee auditing", "Mismatch detection"], metrics: "92% Efficiency", icon: <Workflow /> }
      ]
    },
    'manufacturing': {
      title: "Modern Manufacturing",
      subtitle: "Finance for Industrial Production",
      heroDesc: "Drive operational excellence with real-time variance analysis. Unify multi-entity financial oversight.",
      results: [
        { value: "50L+", unit: "Annual", label: "Direct Savings", color: "text-[#EC1F27]" },
        { value: "4 Days", unit: "Close", label: "Financial Close", color: "text-[#386641]" },
        { value: "20+", unit: "Connectors", label: "Systems Integrated", color: "text-[#386641]" }
      ],
      useCases: [
        { title: "Variance Analysis", desc: "Real-time identification of material cost drifts.", details: ["Price fluctuations", "Wastage tracking"], metrics: "5% Direct Gain", icon: <Activity /> },
        { title: "Plant Oversight", desc: "Consolidated dashboards for multiple manufacturing units.", details: ["Unit EBITDA", "Inter-company recon"], metrics: "Unified Control", icon: <Cpu /> }
      ]
    },
    'banking': {
      title: "Banking & Fintech",
      subtitle: "Deterministic Risk Architecture",
      heroDesc: "Replace manual compliance audits with autonomous reasoning nodes. Verify borrower truth and monitor covenants in real-time.",
      results: [
        { value: "40%", unit: "Reduction", label: "Audit Cycle", color: "text-[#386641]" },
        { value: "100%", unit: "Real-Time", label: "Covenant Check", color: "text-[#EC1F27]" },
        { value: "18%", unit: "Lift", label: "NPL Prevention", color: "text-[#386641]" }
      ],
      useCases: [
        { title: "Portfolio Risk", desc: "Dynamic risk scoring based on live borrower transactional data.", details: ["Early warning system", "Cashflow monitoring"], metrics: "Zero-Latency", icon: <Landmark /> },
        { title: "Compliance Node", desc: "Autonomous generation of auditable compliance evidence.", details: ["IFRS9 automation", "CECL modeling"], metrics: "100% Verified", icon: <ShieldCheck /> }
      ]
    },
    'logistics': {
      title: "Logistics & Supply Chain",
      subtitle: "The Margin Engine for Freight",
      heroDesc: "Unify carrier billing, fuel telemetry, and warehouse costs into a single fabric. Detect leaks in last-mile operations instantly.",
      results: [
        { value: "12%", unit: "Recovery", label: "Billing Leaks", color: "text-[#EC1F27]" },
        { value: "24/7", unit: "Sync", label: "Vendor Audit", color: "text-[#386641]" },
        { value: "Real-Time", unit: "Visibility", label: "Cost-to-Serve", color: "text-[#386641]" }
      ],
      useCases: [
        { title: "Last-Mile Variance", desc: "Detect cost drifts in route efficiency and fuel consumption.", details: ["Route vs Budget", "Idle-time impact"], metrics: "12% Savings", icon: <Truck /> },
        { title: "Vendor Recon", desc: "3-way matching of BOL, Invoice, and GPS telemetry data.", details: ["Overcharge detection", "Automated disputes"], metrics: "Fast Payouts", icon: <Database /> }
      ]
    },
    'energy': {
      title: "Energy & Utilities",
      subtitle: "Grid-Scale Financial Logic",
      heroDesc: "Optimize asset performance and regulatory reporting. Connect field telemetry to financial P&L for renewable portfolios.",
      results: [
        { value: "14%", unit: "Increase", label: "Asset ROI", color: "text-[#386641]" },
        { value: "60%", unit: "Reduction", label: "Close Time", color: "text-[#EC1F27]" },
        { value: "Carbon", unit: "Ledger", label: "ESG Accuracy", color: "text-[#386641]" }
      ],
      useCases: [
        { title: "Grid Performance", desc: "Deterministic load forecasting mapped to real-time pricing.", details: ["Peak-demand logic", "Storage ROI"], metrics: "+14% ROI", icon: <EnergyIcon /> },
        { title: "ESG Compliance", desc: "Immutable tracking of emissions data for regulatory reporting.", details: ["Carbon credit audit", "Green-bond tracking"], metrics: "Audit-Ready", icon: <Activity /> }
      ]
    }
  }[type];

  return (
    <div className="bg-[#FAF5E6] min-h-screen pt-36 pb-32 relative">
      <div className="absolute inset-0 grid-pattern opacity-[0.1] pointer-events-none" />
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <button onClick={onBack} className="flex items-center gap-3 text-[#8C8B8E] hover:text-[#201D1E] font-tech font-bold uppercase text-[10px] tracking-[0.5em] mb-16 transition-all group"><ArrowLeft size={16} className="group-hover:-translate-x-2 transition-transform" />Back to Core</button>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center mb-48">
          <div>
            <div className="inline-flex items-center gap-3 px-5 py-2 rounded-lg bg-white border border-black/5 text-[#386641] text-[10px] font-tech font-bold uppercase tracking-[0.4em] mb-10 shadow-sm"><ShieldCheck size={14} className="text-[#EC1F27]" /><span>Deterministic AI Workforce</span></div>
            <h1 className="text-6xl md:text-8xl font-tech font-bold uppercase tracking-tighter mb-10 leading-[0.9]">{industryContent.title}</h1>
            <p className="text-[#8C8B8E] text-lg md:text-xl font-medium leading-relaxed mb-16 max-w-xl">{industryContent.heroDesc}</p>
            <div className="flex flex-col sm:flex-row gap-6">
              <button onClick={onTryDemo} className="px-12 py-5 bg-[#201D1E] text-white font-tech font-bold uppercase text-sm tracking-widest rounded-xl hover:bg-[#386641] shadow-xl transition-all">INITIALIZE WORKFORCE</button>
            </div>
          </div>
          <div className="relative p-10 bg-white border border-black/5 rounded-[4rem] shadow-2xl">
            <div className="grid grid-cols-1 gap-6">
              {industryContent.results.map((res, i) => (
                <div key={i} className="flex items-center gap-8 p-8 bg-[#FAF5E6] border border-black/5 rounded-[2.5rem]">
                  <div className="w-32 md:w-40 shrink-0"><div className={`text-4xl md:text-5xl font-tech font-bold ${res.color}`}>{res.value}</div><span className="text-[9px] uppercase font-tech font-bold text-[#8C8B8E]">{res.unit}</span></div>
                  <div className="text-lg font-tech font-bold text-[#201D1E] uppercase tracking-tight leading-tight">{res.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IndustryDetail;
