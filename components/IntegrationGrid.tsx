
import React from 'react';
import { 
  Database, Share2, Server, Globe, ShoppingBag, 
  Factory, LayoutGrid, Cpu, Workflow, MessageSquare, 
  CheckSquare, FileText
} from 'lucide-react';

const integrations = [
  { name: 'SAP', type: 'ERP', icon: <Database size={16} /> },
  { name: 'Oracle', type: 'ERP', icon: <Database size={16} /> },
  { name: 'Snowflake', type: 'DATABASE', icon: <Server size={16} /> },
  { name: 'Salesforce', type: 'CRM', icon: <Share2 size={16} /> },
  { name: 'PostgreSQL', type: 'DB', icon: <Database size={16} /> },
  { name: 'Quickbooks', type: 'FINANCE', icon: <LayoutGrid size={16} /> },
  { name: 'Slack', type: 'COLLAB', icon: <MessageSquare size={16} /> },
  { name: 'Jira', type: 'TASK', icon: <CheckSquare size={16} /> },
  { name: 'Google Drive', type: 'FILES', icon: <FileText size={16} /> },
  { name: 'OneDrive', type: 'FILES', icon: <FileText size={16} /> },
  { name: 'HDFC Bank', type: 'BANKING', icon: <Globe size={16} /> },
  { name: 'BambooHR', type: 'HR', icon: <Factory size={16} /> },
];

const IntegrationGrid: React.FC = () => {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6 p-4">
      {integrations.map((item) => (
        <div 
          key={item.name}
          className="flex flex-col items-center text-center p-8 rounded-[2.5rem] bg-white border border-black/5 hover:border-[#386641] hover:scale-105 transition-all duration-300 cursor-pointer group shadow-sm hover:shadow-2xl"
        >
          <div className="w-12 h-12 rounded-2xl bg-[#FAF5E6] flex items-center justify-center text-[#201D1E] mb-6 group-hover:bg-[#386641] group-hover:text-white transition-all duration-300">
            {item.icon}
          </div>
          <div className="text-[8px] font-tech font-bold text-[#8C8B8E] uppercase tracking-[0.3em] mb-2 group-hover:text-[#386641] transition-colors">{item.type}</div>
          <span className="text-sm font-tech font-bold text-[#201D1E] uppercase tracking-tighter transition-colors">{item.name}</span>
        </div>
      ))}
    </div>
  );
};

export default IntegrationGrid;
