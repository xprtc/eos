
import React, { useState, useEffect } from 'react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, PieChart, Pie, Cell, LineChart, Line, RadialBarChart, RadialBar
} from 'recharts';
import { 
  Users, TrendingUp, BarChart3, Headset, Target, Layers, Zap, 
  Settings2, Save, Maximize2, ChevronRight, CheckCircle2, 
  AlertCircle, DollarSign, Clock, MessageSquare, Database, 
  Globe, Briefcase, Sparkles, Minus, Plus, Trash2, Bot
} from 'lucide-react';
import GlassCard from './GlassCard';
import { MOCK_AGENTS, COLORS } from '../constants';

// --- MOCK DATA FOR 20 DASHLETS ---
const financeData = [
  { name: 'Jan', revenue: 12500, expense: 8000 },
  { name: 'Feb', revenue: 15000, expense: 9500 },
  { name: 'Mär', revenue: 11200, expense: 8200 },
  { name: 'Apr', revenue: 18000, expense: 10000 },
  { name: 'Mai', revenue: 22000, expense: 11000 },
  { name: 'Jun', revenue: 24500, expense: 12000 },
];

const leadSourceData = [
  { name: 'LinkedIn', value: 400 },
  { name: 'Empfehlung', value: 300 },
  { name: 'Google Search', value: 300 },
  { name: 'Eiskalt', value: 200 },
];

const projectProgressData = [
  { name: 'Web-Start', progress: 85 },
  { name: 'AI-Audit', progress: 45 },
  { name: 'CRM-Sync', progress: 100 },
  { name: 'SEO-Deep', progress: 30 },
];

const PIE_COLORS = [COLORS.blue.base, COLORS.orange.base, COLORS.fuchsia.base, '#94a3b8'];

type DashletType = 
  | 'REVENUE_CHART' | 'LEAD_SOURCE' | 'PROJECT_STATS' | 'AGENT_STATUS' | 'QUICK_STATS_1' 
  | 'QUICK_STATS_2' | 'QUICK_STATS_3' | 'QUICK_STATS_4' | 'AI_HOURS_SAVED' | 'SLA_STATUS'
  | 'RECENT_ACTIVITIES' | 'CONVERSION_RATE' | 'EXPENSE_CATEGORIES' | 'CRM_HEATMAP' | 'TOP_CLIENTS'
  | 'CONTENT_PIPELINE' | 'TEAM_AVAILABILITY' | 'SYSTEM_RESOURCES' | 'MARKET_PRESENCE' | 'GOAL_GAUGE';

interface DashletConfig {
  id: string;
  type: DashletType;
  title: string;
  w: number; // grid-span width 1-4
  h: number; // grid-span height 1-4
}

interface DashboardProps {
  isEditing: boolean;
  setIsEditing: (val: boolean) => void;
}

const INITIAL_LAYOUT: DashletConfig[] = [
  { id: 'q1', type: 'QUICK_STATS_1', title: 'Leads', w: 1, h: 1 },
  { id: 'q2', type: 'QUICK_STATS_2', title: 'Revenue', w: 1, h: 1 },
  { id: 'q3', type: 'QUICK_STATS_3', title: 'HITL', w: 1, h: 1 },
  { id: 'q4', type: 'QUICK_STATS_4', title: 'Balance', w: 1, h: 1 },
  { id: 'd1', type: 'REVENUE_CHART', title: 'Performance', w: 2, h: 2 },
  { id: 'd2', type: 'AGENT_STATUS', title: 'Workforce', w: 2, h: 2 },
  { id: 'd3', type: 'LEAD_SOURCE', title: 'Quellen', w: 1, h: 2 },
  { id: 'd4', type: 'RECENT_ACTIVITIES', title: 'Timeline', w: 3, h: 2 },
  { id: 'd5', type: 'AI_HOURS_SAVED', title: 'Effizienz', w: 1, h: 1 },
  { id: 'd6', type: 'PROJECT_STATS', title: 'Projekte', w: 2, h: 2 },
  { id: 'd7', type: 'SLA_STATUS', title: 'Support SLA', w: 1, h: 1 },
  { id: 'd8', type: 'CONVERSION_RATE', title: 'CR %', w: 1, h: 1 },
];

const Dashboard: React.FC<DashboardProps> = ({ isEditing, setIsEditing }) => {
  const [layout, setLayout] = useState<DashletConfig[]>(() => {
    const saved = localStorage.getItem('expertico_dashboard_layout');
    return saved ? JSON.parse(saved) : INITIAL_LAYOUT;
  });

  useEffect(() => {
    localStorage.setItem('expertico_dashboard_layout', JSON.stringify(layout));
  }, [layout]);

  const updateDashlet = (id: string, deltaW: number, deltaH: number) => {
    setLayout(prev => prev.map(d => {
      if (d.id === id) {
        return {
          ...d,
          w: Math.min(4, Math.max(1, d.w + deltaW)),
          h: Math.min(4, Math.max(1, d.h + deltaH))
        };
      }
      return d;
    }));
  };

  const removeDashlet = (id: string) => {
    setLayout(prev => prev.filter(d => d.id !== id));
  };

  const addDashlet = (type: DashletType, title: string) => {
    const newId = `dash_${Date.now()}`;
    setLayout(prev => [...prev, { id: newId, type, title, w: 1, h: 1 }]);
  };

  const renderDashletContent = (dashlet: DashletConfig) => {
    switch(dashlet.type) {
      case 'QUICK_STATS_1': return (
        <div className="flex flex-col h-full justify-center">
           <h3 className="text-slate-400 text-[10px] font-black uppercase tracking-widest">Neukunden</h3>
           <p className="text-2xl font-black text-slate-900 tracking-tighter mt-1">24</p>
           <span className="text-[9px] text-green-500 font-bold uppercase mt-1">▲ 5.2%</span>
        </div>
      );
      case 'QUICK_STATS_2': return (
        <div className="flex flex-col h-full justify-center">
           <h3 className="text-slate-400 text-[10px] font-black uppercase tracking-widest">Revenue</h3>
           <p className="text-2xl font-black text-slate-900 tracking-tighter mt-1">45.2k</p>
           <span className="text-[9px] text-sky-500 font-bold uppercase mt-1">CHF (Netto)</span>
        </div>
      );
      case 'QUICK_STATS_3': return (
        <div className="flex flex-col h-full justify-center">
           <h3 className="text-slate-400 text-[10px] font-black uppercase tracking-widest">HITL Queue</h3>
           <p className="text-2xl font-black text-slate-900 tracking-tighter mt-1">3</p>
           <span className="text-[9px] text-fuchsia-500 font-bold uppercase mt-1">Waiting Approval</span>
        </div>
      );
      case 'QUICK_STATS_4': return (
        <div className="flex flex-col h-full justify-center">
           <h3 className="text-slate-400 text-[10px] font-black uppercase tracking-widest">Status</h3>
           <p className="text-2xl font-black text-green-500 tracking-tighter mt-1">OK</p>
           <span className="text-[9px] text-slate-400 font-bold uppercase mt-1">Balanced System</span>
        </div>
      );
      case 'REVENUE_CHART': return (
        <div className="h-full pt-4">
          <ResponsiveContainer width="100%" height="90%">
            <AreaChart data={financeData}>
              <defs>
                <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={COLORS.blue.base} stopOpacity={0.1}/>
                  <stop offset="95%" stopColor={COLORS.blue.base} stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 9, fontWeight: 700}} />
              <YAxis hide />
              <Tooltip contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px rgba(0,0,0,0.05)', fontSize: '10px'}} />
              <Area type="monotone" dataKey="revenue" stroke={COLORS.blue.base} strokeWidth={3} fillOpacity={1} fill="url(#colorRev)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      );
      case 'LEAD_SOURCE': return (
        <div className="h-full pt-4">
          <ResponsiveContainer width="100%" height="90%">
            <PieChart>
              <Pie data={leadSourceData} innerRadius="50%" outerRadius="80%" paddingAngle={5} dataKey="value">
                {leadSourceData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      );
      case 'AGENT_STATUS': return (
        <div className="space-y-2 pt-2">
          {MOCK_AGENTS.slice(0, 4).map(agent => (
            <div key={agent.id} className="flex items-center justify-between p-2 bg-slate-50 rounded-xl border border-white">
              <div className="flex items-center gap-3">
                 <div className="w-6 h-6 bg-white rounded-lg flex items-center justify-center border border-slate-100"><Bot size={12} className="text-sky-500" /></div>
                 <span className="text-[10px] font-black uppercase text-slate-600 truncate max-w-[80px]">{agent.name}</span>
              </div>
              <div className={`w-2 h-2 rounded-full ${agent.status === 'working' ? 'bg-green-500 agent-pulse' : 'bg-yellow-400'}`}></div>
            </div>
          ))}
        </div>
      );
      case 'RECENT_ACTIVITIES': return (
        <div className="space-y-2 pt-2">
          {[
            { type: '🧾', label: 'Rechnung INV-01', sub: 'Rastoder', val: 'CHF 4.5k' },
            { type: '🤖', label: 'AI Workflow', sub: 'Blog Generation', val: 'Done' },
            { type: '🤝', label: 'Neuer Lead', sub: 'GreenTech', val: 'Hot' }
          ].map((item, idx) => (
            <div key={idx} className="flex items-center justify-between p-2 hover:bg-slate-50 transition rounded-xl">
               <div className="flex items-center gap-3">
                  <span className="text-sm">{item.type}</span>
                  <div>
                    <p className="text-[10px] font-black text-slate-800 uppercase">{item.label}</p>
                    <p className="text-[8px] font-bold text-slate-400 uppercase">{item.sub}</p>
                  </div>
               </div>
               <span className="text-[9px] font-black text-slate-900">{item.val}</span>
            </div>
          ))}
        </div>
      );
      case 'AI_HOURS_SAVED': return (
        <div className="flex flex-col items-center justify-center h-full">
           <Zap size={24} className="text-sky-500 mb-2" />
           <p className="text-3xl font-black text-slate-900 tracking-tighter">124h</p>
           <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mt-1">MTD Zeitersparnis</p>
        </div>
      );
      case 'SLA_STATUS': return (
        <div className="flex flex-col items-center justify-center h-full">
           <Headset size={24} className="text-green-500 mb-2" />
           <p className="text-3xl font-black text-slate-900 tracking-tighter">99.2%</p>
           <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mt-1">SLA Compliance</p>
        </div>
      );
      case 'CONVERSION_RATE': return (
        <div className="flex flex-col items-center justify-center h-full">
           <Target size={24} className="text-fuchsia-500 mb-2" />
           <p className="text-3xl font-black text-slate-900 tracking-tighter">18.5%</p>
           <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mt-1">Conversion Avg</p>
        </div>
      );
      case 'PROJECT_STATS': return (
        <div className="h-full pt-4">
          <ResponsiveContainer width="100%" height="90%">
            <BarChart data={projectProgressData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
              <XAxis type="number" hide />
              <YAxis dataKey="name" type="category" hide />
              <Tooltip />
              <Bar dataKey="progress" fill={COLORS.fuchsia.base} radius={[0, 10, 10, 0]} barSize={12} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      );
      default: return <div className="flex items-center justify-center h-full text-[10px] text-slate-300 font-black uppercase">Keine Daten</div>;
    }
  };

  return (
    <div className="space-y-6 p-4 fade-in">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight leading-none uppercase">Orchestration Dashboard</h1>
          <p className="text-xs text-slate-500 font-medium italic mt-2">Expertico AI OS Hybrid Control Plane.</p>
        </div>
        <div className="flex gap-2">
           {isEditing && (
             <div className="relative group">
                <button className="p-2.5 bg-slate-900 text-white border border-slate-800 rounded-2xl transition shadow-xl ring-4 ring-white">
                   <Plus size={18} />
                </button>
                <div className="absolute top-full right-0 mt-2 w-48 bg-white rounded-2xl shadow-2xl border border-slate-100 hidden group-hover:block z-[100] p-2 overflow-hidden">
                   <p className="text-[8px] font-black uppercase text-slate-400 mb-2 px-2">Dashlet hinzufügen</p>
                   {['QUICK_STATS_1', 'REVENUE_CHART', 'LEAD_SOURCE', 'AGENT_STATUS', 'AI_HOURS_SAVED'].map(type => (
                     <button key={type} onClick={() => addDashlet(type as DashletType, type)} className="w-full text-left p-2 hover:bg-slate-50 rounded-lg text-[9px] font-black uppercase text-slate-600">{type}</button>
                   ))}
                </div>
             </div>
           )}
        </div>
      </header>

      {/* DYNAMIC GRID LAYOUT */}
      <div 
        className="grid grid-cols-4 grid-flow-dense gap-4"
        style={{ gridAutoRows: 'minmax(120px, auto)' }}
      >
        {layout.map((dashlet) => (
          <div 
            key={dashlet.id}
            className={`relative group transition-all duration-300 ease-out ${isEditing ? 'hover:scale-[1.01] hover:z-10' : ''}`}
            style={{ 
              gridColumn: `span ${dashlet.w}`, 
              gridRow: `span ${dashlet.h}` 
            }}
          >
            <GlassCard 
              className={`h-full flex flex-col p-4 overflow-hidden border-2 border-white/40 shadow-sm hover:shadow-lg transition-all ${isEditing ? 'border-dashed border-sky-300 ring-2 ring-sky-50 bg-sky-50/10' : ''}`}
            >
              {/* Dashlet Header */}
              <div className="flex items-center justify-between mb-2">
                 <h3 className="text-[9px] font-black text-slate-400 uppercase tracking-widest">{dashlet.title}</h3>
                 {!isEditing && <Maximize2 size={12} className="text-slate-200 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer" />}
              </div>

              {/* Content Render */}
              <div className="flex-1">
                {renderDashletContent(dashlet)}
              </div>

              {/* Edit Controls */}
              {isEditing && (
                <div className="absolute inset-0 bg-sky-500/5 backdrop-blur-[2px] flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity z-20 rounded-[2rem]">
                   <div className="flex gap-2 bg-white/90 p-2 rounded-2xl shadow-xl border border-sky-100">
                      <div className="flex flex-col items-center border-r border-slate-100 pr-2">
                         <span className="text-[8px] font-black uppercase text-slate-400 mb-1">Breite</span>
                         <div className="flex gap-1">
                            <button onClick={() => updateDashlet(dashlet.id, -1, 0)} className="p-1 hover:bg-slate-100 rounded text-slate-400"><Minus size={14} /></button>
                            <span className="text-xs font-black text-slate-900 px-1">{dashlet.w}</span>
                            <button onClick={() => updateDashlet(dashlet.id, 1, 0)} className="p-1 hover:bg-slate-100 rounded text-slate-400"><Plus size={14} /></button>
                         </div>
                      </div>
                      <div className="flex flex-col items-center pl-2">
                         <span className="text-[8px] font-black uppercase text-slate-400 mb-1">Höhe</span>
                         <div className="flex gap-1">
                            <button onClick={() => updateDashlet(dashlet.id, 0, -1)} className="p-1 hover:bg-slate-100 rounded text-slate-400"><Minus size={14} /></button>
                            <span className="text-xs font-black text-slate-900 px-1">{dashlet.h}</span>
                            <button onClick={() => updateDashlet(dashlet.id, 0, 1)} className="p-1 hover:bg-slate-100 rounded text-slate-400"><Plus size={14} /></button>
                         </div>
                      </div>
                   </div>
                   <button 
                     onClick={() => removeDashlet(dashlet.id)}
                     className="mt-4 p-2.5 bg-red-500 text-white rounded-full shadow-lg hover:bg-red-600 transition-transform hover:scale-110"
                   >
                      <Trash2 size={16} />
                   </button>
                </div>
              )}
            </GlassCard>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
