
import React, { useState } from 'react';
import { 
  BarChart3, 
  Users, 
  Briefcase, 
  Building, 
  Bot, 
  Sparkles, 
  Settings as SettingsIcon,
  ChevronRight,
  ChevronLeft,
  MessageSquare
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, onTabChange }) => {
  const [isExpanded, setIsExpanded] = useState(true);

  const tabs = [
    { id: 'dash', label: 'Dashboard', icon: <BarChart3 size={20} /> },
    { id: 'crm', label: 'CRM & Kunden', icon: <Users size={20} /> },
    { id: 'dialog', label: 'Dialog-Hub', icon: <MessageSquare size={20} /> },
    { id: 'pm', label: 'Projekte', icon: <Briefcase size={20} /> },
    { id: 'office', label: 'Office & Finanzen', icon: <Building size={20} /> },
    { id: 'agents', label: 'Agenten Hub', icon: <Bot size={20} /> },
    { id: 'content', label: 'Content Hub', icon: <Sparkles size={20} /> },
    { id: 'settings', label: 'Einstellungen', icon: <SettingsIcon size={20} /> }
  ];

  return (
    <div 
      className={`h-screen bg-white border-r border-slate-100 flex flex-col fixed left-0 top-0 z-40 transition-all duration-300 shadow-[4px_0_24px_rgba(0,0,0,0.02)] ${
        isExpanded ? 'w-64' : 'w-20'
      }`}
    >
      <div className={`p-6 pb-12 flex items-center ${isExpanded ? 'justify-between' : 'justify-center'}`}>
        <div className="flex items-center gap-3 overflow-hidden">
          <div className="w-8 h-8 shrink-0 bg-slate-900 rounded-lg flex items-center justify-center text-white font-black text-sm shadow-sm ring-4 ring-slate-50">E</div>
          {isExpanded && <span className="text-lg font-black tracking-tight text-slate-800 uppercase whitespace-nowrap">Expertico OS</span>}
        </div>
      </div>
      
      <nav className="flex-1 px-3 space-y-1.5">
        <div className={`px-4 py-2 text-[9px] font-black text-slate-300 uppercase tracking-[0.3em] overflow-hidden whitespace-nowrap ${!isExpanded && 'text-center'}`}>
          {isExpanded ? 'Administration' : '•••'}
        </div>
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            title={!isExpanded ? tab.label : undefined}
            className={`w-full flex items-center gap-4 px-4 py-3.5 rounded-xl transition-all font-bold text-sm group relative ${
              activeTab === tab.id 
                ? 'bg-slate-900 text-white shadow-xl shadow-slate-200 translate-x-1' 
                : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
            } ${!isExpanded && 'justify-center translate-x-0'}`}
          >
            {activeTab === tab.id && isExpanded && (
              <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-sky-400 rounded-r-full"></div>
            )}
            <div className={`shrink-0 transition-transform group-hover:scale-110 ${activeTab === tab.id ? 'text-sky-400' : ''}`}>
              {tab.icon}
            </div>
            {isExpanded && <span className="whitespace-nowrap tracking-tight">{tab.label}</span>}
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-50">
        <button 
          onClick={() => setIsExpanded(!isExpanded)}
          className="w-full flex items-center justify-center p-3 bg-slate-50 text-slate-400 rounded-xl hover:bg-slate-900 hover:text-white transition-all group"
        >
          {isExpanded ? <ChevronLeft size={18} className="group-hover:-translate-x-0.5 transition-transform" /> : <ChevronRight size={18} className="group-hover:translate-x-0.5 transition-transform" />}
        </button>
         
         {isExpanded && (
           <div className="mt-4 p-4 bg-slate-50 rounded-2xl border border-white shadow-inner animate-in fade-in zoom-in-95 duration-200">
              <div className="flex items-center gap-3 mb-2">
                 <div className="w-1.5 h-1.5 rounded-full bg-green-500 agent-pulse"></div>
                 <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">System Cloud</span>
              </div>
              <p className="text-[9px] text-slate-500 font-bold leading-tight uppercase">Connected.</p>
           </div>
         )}
      </div>
    </div>
  );
};

export default Sidebar;
