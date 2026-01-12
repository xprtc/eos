
import React, { useState, useMemo } from 'react';
import { 
  Users, 
  TrendingUp, 
  Briefcase, 
  Headset, 
  Target, 
  Layers, 
  Terminal, 
  Zap, 
  ShieldCheck, 
  Check, 
  Settings,
  Monitor,
  Rocket,
  Search,
  BookOpen,
  PieChart,
  Plus,
  MoreHorizontal,
  Bot
} from 'lucide-react';
import GlassCard from './GlassCard';
import AgentDetailView from './AgentDetailView';
import { MOCK_AGENTS, MOCK_APPROVALS, COLORS } from '../constants';
import { AgentMode, AgentStatus, Agent } from '../types';

type ColumnKey = 'specialist' | 'category' | 'experience' | 'status' | 'mode' | 'efficiency';

interface Column {
  key: ColumnKey;
  label: string;
  width: number;
}

const INITIAL_COLUMNS: Column[] = [
  { key: 'specialist', label: 'Spezialist', width: 250 },
  { key: 'category', label: 'Kategorie', width: 140 },
  { key: 'experience', label: 'Erfahrung', width: 120 },
  { key: 'status', label: 'Status', width: 130 },
  { key: 'mode', label: 'Modus', width: 130 },
  { key: 'efficiency', label: 'Verlässlichkeit', width: 180 },
];

const Agents: React.FC = () => {
  const [agents, setAgents] = useState(MOCK_AGENTS);
  const [approvals, setApprovals] = useState(MOCK_APPROVALS);
  const [selectedAgentId, setSelectedAgentId] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('Alle');
  const [search, setSearch] = useState('');

  const categories = ['Alle', 'Vertrieb', 'Kundenservice', 'Strategie', 'Marketing', 'Finanzen'];

  const toggleMode = (id: string) => {
    setAgents(prev => prev.map(a => 
      a.id === id ? { ...a, mode: a.mode === AgentMode.AUTO ? AgentMode.HUMAN_LOOP : AgentMode.AUTO } : a
    ));
  };

  const handleUpdateAgent = (updated: Agent) => {
    setAgents(prev => prev.map(a => a.id === updated.id ? updated : a));
  };

  const filteredAgents = useMemo(() => {
    return agents.filter(a => {
      const matchesSearch = a.name.toLowerCase().includes(search.toLowerCase()) || 
                            a.role.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = activeCategory === 'Alle' || a.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [agents, search, activeCategory]);

  const selectedAgent = agents.find(a => a.id === selectedAgentId);

  const getAgentIcon = (category: string, role: string) => {
    const r = role.toLowerCase();
    if (r.includes('pipeline') || r.includes('forecast')) return <TrendingUp size={16} />;
    if (r.includes('quota') || r.includes('territory')) return <Rocket size={16} />;
    if (r.includes('enablement') || r.includes('training')) return <BookOpen size={16} />;
    if (r.includes('pricing') || r.includes('invoice') || r.includes('cash')) return <PieChart size={16} />;
    if (r.includes('crm') || r.includes('data')) return <Terminal size={16} />;
    if (r.includes('triage') || r.includes('queue')) return <Layers size={16} />;
    
    switch(category) {
      case 'Vertrieb': return <Users size={16} />;
      case 'Kundenservice': return <Headset size={16} />;
      case 'Strategie': return <Target size={16} />;
      case 'Marketing': return <Rocket size={16} />;
      case 'Finanzen': return <Briefcase size={16} />;
      default: return <Zap size={16} />;
    }
  };

  if (selectedAgent) {
    return (
      <AgentDetailView 
        agent={selectedAgent} 
        onBack={() => setSelectedAgentId(null)} 
        onToggleMode={toggleMode}
        onUpdateAgent={handleUpdateAgent}
      />
    );
  }

  return (
    <div className="p-4 space-y-8 fade-in h-full select-none relative">
      <div className="flex items-center justify-between">
         <div>
            <h1 className="text-2xl font-black text-slate-900 tracking-tight leading-none uppercase">Agent Hub & Workforce</h1>
            <p className="text-sm text-slate-500 font-medium italic mt-2">Steuerung spezialisierter digitaler Spezialisten.</p>
         </div>
         {/* Agent Status Button removed as requested - functionality moved to Global Action Dropdown */}
      </div>

      {/* Filter Navigation (Horizontal Pills) */}
      <div className="flex flex-wrap gap-2 bg-white/50 p-2 rounded-2xl border border-white backdrop-blur shadow-sm overflow-x-auto">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`flex items-center gap-3 px-6 py-3 rounded-xl transition-all font-black text-[10px] uppercase tracking-widest whitespace-nowrap ${
              activeCategory === cat 
                ? 'bg-slate-900 text-white shadow-xl shadow-slate-200' 
                : 'text-slate-500 hover:bg-white border border-transparent'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Agent List Table */}
      <GlassCard className="overflow-hidden flex flex-col p-0 border-0 shadow-2xl rounded-[2.5rem]">
        <div className="p-6 border-b border-slate-50 bg-white">
          <div className="relative max-w-lg">
            <input 
              type="text" 
              placeholder="Spezialist oder Rolle suchen..." 
              className="w-full pl-12 pr-4 py-4 bg-slate-50 border-0 rounded-2xl outline-none font-medium text-sm"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
              <Search size={20} />
            </span>
          </div>
        </div>

        <div className="overflow-x-auto custom-scrollbar">
          <table className="border-collapse table-fixed w-full">
            <thead className="bg-slate-50/80 backdrop-blur-sm border-b border-slate-100">
              <tr>
                {INITIAL_COLUMNS.map((col) => (
                  <th 
                    key={col.key}
                    className="px-4 py-4 text-left text-[10px] font-black uppercase tracking-widest text-slate-400 select-none"
                    style={{ width: col.width }}
                  >
                    {col.label}
                  </th>
                ))}
                <th className="w-20 px-4 py-4"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filteredAgents.map((agent) => (
                <tr 
                  key={agent.id}
                  className="group hover:bg-slate-50/50 cursor-pointer transition-colors"
                  onClick={() => setSelectedAgentId(agent.id)}
                >
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-white shadow-sm shrink-0 ${
                        agent.mode === AgentMode.AUTO ? 'bg-slate-900' : 'bg-fuchsia-500'
                      }`}>
                        {getAgentIcon(agent.category, agent.role)}
                      </div>
                      <div className="overflow-hidden">
                        <p className="font-black text-slate-800 text-xs truncate">{agent.name}</p>
                        <p className="text-[9px] text-slate-400 font-bold uppercase truncate">{agent.role}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <span className="text-[9px] font-black uppercase text-slate-500 bg-slate-100 px-2 py-1 rounded">
                      {agent.category}
                    </span>
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap">
                    <span className="text-xs font-bold text-slate-500">{agent.experience}</span>
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-2">
                       <div className={`w-2 h-2 rounded-full ${
                         agent.status === AgentStatus.WORKING || agent.status === AgentStatus.ACTIVE ? 'bg-green-500 agent-pulse' : 'bg-yellow-400'
                       }`}></div>
                       <span className="text-[9px] font-black uppercase text-slate-700">{agent.status}</span>
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <span className={`text-[9px] font-black uppercase px-2 py-1 rounded-lg border ${
                      agent.mode === AgentMode.AUTO ? 'bg-green-50 text-green-700 border-green-100' : 'bg-fuchsia-50 text-fuchsia-700 border-fuchsia-100'
                    }`}>
                      {agent.mode === AgentMode.AUTO ? 'Autopilot' : 'Copilot'}
                    </span>
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex-1 bg-slate-100 h-1 rounded-full overflow-hidden">
                        <div className={`h-full transition-all duration-1000 ${agent.mode === AgentMode.AUTO ? 'bg-slate-900' : 'bg-fuchsia-500'}`} style={{ width: `${agent.efficiency}%` }}></div>
                      </div>
                      <span className="text-[10px] font-black text-slate-900">{agent.efficiency}%</span>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-right">
                    <button className="p-2 text-slate-300 hover:text-sky-500 rounded-lg">
                      <MoreHorizontal size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredAgents.length === 0 && (
            <div className="p-20 text-center text-slate-300 flex flex-col items-center">
               <Bot size={48} className="mb-4 opacity-20" />
               <p className="text-xs font-black uppercase tracking-widest">Keine Agenten gefunden</p>
            </div>
          )}
        </div>
      </GlassCard>

      {/* Optional HITL Queue Sidebar (Hidden if filtered or to save space) */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 pb-10">
         <div className="lg:col-span-4">
            <GlassCard title="HITL - Human in the Loop Queue" fuchsia>
               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {approvals.map(app => (
                    <div key={app.id} className="p-4 bg-white border border-slate-100 rounded-2xl flex flex-col justify-between hover:shadow-lg transition-all border-l-4 border-l-fuchsia-500">
                       <div>
                          <div className="flex justify-between items-start mb-2">
                             <span className="text-[8px] font-black text-fuchsia-500 uppercase">{app.agentName}</span>
                             <span className="text-[8px] font-bold text-slate-400">{app.timestamp}</span>
                          </div>
                          <p className="text-xs font-black text-slate-800 mb-1">{app.type}</p>
                          <p className="text-[10px] text-slate-500 italic mb-4 line-clamp-2">"{app.content}"</p>
                       </div>
                       <div className="flex gap-2 mt-auto">
                          <button onClick={() => setApprovals(prev => prev.filter(a => a.id !== app.id))} className="flex-1 bg-slate-900 text-white text-[9px] font-black py-2 rounded-xl uppercase tracking-widest">Freigeben</button>
                          <button className="px-3 py-2 bg-slate-50 text-slate-400 rounded-xl hover:text-red-500"><X size={14} /></button>
                       </div>
                    </div>
                  ))}
                  {approvals.length === 0 && (
                    <div className="col-span-full py-10 text-center border-2 border-dashed border-slate-100 rounded-3xl flex flex-col items-center gap-2">
                       <Check size={24} className="text-green-500" />
                       <p className="text-[10px] font-black uppercase text-slate-400">Alle Loops freigegeben</p>
                    </div>
                  )}
               </div>
            </GlassCard>
         </div>
      </div>
    </div>
  );
};

const X = ({ size }: { size: number }) => <Plus size={size} className="rotate-45" />;

export default Agents;
