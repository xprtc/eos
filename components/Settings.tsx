
import React, { useState } from 'react';
import { 
  User, Building, Users, Globe, Key, Moon, Sun, 
  Save, Plus, Trash2, Mail, Shield, CheckCircle2, 
  Zap, Github, Slack, Cloud, Smartphone,
  Calendar, Mic, MessageSquare, Terminal, Server, Phone
} from 'lucide-react';
import GlassCard from './GlassCard';
import { MOCK_EMPLOYEES } from '../constants';
import { UserRole, Employee } from '../types';

const Settings: React.FC = () => {
  const [activeSection, setActiveSection] = useState<'profile' | 'company' | 'team' | 'integrations' | 'api' | 'appearance'>('profile');
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [team, setTeam] = useState<Employee[]>(MOCK_EMPLOYEES);

  const handleAddMember = () => {
    const newMember: Employee = {
      id: `e${Date.now()}`,
      name: 'Neuer Mitarbeiter',
      email: 'neu@expertico.ch',
      role: UserRole.EMPLOYEE,
      avatar: `https://i.pravatar.cc/150?u=${Date.now()}`,
      isOnline: false
    };
    setTeam([...team, newMember]);
  };

  const removeMember = (id: string) => {
    setTeam(team.filter(m => m.id !== id));
  };

  const tabs = [
    { id: 'profile', label: 'Mein Profil', icon: <User size={16} /> },
    { id: 'company', label: 'Firma', icon: <Building size={16} /> },
    { id: 'team', label: 'Team & Rechte', icon: <Users size={16} /> },
    { id: 'integrations', label: 'Integrationen', icon: <Zap size={16} /> },
    { id: 'api', label: 'API & Keys', icon: <Key size={16} /> },
    { id: 'appearance', label: 'Darstellung', icon: <Moon size={16} /> }
  ];

  return (
    <div className="space-y-8 fade-in h-full select-none pb-20">
      <header className="flex flex-col gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight leading-none uppercase">Einstellungen</h1>
          <p className="text-sm text-slate-500 font-medium italic mt-2">Expertico OS Administration & Konfiguration.</p>
        </div>

        {/* Horizontal Navigation */}
        <div className="flex flex-wrap gap-2 bg-white/50 p-2 rounded-2xl border border-white backdrop-blur shadow-sm overflow-x-auto">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveSection(tab.id as any)}
              className={`flex items-center gap-3 px-6 py-3 rounded-xl transition-all font-black text-[10px] uppercase tracking-widest whitespace-nowrap ${
                activeSection === tab.id 
                  ? 'bg-slate-900 text-white shadow-xl shadow-slate-200' 
                  : 'text-slate-500 hover:bg-white border border-transparent'
              }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>
      </header>

      <div className="min-h-[600px]">
        <GlassCard className="h-full p-10 bg-white shadow-2xl border-slate-100 rounded-[3rem]">
          {activeSection === 'profile' && (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <div className="flex items-center gap-8 mb-10">
                <div className="w-24 h-24 rounded-[2rem] bg-slate-100 border-4 border-white shadow-xl overflow-hidden relative group cursor-pointer">
                  <img src="https://i.pravatar.cc/150?u=saby_admin" className="w-full h-full object-cover" alt="Profile" />
                  <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                    <Plus className="text-white" />
                  </div>
                </div>
                <div>
                  <h2 className="text-xl font-black text-slate-900 uppercase">Saby</h2>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">System Administrator • expertico.ch</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-[9px] font-black uppercase text-slate-400 tracking-widest ml-4">Vorname</label>
                  <input className="w-full bg-slate-50 border border-slate-100 focus:border-sky-400 focus:ring-4 focus:ring-sky-50 rounded-2xl px-6 py-4 outline-none font-bold text-sm transition-all" defaultValue="Saby" />
                </div>
                <div className="space-y-2">
                  <label className="text-[9px] font-black uppercase text-slate-400 tracking-widest ml-4">Nachname</label>
                  <input className="w-full bg-slate-50 border border-slate-100 focus:border-sky-400 focus:ring-4 focus:ring-sky-50 rounded-2xl px-6 py-4 outline-none font-bold text-sm transition-all" defaultValue="R." />
                </div>
                <div className="space-y-2">
                  <label className="text-[9px] font-black uppercase text-slate-400 tracking-widest ml-4">E-Mail</label>
                  <input className="w-full bg-slate-50 border border-slate-100 focus:border-sky-400 focus:ring-4 focus:ring-sky-50 rounded-2xl px-6 py-4 outline-none font-bold text-sm transition-all" defaultValue="sr@expertico.ch" />
                </div>
              </div>
              <button className="px-10 py-5 bg-slate-900 text-white rounded-2xl font-black text-[10px] uppercase tracking-widest flex items-center gap-3 shadow-2xl shadow-slate-200 hover:bg-slate-800 transition-all mt-6">
                <Save size={18} /> Profil speichern
              </button>
            </div>
          )}

          {activeSection === 'company' && (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <h2 className="text-xl font-black text-slate-900 uppercase mb-8">Firmenprofil</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-[9px] font-black uppercase text-slate-400 tracking-widest ml-4">Firmenname</label>
                  <input className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 outline-none font-bold text-sm" defaultValue="Expertico Digital Solutions" />
                </div>
                <div className="space-y-2">
                  <label className="text-[9px] font-black uppercase text-slate-400 tracking-widest ml-4">Website</label>
                  <input className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 outline-none font-bold text-sm" defaultValue="www.expertico.ch" />
                </div>
                <div className="space-y-2">
                  <label className="text-[9px] font-black uppercase text-slate-400 tracking-widest ml-4">UID / MWST Nummer</label>
                  <input className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 outline-none font-bold text-sm" defaultValue="CHE-123.456.789" />
                </div>
              </div>
              <button className="px-10 py-5 bg-slate-900 text-white rounded-2xl font-black text-[10px] uppercase tracking-widest flex items-center gap-3 shadow-2xl hover:bg-slate-800 transition-all">
                <Save size={18} /> Änderungen sichern
              </button>
            </div>
          )}

          {activeSection === 'team' && (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-xl font-black text-slate-900 uppercase">Team & Rechte</h2>
                <button onClick={handleAddMember} className="flex items-center gap-2 px-6 py-3 bg-sky-500 text-white rounded-xl font-black text-[10px] uppercase tracking-widest shadow-lg hover:bg-sky-600 transition-all">
                  <Plus size={16} /> Mitglied einladen
                </button>
              </div>

              <div className="space-y-4">
                {team.map(member => (
                  <div key={member.id} className="flex items-center justify-between p-6 bg-slate-50 rounded-[2.5rem] border border-slate-100 hover:bg-white hover:shadow-xl transition-all group">
                    <div className="flex items-center gap-5">
                      <div className="w-14 h-14 rounded-2xl overflow-hidden shadow-sm">
                        <img src={member.avatar} alt={member.name} className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <p className="text-sm font-black text-slate-900 tracking-tight">{member.name}</p>
                        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{member.email}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <select 
                        className="bg-white border-slate-100 border text-[10px] font-black uppercase px-6 py-3 rounded-xl outline-none shadow-sm cursor-pointer"
                        value={member.role}
                        onChange={(e) => {
                           const newTeam = team.map(m => m.id === member.id ? {...m, role: e.target.value as UserRole} : m);
                           setTeam(newTeam);
                        }}
                      >
                        <option value={UserRole.ADMIN}>{UserRole.ADMIN}</option>
                        <option value={UserRole.EMPLOYEE}>{UserRole.EMPLOYEE}</option>
                      </select>
                      <button 
                        onClick={() => removeMember(member.id)}
                        className="p-4 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-2xl transition-all"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeSection === 'integrations' && (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <h2 className="text-xl font-black text-slate-900 uppercase mb-8">System Integrationen</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  { id: 'n8n', name: 'n8n Workflows', icon: <Server className="text-orange-600" />, desc: 'Node-based Automation Engine' },
                  { id: 'vapi', name: 'Vapi AI Voice', icon: <Phone className="text-fuchsia-500" />, desc: 'Autonome KI-Telefonie & VoIP' },
                  { id: 'twilio', name: 'Twilio Cloud', icon: <Smartphone className="text-red-600" />, desc: 'SMS & WhatsApp API Hub' },
                  { id: 'resend', name: 'Resend Email', icon: <Mail className="text-slate-900" />, desc: 'Moderne Transaktions-E-Mails' },
                  { id: 'gmail', name: 'Gmail Business', icon: <Mail className="text-red-500" />, desc: 'E-Mail Korrespondenz Hub' },
                  { id: 'calendar', name: 'Google Calendar', icon: <Calendar className="text-sky-500" />, desc: 'Scheduling & Sync' },
                  { id: '11labs', name: '11 labs', icon: <Mic className="text-fuchsia-600" />, desc: 'KI-Sprachsynthese Voice' },
                  { id: 'slack', name: 'Slack HQ', icon: <Slack className="text-fuchsia-500" />, desc: 'Agent Alerts' }
                ].map(integration => (
                  <div key={integration.id} className="p-6 bg-slate-50 rounded-[2.5rem] border border-slate-100 flex flex-col gap-4 group hover:border-sky-300 hover:bg-white hover:shadow-2xl transition-all">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-white rounded-2xl shadow-sm flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                        {integration.icon}
                      </div>
                      <div>
                        <p className="text-sm font-black text-slate-900">{integration.name}</p>
                        <p className="text-[8px] text-slate-400 font-bold uppercase tracking-widest mt-1">{integration.desc}</p>
                      </div>
                    </div>
                    <button className="w-full py-3 bg-white rounded-xl text-[9px] font-black uppercase border border-slate-200 hover:bg-slate-900 hover:text-white transition-all shadow-sm">
                      Configure
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeSection === 'api' && (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <h2 className="text-xl font-black text-slate-900 uppercase mb-8">API & Infrastructure Credentials</h2>
              <div className="grid grid-cols-1 gap-6">
                {/* Infrastructure Group */}
                <div className="p-8 bg-slate-900 rounded-[3rem] text-white shadow-2xl relative overflow-hidden">
                  <div className="flex items-center gap-4 mb-8">
                    <Terminal size={20} className="text-sky-400" />
                    <span className="text-[10px] font-black uppercase tracking-widest text-sky-400">Core Workflow Engine (n8n)</span>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                       <label className="text-[8px] font-black text-slate-500 uppercase tracking-widest ml-1">n8n Host URL</label>
                       <input className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 font-mono text-xs outline-none text-sky-200" defaultValue="https://n8n.expertico.ch" />
                    </div>
                    <div className="space-y-2">
                       <label className="text-[8px] font-black text-slate-500 uppercase tracking-widest ml-1">n8n API Key</label>
                       <input className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 font-mono text-xs outline-none text-sky-200" type="password" defaultValue="n8n_api_key_************" />
                    </div>
                  </div>
                </div>

                {/* Communication Group */}
                <div className="p-8 bg-white border border-slate-100 rounded-[3rem] shadow-xl">
                   <div className="flex items-center gap-4 mb-8">
                      <Smartphone size={20} className="text-red-500" />
                      <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Communication Stack (Twilio & Resend)</span>
                   </div>
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                         <div className="space-y-1.5">
                            <label className="text-[8px] font-black text-slate-400 uppercase tracking-widest ml-1">Twilio Account SID</label>
                            <input className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 font-mono text-xs outline-none" defaultValue="AC****************" />
                         </div>
                         <div className="space-y-1.5">
                            <label className="text-[8px] font-black text-slate-400 uppercase tracking-widest ml-1">Twilio Auth Token</label>
                            <input className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 font-mono text-xs outline-none" type="password" defaultValue="****************" />
                         </div>
                      </div>
                      <div className="space-y-4">
                         <div className="space-y-1.5">
                            <label className="text-[8px] font-black text-slate-400 uppercase tracking-widest ml-1">Resend API Key</label>
                            <input className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 font-mono text-xs outline-none" type="password" defaultValue="re_****************" />
                         </div>
                         <div className="space-y-1.5">
                            <label className="text-[8px] font-black text-slate-400 uppercase tracking-widest ml-1">Vapi Public Key</label>
                            <input className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 font-mono text-xs outline-none" defaultValue="vapi-****************" />
                         </div>
                      </div>
                   </div>
                </div>

                {/* AI Group */}
                <div className="p-8 bg-slate-50 border border-slate-100 rounded-[3rem] shadow-sm">
                   <div className="flex items-center gap-4 mb-6">
                      <Zap size={20} className="text-sky-500" />
                      <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Generative Engines (Gemini & ElevenLabs)</span>
                   </div>
                   <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                         <label className="text-[8px] font-black text-slate-400 uppercase tracking-widest ml-1">ElevenLabs API Key</label>
                         <input className="w-full bg-white border border-slate-100 rounded-xl px-4 py-3 font-mono text-xs outline-none" type="password" defaultValue="****************" />
                      </div>
                      <div className="space-y-1.5">
                         <label className="text-[8px] font-black text-slate-400 uppercase tracking-widest ml-1">Gemini Pro API Key</label>
                         <input className="w-full bg-white border border-slate-100 rounded-xl px-4 py-3 font-mono text-xs outline-none" type="password" defaultValue="****************" />
                      </div>
                   </div>
                </div>
              </div>
            </div>
          )}

          {activeSection === 'appearance' && (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <h2 className="text-xl font-black text-slate-900 uppercase mb-8">System-Darstellung</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <button 
                  onClick={() => setIsDarkMode(false)}
                  className={`p-12 rounded-[3.5rem] border-4 transition-all flex flex-col items-center gap-6 ${!isDarkMode ? 'border-sky-500 bg-white shadow-2xl scale-[1.02]' : 'border-slate-100 bg-slate-50'}`}
                >
                  <div className="w-20 h-20 rounded-[2.5rem] bg-sky-50 flex items-center justify-center text-sky-500 text-4xl shadow-inner">
                    <Sun size={32} />
                  </div>
                  <span className="text-xs font-black uppercase tracking-[0.2em] text-slate-900">Expertico Light</span>
                </button>
                <button 
                  onClick={() => setIsDarkMode(true)}
                  className={`p-12 rounded-[3.5rem] border-4 transition-all flex flex-col items-center gap-6 ${isDarkMode ? 'border-sky-500 bg-slate-900 shadow-2xl scale-[1.02]' : 'border-slate-100 bg-slate-50'}`}
                >
                  <div className="w-20 h-20 rounded-[2.5rem] bg-slate-800 flex items-center justify-center text-sky-400 text-4xl shadow-inner border border-white/5">
                    <Moon size={32} />
                  </div>
                  <span className={`text-xs font-black uppercase tracking-[0.2em] ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Modern Dark</span>
                </button>
              </div>
            </div>
          )}
        </GlassCard>
      </div>
    </div>
  );
};

export default Settings;
