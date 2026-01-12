
import React, { useState, useMemo, useRef, useEffect } from 'react';
import { 
  Sparkles, Send, Globe, Layout, ListTodo, Share2, 
  Search, X, Save, Plus, Trash2, Bot, Code, Eye, 
  Briefcase, UserCircle, CheckCircle2, Loader2,
  ChevronDown, MessageSquare, ArrowRight, UserPlus,
  Terminal, User, Mic, Video, Image as ImageIcon,
  MapPin, Link, Download, Play, Volume2
} from 'lucide-react';
import GlassCard from './GlassCard';
import { MOCK_CLIENTS, MOCK_PROJECTS, MOCK_CONTENT_ITEMS } from '../constants';
import { ContentItem, ContentType, JourneyStage } from '../types';
import { GoogleGenAI, Modality } from "@google/genai";

const JOURNEY_ASSETS_MAP: Record<string, string[]> = {
  [JourneyStage.KONTAKT]: [
    'Google-Resultate/Wohnumfeld Recherche',
    'Firmendaten/Unternehmensgröße Audit',
    'Webseiten-Audit (SEO/Pixel)',
    'Trigger-Events & News',
    'Segmentierungs-Tagging',
    'Social-Media-Aktivität Report'
  ],
  [JourneyStage.LEAD]: [
    'Kaltakquise-Script',
    'Personalisierte Outreach-Mail',
    'Multi-Channel-Sequenz (LI/Mail/SMS)',
    'Problem-Lösungs-Skizze',
    'Termin-Buchungs-Link'
  ],
  [JourneyStage.INTERESSENT]: [
    'Vergleichs-Matrizen',
    'Pitch-Deck-Folien',
    'Case-Study-Blog',
    'Einwandbehandlungs-Guide',
    'Demo-Videos',
    'Nutzen-Kalkulator (ROI)'
  ],
  [JourneyStage.KUNDE]: [
    'Dankes-E-Mail & Welcome Paket',
    'Onboarding-Checkliste',
    'Follow-up-SMS Sequenz',
    'Kundenzufriedenheits-Umfrage',
    'Hilfe-Center-Artikel'
  ],
  [JourneyStage.VIP]: [
    'Cross-Selling-Angebote',
    'Exklusive Whitepapers',
    'Strategie-Audit (Jährlich)',
    'VIP-Event-Einladung',
    'Premium-Support-Kanal Guide'
  ],
  [JourneyStage.AMBASSADOR]: [
    'Referral-Kreativ-Assets',
    'Empfehlungs-E-Mail-Vorlage',
    'Affiliate-Dashboard',
    'Testimonial-Leitfaden',
    'Social-Sharing-Posts'
  ]
};

const ContentHub: React.FC = () => {
  const [items, setItems] = useState<ContentItem[]>(MOCK_CONTENT_ITEMS);
  const [selectedClientId, setSelectedClientId] = useState<string>('');
  const [selectedProjectId, setSelectedProjectId] = useState<string>('');
  const [selectedStage, setSelectedStage] = useState<JourneyStage | ''>('');
  const [selectedElement, setSelectedElement] = useState<string>('');
  
  // Workflow & AI States
  const [isChatActive, setIsChatActive] = useState(false);
  const [messages, setMessages] = useState<{ role: 'agent' | 'user'; text: string; metadata?: any; type?: 'text' | 'image' | 'video' | 'audio' }[]>([]);
  const [userInput, setUserInput] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [activeItem, setActiveItem] = useState<ContentItem | null>(null);
  const [viewMode, setViewMode] = useState<'gallery' | 'editor'>('gallery');
  const [search, setSearch] = useState('');
  const [groundingLinks, setGroundingLinks] = useState<{title: string, uri: string}[]>([]);

  const chatEndRef = useRef<HTMLDivElement>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  
  const selectedClient = MOCK_CLIENTS.find(c => c.id === selectedClientId);
  const selectedProject = MOCK_PROJECTS.find(p => p.id === selectedProjectId);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const filteredItems = items.filter(item => 
    item.title.toLowerCase().includes(search.toLowerCase()) &&
    (!selectedClientId || item.clientId === selectedClientId)
  );

  const handleHandover = () => {
    if (!selectedClientId || !selectedStage || !selectedElement) {
      alert("Bitte füllen Sie alle Dropdowns aus.");
      return;
    }

    const initialMessage = `Hallo! Ich habe alle Informationen erhalten:
    - Kunde: ${selectedClient?.companyName}
    - Projekt: ${selectedProject?.title || 'Standard'}
    - Phase: ${selectedStage}
    - Asset: ${selectedElement}
    
    Ich kann diesen Content nun mit Google Search Grounding, Maps-Daten oder als Multimedia-Asset (Video/Audio) erstellen. Haben Sie spezifische Wünsche zur Tonalität oder zu den Quellen?`;

    setMessages([{ role: 'agent', text: initialMessage }]);
    setIsChatActive(true);
    setViewMode('editor');
  };

  const sendMessage = () => {
    if (!userInput.trim()) return;
    setMessages(prev => [...prev, { role: 'user', text: userInput }]);
    setUserInput('');
  };

  // Multimedia Generation Functions
  const generateVideo = async (prompt: string) => {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    let operation = await ai.models.generateVideos({
      model: 'veo-3.1-fast-generate-preview',
      prompt: prompt,
      config: { numberOfVideos: 1, resolution: '720p', aspectRatio: '16:9' }
    });
    while (!operation.done) {
      await new Promise(resolve => setTimeout(resolve, 5000));
      operation = await ai.operations.getVideosOperation({ operation });
    }
    return operation.response?.generatedVideos?.[0]?.video?.uri;
  };

  const generateImage = async (prompt: string) => {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: { parts: [{ text: prompt }] },
      config: { imageConfig: { aspectRatio: "16:9" } }
    });
    const part = response.candidates[0].content.parts.find(p => p.inlineData);
    return part ? `data:image/png;base64,${part.inlineData.data}` : null;
  };

  const generateAudio = async (text: string) => {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-preview-tts",
      contents: [{ parts: [{ text }] }],
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Kore' } } }
      }
    });
    return response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
  };

  const handleGenerateContent = async () => {
    setIsGenerating(true);
    setGroundingLinks([]);
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    try {
      const modePrompt = messages[messages.length - 1]?.text.toLowerCase() || "";
      const isVideoRequest = modePrompt.includes("video");
      const isImageRequest = modePrompt.includes("bild") || modePrompt.includes("image");
      const isAudioRequest = modePrompt.includes("audio") || modePrompt.includes("sprache");

      const systemInstruction = `Du bist der Expertico Multi-Asset Architekt. Erstelle präzise, marktfähige Inhalte für Schweizer KMUs. 
      Nutze Google Search Grounding für aktuelle Fakten. Erzeuge HTML/Tailwind Code für visuelle Assets (Vibe Coding). 
      Nutze Schweizer Hochdeutsch. Wenn du Video oder Bilder erstellen sollst, beschreibe sie detailliert.`;

      const finalPrompt = `
        KUNDE: ${selectedClient?.companyName} (Ort: ${selectedClient?.city})
        JOURNEY: ${selectedStage} / ELEMENT: ${selectedElement}
        ANWEISUNGEN: ${messages.filter(m => m.role === 'user').map(m => m.text).join(' ')}
        
        AUFGABE: Erzeuge den Content. Nutze Google Search und Maps um lokale Relevanz zu sichern. 
        Wenn Landing Page gewünscht, gib den vollen HTML/Tailwind Code aus.
      `;

      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: finalPrompt,
        config: { 
          systemInstruction,
          tools: [{ googleSearch: {} }, { googleMaps: {} }]
        }
      });

      // Grounding Links Extraktion
      const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
      const links = chunks.map((c: any) => ({
        title: c.web?.title || c.maps?.title || "Quelle",
        uri: c.web?.uri || c.maps?.uri || "#"
      })).filter((l: any) => l.uri !== "#");
      setGroundingLinks(links);

      const resultText = response.text || '';
      let mediaUri = null;

      if (isVideoRequest) mediaUri = await generateVideo(`Cinematic promotional video for ${selectedElement} of ${selectedClient?.companyName}, professional corporate style, high quality.`);
      if (isImageRequest) mediaUri = await generateImage(`Professional commercial photography for ${selectedElement} showing ${selectedClient?.companyName} services, clean Swiss aesthetic, 8k.`);
      if (isAudioRequest) mediaUri = await generateAudio(resultText.slice(0, 300)); // TTS for the beginning

      const newItem: ContentItem = {
        id: `c${Date.now()}`,
        title: `${selectedElement} (${selectedClient?.companyName})`,
        type: resultText.includes('<html') || resultText.includes('<div') ? ContentType.LANDING_PAGE : ContentType.BLOG,
        clientId: selectedClientId,
        projectId: selectedProjectId,
        content: resultText,
        createdAt: new Date().toISOString().split('T')[0],
        tags: ['KI-Generiert', selectedStage, isVideoRequest ? 'Video' : isImageRequest ? 'Bild' : 'Text']
      };

      setItems([newItem, ...items]);
      setActiveItem(newItem);
      
      setMessages(prev => [...prev, { 
        role: 'agent', 
        text: `Der Content wurde generiert. ${mediaUri ? 'Multimedia-Asset wurde hinzugefügt.' : ''}`,
        metadata: mediaUri,
        type: isVideoRequest ? 'video' : isImageRequest ? 'image' : isAudioRequest ? 'audio' : 'text'
      }]);

    } catch (err) {
      console.error("Deep Content Generation failed:", err);
      setMessages(prev => [...prev, { role: 'agent', text: "Fehler bei der Generierung. Bitte API-Key oder Prompt prüfen." }]);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="space-y-8 fade-in h-full select-none pb-20">
      <header className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight leading-none uppercase flex items-center gap-3">
            Content Factory <Sparkles className="text-sky-500" />
          </h1>
          <p className="text-sm text-slate-500 font-medium italic mt-2">Expertico AI: Search, Maps, Video, Image & Voice Orchestration.</p>
        </div>
      </header>

      {/* 4-Dropdown Selection Bar */}
      <div className="flex flex-wrap gap-3 bg-white/50 p-4 rounded-[2.5rem] border border-white backdrop-blur shadow-sm relative z-[60]">
        <div className="flex flex-col gap-1.5 flex-1 min-w-[180px]">
          <label className="text-[9px] font-black uppercase text-slate-400 ml-2 tracking-widest">1. Kunde</label>
          <div className="flex items-center gap-2 px-4 py-3 bg-white rounded-xl shadow-sm border border-slate-100">
            <User size={14} className="text-sky-500" />
            <select value={selectedClientId} onChange={(e) => setSelectedClientId(e.target.value)} className="bg-transparent text-[10px] font-black uppercase outline-none w-full appearance-none cursor-pointer">
              <option value="">Wählen...</option>
              {MOCK_CLIENTS.map(c => <option key={c.id} value={c.id}>{c.companyName}</option>)}
            </select>
            <ChevronDown size={14} className="text-slate-300" />
          </div>
        </div>

        <div className="flex flex-col gap-1.5 flex-1 min-w-[180px]">
          <label className="text-[9px] font-black uppercase text-slate-400 ml-2 tracking-widest">2. Projekt</label>
          <div className="flex items-center gap-2 px-4 py-3 bg-white rounded-xl shadow-sm border border-slate-100">
            <Briefcase size={14} className="text-orange-500" />
            <select value={selectedProjectId} onChange={(e) => setSelectedProjectId(e.target.value)} className="bg-transparent text-[10px] font-black uppercase outline-none w-full appearance-none cursor-pointer" disabled={!selectedClientId}>
              <option value="">Wählen...</option>
              {MOCK_PROJECTS.filter(p => p.clientId === selectedClientId).map(p => <option key={p.id} value={p.id}>{p.title}</option>)}
            </select>
            <ChevronDown size={14} className="text-slate-300" />
          </div>
        </div>

        <div className="flex flex-col gap-1.5 flex-1 min-w-[180px]">
          <label className="text-[9px] font-black uppercase text-slate-400 ml-2 tracking-widest">3. Journey-Stufe</label>
          <div className="flex items-center gap-2 px-4 py-3 bg-white rounded-xl shadow-sm border border-slate-100">
            <Layout size={14} className="text-fuchsia-500" />
            <select value={selectedStage} onChange={(e) => setSelectedStage(e.target.value as JourneyStage)} className="bg-transparent text-[10px] font-black uppercase outline-none w-full appearance-none cursor-pointer">
              <option value="">Wählen...</option>
              {Object.values(JourneyStage).map(s => <option key={s} value={s}>{s}</option>)}
            </select>
            <ChevronDown size={14} className="text-slate-300" />
          </div>
        </div>

        <div className="flex flex-col gap-1.5 flex-1 min-w-[180px]">
          <label className="text-[9px] font-black uppercase text-slate-400 ml-2 tracking-widest">4. Element</label>
          <div className="flex items-center gap-2 px-4 py-3 bg-white rounded-xl shadow-sm border border-slate-100">
            <Plus size={14} className="text-sky-400" />
            <select value={selectedElement} onChange={(e) => setSelectedElement(e.target.value)} className="bg-transparent text-[10px] font-black uppercase outline-none w-full appearance-none cursor-pointer" disabled={!selectedStage}>
              <option value="">Wählen...</option>
              {selectedStage && JOURNEY_ASSETS_MAP[selectedStage]?.map(el => <option key={el} value={el}>{el}</option>)}
            </select>
            <ChevronDown size={14} className="text-slate-300" />
          </div>
        </div>

        <div className="flex items-end">
          <button onClick={handleHandover} className="px-6 py-3 bg-slate-900 text-white rounded-xl font-black text-[10px] uppercase tracking-widest shadow-xl hover:bg-slate-800 transition-all flex items-center gap-2 h-[48px]">
            Prompt übergeben <ArrowRight size={14} />
          </button>
        </div>
      </div>

      {viewMode === 'gallery' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 animate-in fade-in duration-500">
          {filteredItems.map(item => (
            <GlassCard key={item.id} className="h-64 flex flex-col justify-between group cursor-pointer hover:border-sky-200" onClick={() => { setActiveItem(item); setViewMode('editor'); }}>
              <div className="relative">
                <div className="flex justify-between items-start mb-4">
                  <div className="p-3 bg-slate-100 rounded-2xl group-hover:bg-slate-900 group-hover:text-white transition-all">
                    {item.type === ContentType.LANDING_PAGE ? <Globe size={18} /> : <Code size={18} />}
                  </div>
                  <span className="text-[8px] font-black text-slate-400 uppercase tracking-widest">{item.createdAt}</span>
                </div>
                <h3 className="font-black text-slate-900 text-xs mb-2 uppercase line-clamp-2 leading-tight">{item.title}</h3>
                <div className="flex flex-wrap gap-1">
                  {item.tags.map(tag => <span key={tag} className="text-[7px] font-black bg-slate-100 text-slate-400 px-2 py-0.5 rounded uppercase">{tag}</span>)}
                </div>
              </div>
              <div className="flex items-center justify-between border-t border-slate-50 pt-4">
                 <span className="text-[9px] font-black uppercase text-sky-500">{item.type}</span>
                 <Trash2 size={14} className="text-slate-200 hover:text-red-500" onClick={(e) => { e.stopPropagation(); setItems(items.filter(i => i.id !== item.id)); }} />
              </div>
            </GlassCard>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 animate-in slide-in-from-bottom-4 duration-500 h-[calc(100vh-320px)]">
          {/* AI Specialist Chat Panel */}
          <div className="lg:col-span-2 flex flex-col gap-6 h-full">
            <GlassCard className="flex flex-col h-full p-0 overflow-hidden relative border-slate-200">
              <div className="p-6 border-b border-slate-50 flex items-center justify-between bg-slate-50/50">
                <button onClick={() => setViewMode('gallery')} className="p-2 bg-white rounded-xl hover:bg-slate-100 transition shadow-sm text-slate-400"><X size={16} /></button>
                <div className="flex items-center gap-2">
                   <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Expertico AI Agent</span>
                   <div className="w-1.5 h-1.5 rounded-full bg-green-500 agent-pulse"></div>
                </div>
                <Bot size={18} className="text-sky-500" />
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar bg-white">
                {messages.map((m, idx) => (
                  <div key={idx} className={`flex gap-3 ${m.role === 'user' ? 'flex-row-reverse' : ''}`}>
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 shadow-sm ${m.role === 'agent' ? 'bg-slate-900 text-sky-400' : 'bg-sky-500 text-white'}`}>
                      {m.role === 'agent' ? <Bot size={14} /> : <User size={14} />}
                    </div>
                    <div className={`p-4 rounded-2xl text-[11px] font-medium leading-relaxed shadow-sm max-w-[85%] ${m.role === 'agent' ? 'bg-slate-50 text-slate-700' : 'bg-sky-50 text-sky-900 border border-sky-100'}`}>
                      {m.text}
                      {m.metadata && (
                        <div className="mt-4 border-t border-slate-200 pt-4">
                           {m.type === 'image' && <img src={m.metadata} className="rounded-xl w-full shadow-lg" alt="Generated" />}
                           {m.type === 'video' && <video src={`${m.metadata}&key=${process.env.API_KEY}`} controls className="rounded-xl w-full shadow-lg" />}
                           {m.type === 'audio' && (
                             <div className="flex items-center gap-2 p-2 bg-white rounded-lg">
                               <Volume2 size={16} className="text-sky-500" />
                               <span className="text-[9px] font-bold uppercase">Audio Generiert</span>
                             </div>
                           )}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
                <div ref={chatEndRef} />
              </div>

              {/* Grounding Sources Area */}
              {groundingLinks.length > 0 && (
                <div className="px-6 py-3 bg-sky-50 border-t border-sky-100 flex flex-wrap gap-2">
                   <span className="text-[8px] font-black uppercase text-sky-400 w-full mb-1 flex items-center gap-1"><Link size={10} /> Quellen & Grounding</span>
                   {groundingLinks.map((link, i) => (
                     <a key={i} href={link.uri} target="_blank" rel="noopener noreferrer" className="px-3 py-1 bg-white border border-sky-200 rounded-lg text-[9px] font-bold text-sky-600 hover:bg-sky-500 hover:text-white transition-all flex items-center gap-1">
                        {link.title.slice(0, 15)}... <Globe size={10} />
                     </a>
                   ))}
                </div>
              )}

              <div className="p-6 bg-slate-50 border-t border-slate-100 space-y-4">
                <div className="flex gap-2 mb-2">
                   <button className="p-2 bg-white rounded-lg shadow-sm text-slate-400 hover:text-sky-500" title="Audio aufnehmen"><Mic size={14} /></button>
                   <button className="p-2 bg-white rounded-lg shadow-sm text-slate-400 hover:text-sky-500" title="Video generieren"><Video size={14} /></button>
                   <button className="p-2 bg-white rounded-lg shadow-sm text-slate-400 hover:text-sky-500" title="Bild generieren"><ImageIcon size={14} /></button>
                   <button className="p-2 bg-white rounded-lg shadow-sm text-slate-400 hover:text-sky-500" title="Maps Grounding"><MapPin size={14} /></button>
                </div>
                <div className="relative">
                  <textarea value={userInput} onChange={(e) => setUserInput(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && (e.preventDefault(), sendMessage())} placeholder="Anweisungen eingeben (z.B. 'Erstelle ein Video', 'Suche Google Maps')..." className="w-full bg-white border border-slate-200 rounded-2xl p-4 pr-12 text-xs outline-none focus:ring-4 focus:ring-sky-50 transition-all resize-none h-20 font-medium shadow-inner" />
                  <button onClick={sendMessage} className="absolute bottom-3 right-3 p-3 bg-slate-900 text-white rounded-xl shadow-xl hover:scale-105 transition-all"><Send size={16} /></button>
                </div>
                
                <button onClick={handleGenerateContent} disabled={isGenerating || !isChatActive} className="w-full py-4 bg-sky-500 text-white rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-xl shadow-sky-100 hover:bg-sky-600 transition-all flex items-center justify-center gap-3 disabled:opacity-50 h-[56px]">
                  {isGenerating ? <Loader2 size={16} className="animate-spin" /> : <Sparkles size={16} />}
                  Inhalt jetzt erstellen
                </button>
              </div>
            </GlassCard>
          </div>

          {/* Preview Panel (Vibe Coding Output) */}
          <div className="lg:col-span-3 flex flex-col h-full overflow-hidden">
             <div className="bg-slate-900 rounded-[3rem] shadow-2xl h-full flex flex-col overflow-hidden border-8 border-slate-800">
                <div className="flex items-center justify-between px-8 py-4 bg-slate-800 border-b border-slate-700">
                   <div className="flex gap-1.5">
                      <div className="w-3 h-3 rounded-full bg-red-400"></div>
                      <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                      <div className="w-3 h-3 rounded-full bg-green-400"></div>
                   </div>
                   <div className="flex gap-4">
                      <div className="flex bg-slate-900 rounded-lg p-1">
                        <button className="px-3 py-1 text-[8px] font-black uppercase text-white bg-slate-700 rounded-md">Vorschau</button>
                        <button className="px-3 py-1 text-[8px] font-black uppercase text-slate-500">Code</button>
                      </div>
                      <button className="text-[9px] font-black uppercase text-slate-400 hover:text-white transition-colors flex items-center gap-2">
                        <Download size={12} /> Speichern
                      </button>
                   </div>
                </div>
                
                <div className="flex-1 bg-white overflow-y-auto custom-scrollbar">
                  {activeItem ? (
                    <div className="h-full">
                       {activeItem.type === ContentType.LANDING_PAGE ? (
                         <div className="h-full w-full" dangerouslySetInnerHTML={{ __html: activeItem.content }} />
                       ) : (
                         <div className="p-12 max-w-3xl mx-auto prose prose-slate">
                            <pre className="text-[11px] font-mono whitespace-pre-wrap text-slate-800 leading-relaxed bg-slate-50 p-8 rounded-2xl border border-slate-100">
                              {activeItem.content}
                            </pre>
                         </div>
                       )}
                    </div>
                  ) : (
                    <div className="h-full flex flex-col items-center justify-center text-slate-400 opacity-20 select-none">
                       <Bot size={80} className="mb-6" />
                       <p className="font-black uppercase tracking-[0.4em] text-sm">Warte auf Konstruktion</p>
                    </div>
                  )}
                </div>
             </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ContentHub;
