
import React, { useState } from 'react';
import { 
  ArrowLeft, CheckCircle2, Bot, ArrowRight, Sparkles, Globe, X, Plus, 
  Mail, MessageSquare, Phone, Calendar as CalendarIcon, Database, Filter, Zap, Layout, Loader2, Save,
  CheckCircle, Clock, MoreVertical, User as UserIcon, Building, MapPin, ExternalLink, Paperclip, Upload,
  FileText, Receipt, Package, Star, Share2, Download
} from 'lucide-react';
import GlassCard from './GlassCard';
import { Client, Project, JourneyStage, TaskStatus, Priority } from '../types';
import { MOCK_PROJECTS, MOCK_AGENTS } from '../constants';

interface DetailViewProps {
  type: 'client' | 'project';
  data: Client | Project;
  onBack: () => void;
  onNavigateToProject?: (projectId: string) => void;
}

const DetailView: React.FC<DetailViewProps> = ({ type, data, onBack, onNavigateToProject }) => {
  const [activeStage, setActiveStage] = useState<JourneyStage>(
    type === 'client' ? (data as Client).journeyStage : JourneyStage.KONTAKT
  );
  
  const [localClientData, setLocalClientData] = useState<Client | null>(type === 'client' ? data as Client : null);
  const [aiActionStatus, setAiActionStatus] = useState<string | null>(null);

  const handleUpdateStageData = (stage: JourneyStage, text: string) => {
    if (!localClientData) return;
    setLocalClientData({
      ...localClientData,
      stageData: {
        ...localClientData.stageData,
        [stage]: text
      }
    });
  };

  const triggerAIAction = (actionName: string) => {
    setAiActionStatus(actionName);
    setTimeout(() => {
      setAiActionStatus(null);
      alert(`KI-Agent hat die Aktion "${actionName}" erfolgreich abgeschlossen.`);
    }, 2000);
  };

  if (type === 'project') {
    const project = data as Project;
    return (
      <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20">
        <div className="flex items-center justify-between bg-white/50 p-6 rounded-[2.5rem] backdrop-blur-md border border-white shadow-sm">
          <div className="flex items-center gap-5">
            <button onClick={onBack} className="p-4 bg-slate-100 text-slate-600 rounded-2xl hover:bg-sky-500 hover:text-white transition-all shadow-sm">
              <ArrowLeft size={24} />
            </button>
            <div>
              <h1 className="text-3xl font-black text-slate-900 tracking-tight leading-none">{project.title}</h1>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-2">{project.clientName} • ID: {project.id}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
             <div className="px-4 py-2 bg-sky-50 rounded-xl">
                <p className="text-[10px] font-black text-sky-600 uppercase">Fortschritt</p>
                <p className="text-xl font-black text-sky-700">{project.progress}%</p>
             </div>
             <button className="px-6 py-3 bg-slate-900 text-white font-black rounded-xl text-[10px] uppercase tracking-widest hover:bg-slate-800 transition shadow-lg">
                Projekt abschliessen
             </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
           <div className="lg:col-span-2 space-y-6">
              <div className="flex items-center justify-between px-4">
                 <h3 className="text-[10px] font-black uppercase text-slate-400 tracking-[0.2em]">Aufgaben & Meilensteine</h3>
                 <button className="flex items-center gap-2 text-[10px] font-black uppercase text-sky-500 hover:text-sky-600">
                    <Plus size={14} /> Neue Aufgabe
                 </button>
              </div>
              
              <div className="bg-white border border-slate-100 rounded-[2.5rem] overflow-hidden shadow-sm">
                 <div className="divide-y divide-slate-50">
                    {(project.tasks || []).length > 0 ? project.tasks.map(task => (
                      <div key={task.id} className="p-6 flex items-center gap-6 group hover:bg-slate-50 transition-colors">
                         <button className="w-8 h-8 rounded-full border-2 border-slate-200 flex items-center justify-center group-hover:border-sky-500 transition-colors">
                            {task.status === TaskStatus.COMPLETED && <CheckCircle size={18} className="text-green-500" />}
                         </button>
                         <div className="flex-1">
                            <h4 className={`text-sm font-black text-slate-800 ${task.status === TaskStatus.COMPLETED ? 'line-through opacity-40' : ''}`}>{task.title}</h4>
                            <div className="flex gap-4 mt-1">
                               <span className="text-[9px] font-black text-slate-400 uppercase flex items-center gap-1"><UserIcon size={10} /> {task.assignee}</span>
                               <span className="text-[9px] font-black text-slate-400 uppercase flex items-center gap-1"><Clock size={10} /> {task.dueDate}</span>
                               <span className={`text-[8px] font-black uppercase px-2 py-0.5 rounded border ${
                                 task.priority === Priority.CRITICAL ? 'bg-red-50 text-red-600 border-red-100' :
                                 task.priority === Priority.HIGH ? 'bg-orange-50 text-orange-600 border-orange-100' : 'bg-sky-50 text-sky-600 border-sky-100'
                               }`}>{task.priority}</span>
                            </div>
                         </div>
                         <button className="p-2 text-slate-300 hover:text-sky-500"><MoreVertical size={18} /></button>
                      </div>
                    )) : (
                      <div className="p-20 text-center text-slate-300 flex flex-col items-center">
                         <CheckCircle2 size={40} className="mb-4 opacity-20" />
                         <p className="text-xs font-black uppercase">Keine Aufgaben erfasst</p>
                      </div>
                    )}
                 </div>
              </div>
           </div>

           <div className="space-y-6">
              <GlassCard title="Services & Tech">
                 <div className="space-y-3">
                    {project.services.map((s, i) => (
                      <div key={i} className="p-4 bg-slate-50 rounded-2xl border border-slate-100 flex items-center justify-between">
                         <div>
                            <p className="text-[10px] font-black text-slate-400 uppercase">{s.type}</p>
                            <p className="text-xs font-black text-slate-800">{s.name}</p>
                         </div>
                         <span className="text-[9px] font-black text-green-600 uppercase bg-green-50 px-2 py-1 rounded">{s.status}</span>
                      </div>
                    ))}
                 </div>
              </GlassCard>

              <div className="bg-slate-900 rounded-[2.5rem] p-8 text-white shadow-2xl relative overflow-hidden">
                 <div className="absolute right-0 top-0 w-24 h-24 bg-white/5 rounded-bl-[4rem]"></div>
                 <div className="flex items-center gap-3 mb-6">
                    <Bot size={20} className="text-sky-400" />
                    <span className="text-[10px] font-black uppercase tracking-[0.3em] text-sky-400">Autonome Projekt-KI</span>
                 </div>
                 <p className="text-xs font-medium text-slate-400 italic leading-relaxed mb-6">"KI-Matteo veggie diesen Sprint. Nächster Meilenstein: Deployment am 15.06."</p>
                 <button className="w-full py-3 bg-white/10 hover:bg-white/20 rounded-xl text-[9px] font-black uppercase tracking-widest flex items-center justify-center gap-2 transition-all">
                    Bericht generieren
                 </button>
              </div>
           </div>
        </div>
      </div>
    );
  }

  if (type === 'client' && localClientData) {
    const client = localClientData;
    return (
      <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20">
        
        {/* Origin Badge - At the very top */}
        <div className="flex justify-start">
           <div className="px-4 py-2 bg-orange-100 border border-orange-200 rounded-full flex items-center gap-2 shadow-sm">
              <Star size={14} className="text-orange-600 fill-orange-600" />
              <span className="text-[10px] font-black uppercase tracking-widest text-orange-700">Herkunft: Empfehlung (IT Consulting Partner)</span>
           </div>
        </div>

        {/* 1. Header Section with Basic Data Grid */}
        <div className="bg-white/50 p-10 rounded-[3rem] backdrop-blur-md border border-white shadow-2xl space-y-10">
           <div className="flex items-center justify-between border-b border-slate-100 pb-6">
              <div className="flex items-center gap-5">
                <button onClick={onBack} className="p-4 bg-white text-slate-600 rounded-2xl hover:bg-slate-900 hover:text-white transition-all shadow-md">
                  <ArrowLeft size={24} />
                </button>
                <h1 className="text-4xl font-black text-slate-900 tracking-tighter uppercase">{client.companyName || 'Privatperson'}</h1>
              </div>
              <div className="flex gap-3">
                 <button className="p-4 bg-sky-50 text-sky-500 rounded-2xl hover:bg-sky-500 hover:text-white transition-all"><Phone size={20} /></button>
                 <button className="p-4 bg-sky-50 text-sky-500 rounded-2xl hover:bg-sky-500 hover:text-white transition-all"><Mail size={20} /></button>
                 <button className="p-4 bg-sky-50 text-sky-500 rounded-2xl hover:bg-sky-500 hover:text-white transition-all"><MessageSquare size={20} /></button>
              </div>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
              {/* Company Details */}
              <div className="space-y-6">
                 <div className="flex items-center gap-2 text-slate-400">
                    <Building size={16} />
                    <span className="text-[10px] font-black uppercase tracking-widest">Unternehmensdaten</span>
                 </div>
                 <div className="space-y-4">
                    <div className="p-4 bg-white/40 rounded-2xl border border-white">
                       <p className="text-[8px] font-black uppercase text-slate-400 mb-1">Strasse / Nr.</p>
                       <p className="text-sm font-bold text-slate-800">{client.address?.street} {client.address?.number || '12'}</p>
                    </div>
                    <div className="p-4 bg-white/40 rounded-2xl border border-white">
                       <p className="text-[8px] font-black uppercase text-slate-400 mb-1">PLZ / Ort</p>
                       <p className="text-sm font-bold text-slate-800">{client.address?.zip} {client.city}</p>
                    </div>
                    <div className="p-4 bg-white/40 rounded-2xl border border-white">
                       <p className="text-[8px] font-black uppercase text-slate-400 mb-1">Webseite</p>
                       <a href="https://expertico.ch" className="text-sm font-bold text-sky-500 flex items-center gap-1">www.expertico.ch <ExternalLink size={12} /></a>
                    </div>
                 </div>
              </div>

              {/* Contact Person */}
              <div className="space-y-6">
                 <div className="flex items-center gap-2 text-slate-400">
                    <UserIcon size={16} />
                    <span className="text-[10px] font-black uppercase tracking-widest">Kontaktperson</span>
                 </div>
                 <div className="space-y-4">
                    <div className="p-4 bg-white/40 rounded-2xl border border-white">
                       <p className="text-[8px] font-black uppercase text-slate-400 mb-1">Name / Position</p>
                       <p className="text-sm font-bold text-slate-800">{client.firstName} {client.lastName} <span className="text-[10px] text-slate-400 font-medium tracking-normal ml-2">(Geschäftsführer)</span></p>
                    </div>
                    <div className="p-4 bg-white/40 rounded-2xl border border-white">
                       <p className="text-[8px] font-black uppercase text-slate-400 mb-1">Direkt-Kontakt</p>
                       <p className="text-sm font-bold text-slate-800">{client.phone}</p>
                       <p className="text-[10px] font-bold text-slate-400 mt-1">{client.email}</p>
                    </div>
                    <div className="p-4 bg-sky-900 rounded-2xl border border-sky-800 shadow-xl">
                       <p className="text-[8px] font-black uppercase text-sky-400 mb-1">Segmentierung</p>
                       <div className="flex gap-2 mt-2">
                          <span className="px-3 py-1 bg-sky-500/20 border border-sky-500/30 text-sky-400 text-[9px] font-black uppercase rounded-lg">KMU-Firma</span>
                          <span className="px-3 py-1 bg-sky-500/20 border border-sky-500/30 text-sky-400 text-[9px] font-black uppercase rounded-lg">B2B</span>
                       </div>
                    </div>
                 </div>
              </div>

              {/* Quick Links & Assets */}
              <div className="space-y-6">
                 <div className="flex items-center gap-2 text-slate-400">
                    <Zap size={16} />
                    <span className="text-[10px] font-black uppercase tracking-widest">Funktionen & Dokumente</span>
                 </div>
                 <div className="grid grid-cols-2 gap-3">
                    <button className="p-5 bg-white rounded-3xl border border-slate-100 flex flex-col items-center gap-2 hover:bg-slate-900 hover:text-white transition-all shadow-sm group">
                       <FileText size={20} className="text-sky-500 group-hover:text-sky-400" />
                       <span className="text-[8px] font-black uppercase">Content</span>
                    </button>
                    <button className="p-5 bg-white rounded-3xl border border-slate-100 flex flex-col items-center gap-2 hover:bg-slate-900 hover:text-white transition-all shadow-sm group">
                       <Receipt size={20} className="text-emerald-500 group-hover:text-emerald-400" />
                       <span className="text-[8px] font-black uppercase">Faktura</span>
                    </button>
                    <button className="p-5 bg-white rounded-3xl border border-slate-100 flex flex-col items-center gap-2 hover:bg-slate-900 hover:text-white transition-all shadow-sm group">
                       <Package size={20} className="text-orange-500 group-hover:text-orange-400" />
                       <span className="text-[8px] font-black uppercase">Produkte</span>
                    </button>
                    <button className="p-5 bg-white rounded-3xl border border-slate-100 flex flex-col items-center gap-2 hover:bg-slate-900 hover:text-white transition-all shadow-sm group">
                       <Share2 size={20} className="text-fuchsia-500 group-hover:text-fuchsia-400" />
                       <span className="text-[8px] font-black uppercase">Affiliate</span>
                    </button>
                 </div>
                 
                 {/* File Upload Area */}
                 <div className="p-6 border-2 border-dashed border-slate-200 rounded-[2rem] flex flex-col items-center gap-3 hover:border-sky-300 hover:bg-sky-50 transition-all cursor-pointer group">
                    <Upload size={24} className="text-slate-300 group-hover:text-sky-500" />
                    <span className="text-[9px] font-black uppercase text-slate-400 group-hover:text-sky-600">Dateien hier hochladen</span>
                 </div>
              </div>
           </div>
        </div>

        {/* 2. Journey & Stage Data Navigator */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
           <div className="lg:col-span-1 space-y-4">
              <h3 className="px-4 text-[10px] font-black uppercase text-slate-400 tracking-[0.2em]">Journal Navigator</h3>
              {Object.values(JourneyStage).map(stage => (
                <button
                  key={stage}
                  onClick={() => setActiveStage(stage)}
                  className={`w-full p-6 rounded-[2rem] border transition-all flex items-center justify-between text-left group ${activeStage === stage ? 'bg-slate-900 border-slate-900 text-white shadow-2xl scale-[1.02]' : 'bg-white border-slate-100 text-slate-500 hover:border-sky-200'}`}
                >
                   <div className="flex flex-col">
                      <span className="text-[8px] font-bold text-slate-400 group-hover:text-sky-400 uppercase tracking-[0.2em] mb-1">Status Phase</span>
                      <span className="text-xs font-black uppercase tracking-widest">{stage}</span>
                   </div>
                   {client.stageData[stage] ? <CheckCircle2 size={20} className="text-green-500" /> : <ArrowRight size={16} className="opacity-0 group-hover:opacity-100 transition-opacity" />}
                </button>
              ))}
           </div>

           <div className="lg:col-span-3 space-y-8">
              <GlassCard title={`Journal & Strategie: ${activeStage}`} className="min-h-[400px] border-sky-100 shadow-2xl rounded-[3rem] p-10 bg-white">
                <div className="flex items-center gap-3 mb-6 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                   <Bot size={20} className="text-sky-500" />
                   <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 italic">KI-Advisor: Saby analysiert diese Phase...</p>
                </div>
                <textarea 
                  className="w-full h-64 bg-slate-50 rounded-3xl outline-none p-10 text-sm text-slate-600 leading-relaxed font-medium italic border border-slate-100 focus:bg-white focus:border-sky-200 transition-all shadow-inner"
                  placeholder={`Strategische Details und Journal-Einträge für ${activeStage}...`}
                  value={client.stageData[activeStage] || ""}
                  onChange={(e) => handleUpdateStageData(activeStage, e.target.value)}
                />
                <div className="flex items-center justify-between mt-8">
                  <div className="flex gap-2">
                     <span className="px-4 py-2 bg-slate-100 rounded-xl text-[9px] font-black uppercase text-slate-400 flex items-center gap-2"><Paperclip size={12} /> Anhänge (2)</span>
                  </div>
                  <button className="px-8 py-3 bg-slate-900 text-white rounded-2xl font-black text-[10px] uppercase tracking-widest flex items-center gap-3 hover:bg-slate-800 transition-all shadow-xl">
                    <Save size={16} /> Journal speichern
                  </button>
                </div>
              </GlassCard>

              {/* Enhanced Data / AI Actions Area */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <GlassCard title="KI Intelligence Audit">
                   <div className="space-y-4">
                      <button onClick={() => triggerAIAction('Anreichern')} className="w-full flex items-center justify-between p-6 bg-slate-50 rounded-3xl group hover:bg-sky-500 transition-all border border-slate-100">
                         <div className="flex items-center gap-4">
                            <Sparkles size={24} className="text-sky-500 group-hover:text-white" />
                            <div className="text-left">
                               <p className="text-xs font-black uppercase tracking-widest group-hover:text-white">Profile anreichern</p>
                               <p className="text-[9px] text-slate-400 group-hover:text-sky-100 uppercase mt-1">Saby durchsucht das Web</p>
                            </div>
                         </div>
                         <ArrowRight size={20} className="text-slate-300 group-hover:text-white" />
                      </button>
                   </div>
                </GlassCard>
                <GlassCard title="Dokument-Management">
                   <div className="space-y-3">
                      <div className="p-4 bg-slate-50 rounded-2xl flex items-center justify-between border border-slate-100 hover:bg-white transition-colors">
                         <div className="flex items-center gap-3">
                            <FileText size={18} className="text-sky-500" />
                            <span className="text-[10px] font-black uppercase">Offerte_v1.pdf</span>
                         </div>
                         <Download size={14} className="text-slate-300" />
                      </div>
                      <div className="p-4 bg-slate-50 rounded-2xl flex items-center justify-between border border-slate-100 hover:bg-white transition-colors">
                         <div className="flex items-center gap-3">
                            <Receipt size={18} className="text-emerald-500" />
                            <span className="text-[10px] font-black uppercase">Handelsregister.pdf</span>
                         </div>
                         <Download size={14} className="text-slate-300" />
                      </div>
                   </div>
                </GlassCard>
              </div>
           </div>
        </div>
      </div>
    );
  }

  return null;
};

export default DetailView;
