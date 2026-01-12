
import React, { useState } from 'react';
import { 
  MessageSquare, Smartphone, Send, Phone, Video, Search, 
  MoreVertical, CheckCheck, Eye, MousePointer2, Zap,
  Instagram, Facebook, Linkedin, Mail, Twitter,
  MessageCircle, MoreHorizontal, Filter, Loader2, Bot, Sparkles,
  Link as LinkIcon, AlertCircle
} from 'lucide-react';
import GlassCard from './GlassCard';

interface Message {
  id: string;
  sender: string;
  text: string;
  timestamp: string;
  channel: 'whatsapp' | 'sms' | 'email' | 'linkedin' | 'instagram' | 'telegram';
  status: 'sent' | 'delivered' | 'read';
  intelligence?: {
    opened?: boolean;
    clicked?: boolean;
    lastAction?: string;
  };
}

const CHANNELS = [
  { id: 'whatsapp', icon: <MessageCircle size={18} />, color: 'bg-green-500', label: 'WhatsApp' },
  { id: 'email', icon: <Mail size={18} />, color: 'bg-red-500', label: 'E-Mail' },
  { id: 'sms', icon: <Smartphone size={18} />, color: 'bg-sky-500', label: 'SMS' },
  { id: 'linkedin', icon: <Linkedin size={18} />, color: 'bg-blue-700', label: 'LinkedIn' },
  { id: 'telegram', icon: <Send size={18} />, color: 'bg-sky-400', label: 'Telegram' },
  { id: 'instagram', icon: <Instagram size={18} />, color: 'bg-pink-600', label: 'Instagram' },
];

const MOCK_MESSAGES: Message[] = [
  { 
    id: 'm1', 
    sender: 'Edin Rastoder', 
    text: 'Habe die Offerte erhalten, sieht gut aus. Können wir morgen kurz telefonieren?', 
    timestamp: '10:45', 
    channel: 'whatsapp', 
    status: 'read',
    intelligence: { opened: true, clicked: true, lastAction: 'Link geklickt vor 2m' }
  },
  { 
    id: 'm2', 
    sender: 'Sarah Müller', 
    text: 'Wann startet das neue Projekt "AI-Deep" genau?', 
    timestamp: '09:12', 
    channel: 'email', 
    status: 'delivered',
    intelligence: { opened: true, lastAction: 'E-Mail gelesen (3x)' }
  },
  { 
    id: 'm3', 
    sender: 'Marco Rossi', 
    text: 'Danke für das Update auf LinkedIn!', 
    timestamp: 'Gestern', 
    channel: 'linkedin', 
    status: 'read' 
  },
];

const DialogHub: React.FC = () => {
  const [selectedChannel, setSelectedChannel] = useState<string>('all');
  const [activeChat, setActiveChat] = useState<string | null>(MOCK_MESSAGES[0].id);
  const [inputText, setInputText] = useState('');

  const chat = MOCK_MESSAGES.find(m => m.id === activeChat);

  return (
    <div className="flex flex-col h-[calc(100vh-140px)] gap-6 fade-in">
      <header className="flex items-center justify-between">
         <div>
            <h1 className="text-2xl font-black text-slate-900 tracking-tight leading-none uppercase">OmniChannel Dialog-Hub</h1>
            <p className="text-sm text-slate-500 font-medium italic mt-2">Zentrale Kommunikation & Intelligence Dashboard.</p>
         </div>
         <div className="flex gap-2">
            <button className="flex items-center gap-2 px-6 py-2.5 bg-slate-900 text-white rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-xl">
               <Zap size={14} className="text-sky-400" /> Automatisierung (n8n)
            </button>
         </div>
      </header>

      <div className="flex-1 flex gap-6 overflow-hidden">
        {/* Channel & Chat List */}
        <div className="w-80 flex flex-col gap-4">
           <GlassCard className="p-4 bg-white/50 border-white shadow-sm">
              <div className="flex items-center gap-2 mb-4 bg-slate-50 rounded-xl p-2">
                 <Search size={16} className="text-slate-400" />
                 <input placeholder="Nachrichten suchen..." className="bg-transparent border-0 outline-none text-xs font-bold w-full" />
              </div>
              <div className="grid grid-cols-3 gap-2">
                 {CHANNELS.map(c => (
                   <button 
                    key={c.id} 
                    onClick={() => setSelectedChannel(c.id)}
                    className={`p-3 rounded-xl flex flex-col items-center gap-1 transition-all ${selectedChannel === c.id ? 'bg-slate-900 text-white shadow-lg' : 'bg-white hover:bg-slate-50 text-slate-400 border border-slate-100'}`}
                   >
                      {c.icon}
                      <span className="text-[7px] font-black uppercase">{c.label}</span>
                   </button>
                 ))}
              </div>
           </GlassCard>

           <GlassCard className="flex-1 p-0 overflow-hidden flex flex-col bg-white border-slate-100 shadow-2xl rounded-[2.5rem]">
              <div className="p-4 border-b border-slate-50 bg-slate-50/50 flex justify-between items-center">
                 <span className="text-[9px] font-black uppercase text-slate-400">Aktive Chats</span>
                 <Filter size={14} className="text-slate-300" />
              </div>
              <div className="flex-1 overflow-y-auto custom-scrollbar">
                 {MOCK_MESSAGES.map(m => (
                   <div 
                    key={m.id} 
                    onClick={() => setActiveChat(m.id)}
                    className={`p-5 cursor-pointer transition-all border-l-4 ${activeChat === m.id ? 'bg-sky-50/50 border-sky-500' : 'hover:bg-slate-50 border-transparent'}`}
                   >
                      <div className="flex justify-between items-start mb-1">
                         <div className="flex items-center gap-2">
                            <div className={`w-2 h-2 rounded-full ${CHANNELS.find(c => c.id === m.channel)?.color}`}></div>
                            <h3 className="text-xs font-black text-slate-800 uppercase">{m.sender}</h3>
                         </div>
                         <span className="text-[8px] font-bold text-slate-400">{m.timestamp}</span>
                      </div>
                      <p className="text-[10px] text-slate-500 line-clamp-1 italic">"{m.text}"</p>
                      {m.intelligence?.lastAction && (
                        <div className="mt-2 flex items-center gap-1">
                           <Eye size={10} className="text-sky-500" />
                           <span className="text-[7px] font-black text-sky-600 uppercase tracking-widest">{m.intelligence.lastAction}</span>
                        </div>
                      )}
                   </div>
                 ))}
              </div>
           </GlassCard>
        </div>

        {/* Chat Interface */}
        <div className="flex-1 flex flex-col gap-6 overflow-hidden">
           <GlassCard className="flex-1 p-0 overflow-hidden flex flex-col bg-white shadow-2xl rounded-[3rem] border-slate-100">
              {chat ? (
                <>
                  <div className="p-6 border-b border-slate-50 bg-white flex items-center justify-between z-10">
                     <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-400 border border-slate-50 shadow-inner">
                           {CHANNELS.find(c => c.id === chat.channel)?.icon}
                        </div>
                        <div>
                           <h2 className="text-base font-black text-slate-900 uppercase tracking-tight">{chat.sender}</h2>
                           <div className="flex items-center gap-2">
                              <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Kanal: {chat.channel}</span>
                              <div className="w-1 h-1 rounded-full bg-slate-300"></div>
                              <span className="text-[9px] font-black text-green-500 uppercase tracking-widest">Online</span>
                           </div>
                        </div>
                     </div>
                     <div className="flex gap-2">
                        <button className="p-3 bg-slate-50 rounded-xl text-slate-400 hover:text-sky-500 transition shadow-sm"><Phone size={18} /></button>
                        <button className="p-3 bg-slate-50 rounded-xl text-slate-400 hover:text-sky-500 transition shadow-sm"><Video size={18} /></button>
                        <button className="p-3 bg-slate-50 rounded-xl text-slate-400 hover:text-slate-900 transition shadow-sm"><MoreVertical size={18} /></button>
                     </div>
                  </div>

                  <div className="flex-1 overflow-y-auto p-10 space-y-8 bg-slate-50/30 custom-scrollbar">
                     <div className="flex gap-4 max-w-[80%]">
                        <div className="w-8 h-8 rounded-lg bg-white shadow-sm flex items-center justify-center text-slate-300"><Bot size={16} /></div>
                        <div className="p-5 bg-white rounded-3xl rounded-tl-none shadow-sm border border-slate-100">
                           <p className="text-xs font-medium text-slate-600 leading-relaxed italic">{chat.text}</p>
                           <p className="text-[8px] font-bold text-slate-300 mt-3 text-right">{chat.timestamp}</p>
                        </div>
                     </div>

                     <div className="flex flex-row-reverse gap-4 max-w-[80%] ml-auto">
                        <div className="w-8 h-8 rounded-lg bg-slate-900 shadow-sm flex items-center justify-center text-sky-400"><Smartphone size={16} /></div>
                        <div className="p-5 bg-slate-900 rounded-3xl rounded-tr-none shadow-xl border border-slate-800">
                           <p className="text-xs font-medium text-slate-300 leading-relaxed">Perfekt, Edin. Ich habe den Termin für morgen 10:00 Uhr eingetragen.</p>
                           <div className="flex items-center justify-end gap-1 mt-3">
                              <span className="text-[8px] font-bold text-slate-500 uppercase tracking-widest">Gelesen</span>
                              <CheckCheck size={10} className="text-sky-500" />
                           </div>
                        </div>
                     </div>

                     {/* Intelligence Event */}
                     <div className="flex justify-center">
                        <div className="px-6 py-2 bg-sky-50 border border-sky-100 rounded-full flex items-center gap-3">
                           <Sparkles size={14} className="text-sky-500" />
                           <span className="text-[9px] font-black uppercase text-sky-600 tracking-[0.2em]">Intelligence: Kunde hat Landingpage geöffnet (Standort: Zürich)</span>
                        </div>
                     </div>
                  </div>

                  <div className="p-6 bg-white border-t border-slate-50">
                     <div className="flex gap-4">
                        <div className="flex-1 relative">
                           <textarea 
                              value={inputText}
                              onChange={(e) => setInputText(e.target.value)}
                              placeholder="Antwort verfassen..." 
                              className="w-full bg-slate-50 border border-slate-100 rounded-[2rem] p-5 pr-12 text-xs font-bold outline-none focus:ring-4 focus:ring-sky-50 transition-all resize-none h-16"
                           />
                           <div className="absolute right-4 bottom-4 flex gap-2">
                              <button className="text-slate-300 hover:text-sky-500"><LinkIcon size={16} /></button>
                           </div>
                        </div>
                        <button className="w-16 h-16 bg-slate-900 text-white rounded-[2rem] flex items-center justify-center shadow-2xl hover:scale-105 transition-all">
                           <Send size={24} />
                        </button>
                     </div>
                     <div className="flex gap-4 mt-4 px-2">
                        <button className="text-[9px] font-black uppercase text-slate-400 hover:text-sky-500 flex items-center gap-1"><Bot size={12} /> KI-Korrektur</button>
                        <button className="text-[9px] font-black uppercase text-slate-400 hover:text-sky-500 flex items-center gap-1"><Zap size={12} /> Quick-Reply</button>
                     </div>
                  </div>
                </>
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-slate-300 italic p-20">
                   <MessageSquare size={64} className="mb-6 opacity-10" />
                   <p className="text-xs font-black uppercase tracking-widest">Wählen Sie einen Dialog aus</p>
                </div>
              )}
           </GlassCard>
        </div>

        {/* Intelligence Sidebar */}
        <div className="w-72 flex flex-col gap-6">
           <GlassCard title="Tracking Analytics">
              <div className="space-y-4">
                 <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                    <p className="text-[8px] font-black uppercase text-slate-400 mb-1">E-Mail Open Rate</p>
                    <div className="flex items-center justify-between">
                       <span className="text-xl font-black text-slate-800 tracking-tighter">84%</span>
                       <span className="text-[9px] font-bold text-green-500">▲ 12%</span>
                    </div>
                 </div>
                 <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                    <p className="text-[8px] font-black uppercase text-slate-400 mb-1">Link Clicks</p>
                    <div className="flex items-center justify-between">
                       <span className="text-xl font-black text-slate-800 tracking-tighter">42</span>
                       <span className="text-[9px] font-bold text-slate-400">Heute</span>
                    </div>
                 </div>
              </div>
           </GlassCard>

           <GlassCard title="Nächste Aktionen" fuchsia>
              <div className="space-y-3">
                 <div className="flex items-center gap-3 p-3 hover:bg-slate-50 rounded-xl transition cursor-pointer">
                    <div className="w-8 h-8 bg-sky-100 text-sky-500 rounded-lg flex items-center justify-center"><AlertCircle size={14} /></div>
                    <div>
                       <p className="text-[9px] font-black uppercase text-slate-800">Nachfassen SMS</p>
                       <p className="text-[7px] text-slate-400 font-bold uppercase">Trigger: Ungeöffnet > 24h</p>
                    </div>
                 </div>
                 <div className="flex items-center gap-3 p-3 hover:bg-slate-50 rounded-xl transition cursor-pointer">
                    <div className="w-8 h-8 bg-green-100 text-green-500 rounded-lg flex items-center justify-center"><Bot size={14} /></div>
                    <div>
                       <p className="text-[9px] font-black uppercase text-slate-800">KI-Call Planen</p>
                       <p className="text-[7px] text-slate-400 font-bold uppercase">Via Vapi Automation</p>
                    </div>
                 </div>
              </div>
           </GlassCard>
        </div>
      </div>
    </div>
  );
};

export default DialogHub;
