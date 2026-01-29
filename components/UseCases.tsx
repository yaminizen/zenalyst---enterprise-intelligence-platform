
import React from 'react';
import { ShoppingCart, DollarSign, Package, Home, Landmark, LayoutDashboard } from 'lucide-react';

const cases = [
  { title: "Retail Intelligence", desc: "Optimize sales and inventory with intelligent pricing and discount engines.", icon: <ShoppingCart /> },
  { title: "Financial Intelligence", desc: "Monitor cashflow, optimize working capital, and generate comprehensive insights.", icon: <DollarSign /> },
  { title: "FMCG Insights", desc: "Detect slow-moving SKUs, measure promotion ROI, and identify vendor issues.", icon: <Package /> },
  { title: "Real Estate Solutions", desc: "Analyze bank accounts, automate cashflow, and track projects across vendors.", icon: <Home /> },
  { title: "Banking Solutions", desc: "Streamline loan origination analytics and enhance credit risk monitoring.", icon: <Landmark /> },
  { title: "Performance Dashboards", desc: "Automate management reporting, analyze variances, and visualize metrics.", icon: <LayoutDashboard /> }
];

const UseCases: React.FC = () => {
  return (
    <section className="py-24 bg-zinc-950/50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-black mb-4 uppercase tracking-tight">Cross-Industry <span className="text-yellow-400">Use Cases</span></h2>
          <p className="text-zinc-500 font-bold max-w-2xl mx-auto uppercase text-xs tracking-[0.2em]">Built to be domain-agnostic yet financially specialized.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cases.map((c) => (
            <div key={c.title} className="p-8 rounded-3xl bg-zinc-900 border border-zinc-800 hover:border-yellow-400/50 transition-all flex flex-col gap-6 group">
              <div className="w-12 h-12 rounded-xl bg-black text-yellow-400 flex items-center justify-center group-hover:bg-yellow-400 group-hover:text-black transition-colors">
                {c.icon}
              </div>
              <div>
                <h3 className="text-xl font-black text-white uppercase tracking-tight mb-2">{c.title}</h3>
                <p className="text-zinc-500 text-sm font-medium leading-relaxed">{c.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default UseCases;
