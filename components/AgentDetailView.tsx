
import React, { useState, useMemo } from 'react';
import { 
  ArrowLeft, 
  Settings, 
  Terminal, 
  ShieldCheck, 
  Zap, 
  CheckCircle2, 
  Clock, 
  Search, 
  Brain,
  Activity,
  Edit3,
  Save,
  PlusCircle,
  Trash2,
  X,
  ListFilter,
  Code2
} from 'lucide-react';
import GlassCard from './GlassCard';
import { Agent, AgentStatus, AgentMode } from '../types';

interface AgentDetailViewProps {
  agent: Agent;
  onBack: () => void;
  onToggleMode: (id: string) => void;
  onUpdateAgent: (updatedAgent: Agent) => void;
}

const AgentDetailView: React.FC<AgentDetailViewProps> = ({ agent, onBack, onToggleMode, onUpdateAgent }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [isEditingPrompt, setIsEditingPrompt] = useState(false);
  const [editedAgent, setEditedAgent] = useState<Agent>(agent);
  const [logSearch, setLogSearch] = useState('');
  const [selectedModeId, setSelectedModeId] = useState(agent.modes[0]?.id);

  // Requirement: Show history of last 5 logs by default, but allow search/filter
  const filteredLogs = useMemo(() => {
    const logs = (isEditing ? editedAgent.logs : agent.logs) || [];
    return logs
      .filter(log => log.toLowerCase().includes(logSearch.toLowerCase()))
      .reverse(); // Newest first
  }, [agent.logs, editedAgent.logs, logSearch, isEditing]);

  const handleSave = () => {
    onUpdateAgent(editedAgent);
    setIsEditing(false);
    setIsEditingPrompt(false);
  };

  const handleQuickSavePrompt = () => {
    onUpdateAgent(editedAgent);
    setIsEditingPrompt(false);
  };

  const handleModeEdit = (modeId: string, field: 'label' | 'desc', value: string) => {
    const updatedModes = editedAgent.modes.map(m => 
      m.id === modeId ? { ...m, [field]: value } : m
    );
    setEditedAgent({ ...editedAgent, modes: updatedModes });
  };

  const handleAddMode = () => {
    const newModeId = `mode_${Date.now()}`;
    const newMode = { id: newModeId, label: 'NEUER MODUS', desc: 'Definiere hier die Parameter...' };
    setEditedAgent({
      ...editedAgent,
      modes: [...editedAgent.modes, newMode]
    });
    setSelectedModeId(newModeId);
  };

  const handleDeleteMode = (modeId: string) => {
    setEditedAgent({
      ...editedAgent,
      modes: editedAgent.modes.filter(m => m.id !== modeId)
    });
    if (selectedModeId === modeId) {
      setSelectedModeId(editedAgent.modes[0]?.id || '');
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-right-8 duration-500 pb-20">
      {/* Header Bar */}
      <div className="flex items-center justify-between bg-white/50 p-6 rounded-[2.5rem] backdrop-blur-md border border-white shadow-sm">
        <div className="flex items-center gap-5">
          <button onClick={onBack} className="p-4 bg-slate-100 text-slate-600 rounded-2xl hover:bg-sky-500 hover:text-white transition-all shadow-sm">
            <ArrowLeft size={24} />
          </button>
          <div className="flex-1">
            {isEditing ? (
              <div className="flex flex-col gap-2">
                <div className="flex gap-4 items-center">
                  <input 
                    className="text-2xl font-black bg-white/50 border-b-2 border-sky-500 outline-none px-2 py-1 w-full"
                    value={editedAgent.name}
                    onChange={(e) => setEditedAgent({ ...editedAgent, name: e.target.value })}
                    placeholder="Name des Agenten"
                  />
                  <select 
                    className="text-xs font-black uppercase bg-white rounded-lg border p-2"
                    value={editedAgent.category}
                    onChange={(e) => setEditedAgent({ ...editedAgent, category: e.target.value as any })}
                  >
                    <option>Vertrieb</option>
                    <option>Kundenservice</option>
                    <option>Strategie</option>
                    <option>Marketing</option>
                    <option>Finanzen</option>
                  </select>
                </div>
                <input 
                  className="text-sm font-bold text-slate-400 uppercase tracking-widest bg-transparent border-b border-slate-200 outline-none w-full pb-1"
                  value={editedAgent.role}
                  onChange={(e) => setEditedAgent({ ...editedAgent, role: e.target.value })}
                  placeholder="Rolle (z.B. Senior Sales Automation)"
                />
              </div>
            ) : (
              <div>
                <div className="flex items-center gap-3">
                  <h1 className="text-3xl font-black text-slate-900 tracking-tight">{agent.name}</h1>
                  <span className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest ${
                    agent.mode === AgentMode.AUTO ? 'bg-green-100 text-green-700' : 'bg-fuchsia-100 text-fuchsia-700'
                  }`}>
                    {agent.mode === AgentMode.AUTO ? 'Autopilot' : 'Copilot'}
                  </span>
                </div>
                <p className="text-sm font-bold text-slate-400 uppercase tracking-widest mt-1">
                  {agent.role} • {agent.experience} Erfahrung
                </p>
              </div>
            )}
          </div>
        </div>
        <div className="flex items-center gap-3">
          {isEditing ? (
            <button onClick={handleSave} className="flex items-center gap-2 px-6 py-3 bg-green-500 text-white font-black rounded-2xl shadow-lg hover:bg-green-600 transition-all uppercase text-xs tracking-widest">
              <Save size={18} /> Speichern
            </button>
          ) : (
            <button onClick={() => setIsEditing(true)} className="flex items-center gap-2 px-6 py-3 bg-slate-900 text-white font-black rounded-2xl shadow-lg hover:bg-slate-800 transition-all uppercase text-xs tracking-widest">
              <Edit3 size={18} /> Profil bearbeiten
            </button>
          )}
          <button onClick={() => onToggleMode(agent.id)} className="p-4 bg-white border border-slate-100 text-slate-400 rounded-2xl hover:text-sky-500 transition-all shadow-sm">
            <Settings size={20} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Intelligence Config */}
        <div className="space-y-8">
          <GlassCard title="Fähigkeiten & Expertise" className="bg-gradient-to-br from-white to-sky-50/30">
            {isEditing ? (
              <textarea 
                className="w-full text-xs font-medium text-slate-600 bg-white border border-slate-200 rounded-xl p-4 min-h-[150px] outline-none focus:ring-2 focus:ring-sky-500 transition-all"
                value={editedAgent.expertise}
                onChange={(e) => setEditedAgent({ ...editedAgent, expertise: e.target.value })}
                placeholder="Liste die Fähigkeiten und Fachbereiche des Agenten auf..."
              />
            ) : (
              <p className="text-xs font-medium text-slate-600 leading-relaxed">{agent.expertise}</p>
            )}
          </GlassCard>

          <GlassCard title="Autonomer Denkprozess" className="border-sky-100">
            <div className="flex items-start gap-4 mb-4">
              <div className="p-3 bg-sky-500 text-white rounded-2xl shadow-lg shadow-sky-500/20">
                <Brain size={24} />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">Logic Mapping</p>
                <p className="text-[10px] text-slate-400">Wie der Agent Entscheidungen trifft</p>
              </div>
            </div>
            {isEditing ? (
              <textarea 
                className="w-full text-sm text-slate-600 bg-white border border-slate-200 rounded-xl p-4 min-h-[120px] outline-none italic transition-all focus:ring-2 focus:ring-sky-500"
                value={editedAgent.thinkingProcess}
                onChange={(e) => setEditedAgent({ ...editedAgent, thinkingProcess: e.target.value })}
                placeholder="Beschreibe den logischen Ablauf der Agenten-Aktionen..."
              />
            ) : (
              <p className="text-sm text-slate-600 leading-relaxed font-medium italic">"{agent.thinkingProcess}"</p>
            )}
          </GlassCard>

          <GlassCard title="Qualitäts-Checkliste" fuchsia>
            {isEditing ? (
              <textarea 
                className="w-full text-xs font-bold text-fuchsia-900 bg-white border border-fuchsia-100 rounded-xl p-4 min-h-[120px] outline-none focus:ring-2 focus:ring-fuchsia-500"
                value={editedAgent.checklist}
                onChange={(e) => setEditedAgent({ ...editedAgent, checklist: e.target.value })}
                placeholder="Qualitätskriterien (pro Zeile)..."
              />
            ) : (
              <div className="space-y-3">
                {(agent.checklist || "").split('\n').filter(l => l.trim()).map((item, i) => (
                  <div key={i} className="flex items-center gap-3 p-3 bg-fuchsia-50/50 rounded-xl border border-fuchsia-100/50">
                    <CheckCircle2 size={16} className="text-fuchsia-500 shrink-0" />
                    <span className="text-xs font-bold text-fuchsia-900">{item}</span>
                  </div>
                ))}
              </div>
            )}
          </GlassCard>
        </div>

        {/* Center & Right: Workspace & Logs */}
        <div className="lg:col-span-2 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <GlassCard title="Arbeitsmodi & Verhaltensparameter">
              <div className="space-y-4">
                {(isEditing ? editedAgent.modes : agent.modes).map(mode => (
                  <div 
                    key={mode.id}
                    onClick={() => !isEditing && setSelectedModeId(mode.id)}
                    className={`p-4 rounded-2xl border transition-all relative group ${
                      !isEditing && selectedModeId === mode.id 
                        ? 'bg-slate-900 border-slate-900 text-white shadow-xl scale-[1.02]' 
                        : 'bg-white border-slate-100 text-slate-600 hover:border-sky-200'
                    }`}
                  >
                    {isEditing ? (
                      <div className="space-y-2 pr-8">
                        <div className="flex items-center gap-2">
                           <input 
                              className="w-full font-black uppercase text-xs bg-slate-50 p-2 rounded-lg border border-slate-200 outline-none focus:ring-2 focus:ring-sky-500"
                              value={mode.label}
                              onChange={(e) => handleModeEdit(mode.id, 'label', e.target.value)}
                              placeholder="Modus Titel"
                           />
                        </div>
                        <textarea 
                          className="w-full text-[10px] font-medium bg-slate-50 p-2 rounded-lg border border-slate-200 outline-none focus:ring-2 focus:ring-sky-500 min-h-[60px] resize-none"
                          value={mode.desc}
                          onChange={(e) => handleModeEdit(mode.id, 'desc', e.target.value)}
                          placeholder="Verhaltensparameter und Beschreibung..."
                        />
                        <button 
                          onClick={(e) => { e.stopPropagation(); handleDeleteMode(mode.id); }}
                          className="absolute top-2 right-2 text-slate-300 hover:text-red-500 p-2 transition-colors"
                          title="Modus löschen"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    ) : (
                      <>
                        <div className="flex justify-between items-center mb-1">
                          <p className="text-xs font-black uppercase tracking-widest">{mode.label}</p>
                          {selectedModeId === mode.id && <Zap size={14} className="text-sky-400" />}
                        </div>
                        <p className={`text-[10px] leading-relaxed ${selectedModeId === mode.id ? 'text-slate-400' : 'text-slate-400'}`}>
                          {mode.desc}
                        </p>
                      </>
                    )}
                  </div>
                ))}
                {isEditing && (
                  <button 
                    onClick={handleAddMode}
                    className="w-full p-4 border-2 border-dashed border-slate-200 rounded-2xl text-slate-400 hover:border-sky-400 hover:text-sky-500 hover:bg-sky-50 transition-all flex items-center justify-center gap-2 group"
                  >
                    <PlusCircle size={18} className="group-hover:scale-110 transition-transform" />
                    <span className="text-xs font-black uppercase tracking-widest">Neuer Arbeitsmodus</span>
                  </button>
                )}
              </div>
            </GlassCard>

            <GlassCard 
              title="System Prompt Vorlage" 
              className="relative"
            >
              <div className="absolute top-6 right-6 flex items-center gap-2">
                 {(isEditingPrompt || isEditing) ? (
                    <button 
                      onClick={isEditingPrompt ? handleQuickSavePrompt : undefined}
                      className={`p-2 rounded-xl transition-all ${isEditing ? 'hidden' : 'bg-green-500 text-white shadow-lg hover:bg-green-600'}`}
                      title="Änderungen am Prompt speichern"
                    >
                       <Save size={14} />
                    </button>
                 ) : (
                    <button 
                      onClick={() => setIsEditingPrompt(true)}
                      className="p-2 bg-slate-100 text-slate-600 rounded-xl hover:bg-sky-500 hover:text-white transition-all shadow-sm"
                      title="Prompt bearbeiten"
                    >
                       <Code2 size={14} />
                    </button>
                 )}
              </div>

              <div className="p-5 bg-slate-900 rounded-2xl border border-slate-800 font-mono text-[10px] text-slate-300 overflow-hidden h-full min-h-[250px] shadow-inner relative mt-2">
                {(isEditing || isEditingPrompt) ? (
                  <textarea 
                    className="w-full bg-transparent border-0 outline-none resize-none h-full min-h-[200px] text-sky-400 font-mono scrollbar-hide focus:ring-0"
                    value={editedAgent.systemPromptTemplate}
                    onChange={(e) => setEditedAgent({ ...editedAgent, systemPromptTemplate: e.target.value })}
                    autoFocus={isEditingPrompt}
                  />
                ) : (
                  <div className="leading-relaxed h-full overflow-y-auto custom-scrollbar">
                    <span className="text-sky-400 font-black tracking-widest uppercase">/system_instruction</span><br/>
                    <div className="mt-4 text-slate-400 whitespace-pre-wrap">{agent.systemPromptTemplate}</div>
                  </div>
                )}
                <div className="absolute bottom-2 right-2 p-2 bg-slate-800 rounded-lg">
                  <Terminal size={12} className="text-slate-500" />
                </div>
              </div>
            </GlassCard>
          </div>

          {/* AI Log Explorer - Searchable/Filterable */}
          <GlassCard title="KI Log-Explorer & Audit Trail" className="overflow-hidden">
            <div className="flex flex-col md:flex-row gap-4 mb-6">
              <div className="relative flex-1">
                <input 
                  type="text" 
                  placeholder="Historie durchsuchen (Aktion, Datum, Resultat)..." 
                  className="w-full pl-12 pr-4 py-3 bg-slate-50 border-0 rounded-2xl focus:ring-2 focus:ring-sky-500 outline-none font-medium text-sm transition-all"
                  value={logSearch}
                  onChange={(e) => setLogSearch(e.target.value)}
                />
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                  <Search size={18} />
                </span>
                {logSearch && (
                  <button onClick={() => setLogSearch('')} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                    <X size={16} />
                  </button>
                )}
              </div>
              <div className="flex items-center gap-2 px-4 py-2 bg-slate-50 rounded-2xl text-slate-400">
                 <ListFilter size={16} />
                 <span className="text-[10px] font-black uppercase tracking-widest">Filter: Alle</span>
              </div>
            </div>

            <div className="bg-slate-900 rounded-[2.5rem] p-8 shadow-2xl border border-slate-800">
               <div className="h-96 overflow-y-auto custom-scrollbar pr-4 space-y-4 font-mono text-[11px]">
                  {filteredLogs.length > 0 ? filteredLogs.map((log, i) => (
                    <div key={i} className="flex gap-4 p-4 bg-white/5 rounded-2xl border border-white/5 hover:bg-white/10 transition-all group animate-in slide-in-from-bottom-2 duration-300">
                       <div className="flex-1">
                          <div className="flex justify-between items-start mb-2">
                             <div className="flex items-center gap-2">
                                <div className="w-2 h-2 rounded-full bg-green-500 agent-pulse"></div>
                                <span className="text-green-400 font-black tracking-widest uppercase text-[9px]">AGENT_STREAMS_SUCCESS</span>
                             </div>
                             <span className="text-slate-500 text-[9px] font-bold">{new Date(Date.now() - i * 3600000).toLocaleString('de-CH', { hour: '2-digit', minute: '2-digit', second: '2-digit', day: '2-digit', month: '2-digit' })}</span>
                          </div>
                          <p className="text-slate-300 leading-relaxed pl-4 border-l border-slate-700/50">{log}</p>
                       </div>
                    </div>
                  )) : (
                    <div className="h-full flex flex-col items-center justify-center text-slate-600 italic">
                       <Activity size={48} className="mb-4 opacity-10" />
                       <p className="text-xs font-black uppercase tracking-[0.2em]">Keine übereinstimmenden Einträge im Audit-Trail</p>
                    </div>
                  )}
               </div>
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
};

export default AgentDetailView;
