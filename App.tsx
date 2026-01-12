
import React, { useState } from 'react';
import { Settings as GearIcon, Save, Settings as SettingsIcon, Bot, UserPlus, X, Briefcase, Package, FileText, FilePlus, Receipt, ShoppingCart, User, Layout, LayoutGrid, MessageSquare, Plus, ArrowRight, Zap, CheckCircle2 } from 'lucide-react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import CRM from './components/CRM';
import Office from './components/Office';
import Projects from './components/Projects';
import Agents from './components/Agents';
import ContentHub from './components/ContentHub';
import DialogHub from './components/DialogHub';
import Settings from './components/Settings';
import DetailView from './components/DetailView';
import LandingPage from './components/LandingPage';
import { MOCK_CLIENTS, MOCK_PROJECTS, MOCK_EMPLOYEES, MOCK_AGENTS, PRODUCT_TEMPLATES, MOCK_INVOICES, MOCK_EXPENSES } from './constants';
import { AgentStatus, JourneyStage, Priority, DocumentType, Client, Project, Invoice, Expense, TaskStatus, DocumentStatus } from './types';

const App: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(true);
  const [activeTab, setActiveTab] = useState('dash');
  
  // GLOBAL DATA STATE
  const [clients, setClients] = useState<Client[]>(MOCK_CLIENTS);
  const [projects, setProjects] = useState<Project[]>(MOCK_PROJECTS);
  const [invoices, setInvoices] = useState<Invoice[]>(MOCK_INVOICES);
  const [expenses, setExpenses] = useState<Expense[]>(MOCK_EXPENSES);

  const [selectedClientId, setSelectedClientId] = useState<string | null>(null);
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [isActionMenuOpen, setIsActionMenuOpen] = useState(false);
  const [isEditingTable, setIsEditingTable] = useState(false);
  const [isEditingDashboard, setIsEditingDashboard] = useState(false);
  
  // Modals
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isProjectWizardOpen, setIsProjectWizardOpen] = useState(false);
  const [isOfficeWizardOpen, setIsOfficeWizardOpen] = useState(false);
  const [isExpenseModalOpen, setIsExpenseModalOpen] = useState(false);

  // Form States
  const [newClient, setNewClient] = useState({ companyName: '', firstName: '', lastName: '', city: '', email: '', phone: '' });
  const [projectForm, setProjectForm] = useState({ clientId: '', productId: '', isProforma: false, isOffer: false });
  const [officeDocType, setOfficeDocType] = useState<DocumentType>(DocumentType.OFFERTE);
  const [officeForm, setOfficeForm] = useState({ clientId: '', projectId: '', productId: '' });

  if (!isLoggedIn) {
    return <LandingPage onLogin={() => setIsLoggedIn(true)} />;
  }

  // CREATION LOGIC
  const handleCreateClient = (e: React.FormEvent) => {
    e.preventDefault();
    const created: Client = {
      id: `c-${Date.now()}`,
      ...newClient,
      journeyStage: JourneyStage.LEAD,
      statusText: 'Neu angelegt',
      priority: Priority.MEDIUM,
      address: { street: '', number: '', zip: '', city: newClient.city, canton: '' },
      lastUpdated: new Date().toISOString().split('T')[0],
      stageData: {} as any,
      history: [],
      productFocus: 'Pending'
    };
    setClients([created, ...clients]);
    setIsCreateModalOpen(false);
    setNewClient({ companyName: '', firstName: '', lastName: '', city: '', email: '', phone: '' });
  };

  const handleCreateProject = () => {
    const product = PRODUCT_TEMPLATES.find(p => p.id === projectForm.productId);
    const client = clients.find(c => c.id === projectForm.clientId);
    if (!client || !product) return alert("Bitte Kunde und Produkt wählen.");

    const created: Project = {
      id: `p-${Date.now()}`,
      title: product.name,
      clientId: client.id,
      clientName: client.companyName || client.firstName,
      status: TaskStatus.PLANNED,
      progress: 0,
      services: [{ name: product.name, type: 'SOFTWARE', status: 'Bereit' }],
      tasks: []
    };
    setProjects([created, ...projects]);
    setIsProjectWizardOpen(false);
  };

  const handleCreateOfficeDoc = () => {
    const product = PRODUCT_TEMPLATES.find(p => p.id === officeForm.productId);
    const client = clients.find(c => c.id === officeForm.clientId);
    if (!client || !product) return alert("Bitte Daten vervollständigen.");

    const created: Invoice = {
      id: `i-${Date.now()}`,
      invoiceNo: `${officeDocType === DocumentType.OFFERTE ? 'OFF' : 'RE'}-2025-${Math.floor(Math.random() * 1000)}`,
      clientId: client.id,
      clientName: client.companyName || client.firstName,
      type: officeDocType,
      status: DocumentStatus.DRAFT,
      issueDate: new Date().toISOString().split('T')[0],
      dueDate: '',
      items: [],
      subtotal: product.price,
      tax: product.price * 0.081,
      totalAmount: product.price * 1.081,
      qrReference: ''
    };
    setInvoices([created, ...invoices]);
    setIsOfficeWizardOpen(false);
  };

  const renderContent = () => {
    if (selectedClientId) {
      const client = clients.find(c => c.id === selectedClientId);
      if (client) return <DetailView type="client" data={client} onBack={() => setSelectedClientId(null)} />;
    }
    if (selectedProjectId) {
      const project = projects.find(p => p.id === selectedProjectId);
      if (project) return <DetailView type="project" data={project} onBack={() => setSelectedProjectId(null)} />;
    }

    switch(activeTab) {
      case 'dash': return <Dashboard isEditing={isEditingDashboard} setIsEditing={setIsEditingDashboard} />;
      case 'crm': return <CRM clients={clients} onSelectClient={setSelectedClientId} isEditingTable={isEditingTable} />;
      case 'dialog': return <DialogHub />;
      case 'office': return <Office invoices={invoices} expenses={expenses} isEditingTable={isEditingTable} />;
      case 'pm': return <Projects projects={projects} onSelectClient={setSelectedProjectId} isEditingTable={isEditingTable} />;
      case 'agents': return <Agents />;
      case 'content': return <ContentHub />;
      case 'settings': return <Settings />;
      default: return <Dashboard isEditing={isEditingDashboard} setIsEditing={setIsEditingDashboard} />;
    }
  };

  return (
    <div className="flex bg-[#f8fafc] min-h-screen font-sans antialiased text-slate-900">
      <Sidebar activeTab={(selectedClientId || selectedProjectId) ? '' : activeTab} onTabChange={(tab) => {
        setSelectedClientId(null);
        setSelectedProjectId(null);
        setIsEditingTable(false);
        setIsEditingDashboard(false);
        setActiveTab(tab);
      }} />
      <main className="flex-1 transition-all duration-300 ml-64 min-h-screen relative overflow-x-hidden pb-40">
        <div className="max-w-7xl mx-auto py-10 px-8 relative">
          
          <div className="absolute top-10 right-10 z-50 flex items-center gap-6">
            {/* Das Einstellungs-Zeichen oben rechts wurde entfernt */}
          </div>

          {renderContent()}

          {/* CRM Modal - Single View */}
          {isCreateModalOpen && (
            <div className="fixed inset-0 z-[100] bg-slate-900/40 backdrop-blur-xl flex items-center justify-center p-6">
              <div className="bg-white rounded-[3rem] shadow-2xl max-w-2xl w-full p-10 relative border border-white overflow-hidden animate-in zoom-in-95 duration-200">
                <button onClick={() => setIsCreateModalOpen(false)} className="absolute top-8 right-8 text-slate-400 hover:text-slate-600 font-bold p-2 hover:bg-slate-50 rounded-xl transition-all"><X size={20} /></button>
                <div className="mb-10 flex items-center gap-4">
                  <div className="w-12 h-12 bg-sky-500 rounded-2xl flex items-center justify-center text-white shadow-lg"><UserPlus size={24} /></div>
                  <div>
                    <h2 className="text-2xl font-black text-slate-900 tracking-tight uppercase">Neuer CRM Eintrag</h2>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">KMU-Kundenstamm Erweiterung</p>
                  </div>
                </div>
                <form className="space-y-6" onSubmit={handleCreateClient}>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5"><label className="text-[9px] font-black uppercase text-slate-400 ml-2">Firmenname</label><input type="text" className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 text-sm font-bold outline-none" required value={newClient.companyName} onChange={e => setNewClient({...newClient, companyName: e.target.value})} /></div>
                    <div className="space-y-1.5"><label className="text-[9px] font-black uppercase text-slate-400 ml-2">Ort</label><input type="text" className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 text-sm font-bold outline-none" required value={newClient.city} onChange={e => setNewClient({...newClient, city: e.target.value})} /></div>
                    <div className="space-y-1.5"><label className="text-[9px] font-black uppercase text-slate-400 ml-2">Vorname</label><input type="text" className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 text-sm font-bold outline-none" required value={newClient.firstName} onChange={e => setNewClient({...newClient, firstName: e.target.value})} /></div>
                    <div className="space-y-1.5"><label className="text-[9px] font-black uppercase text-slate-400 ml-2">Nachname</label><input type="text" className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 text-sm font-bold outline-none" required value={newClient.lastName} onChange={e => setNewClient({...newClient, lastName: e.target.value})} /></div>
                    <div className="space-y-1.5"><label className="text-[9px] font-black uppercase text-slate-400 ml-2">E-Mail</label><input type="email" className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 text-sm font-bold outline-none" required value={newClient.email} onChange={e => setNewClient({...newClient, email: e.target.value})} /></div>
                    <div className="space-y-1.5"><label className="text-[9px] font-black uppercase text-slate-400 ml-2">Telefon</label><input type="tel" className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 text-sm font-bold outline-none" value={newClient.phone} onChange={e => setNewClient({...newClient, phone: e.target.value})} /></div>
                  </div>
                  <button type="submit" className="w-full py-4 bg-slate-900 text-white rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-xl">Kunde jetzt anlegen</button>
                </form>
              </div>
            </div>
          )}

          {/* Project Wizard - ALL IN ONE WINDOW */}
          {isProjectWizardOpen && (
            <div className="fixed inset-0 z-[100] bg-slate-900/40 backdrop-blur-xl flex items-center justify-center p-6">
              <div className="bg-white rounded-[3rem] shadow-2xl max-w-4xl w-full p-10 relative border border-white overflow-hidden animate-in zoom-in-95 duration-200">
                <button onClick={() => setIsProjectWizardOpen(false)} className="absolute top-8 right-8 text-slate-400 hover:text-slate-600 font-bold p-2 hover:bg-slate-50 rounded-xl transition-all"><X size={20} /></button>
                <div className="mb-8 flex items-center gap-4">
                  <div className="w-12 h-12 bg-slate-900 rounded-2xl flex items-center justify-center text-sky-400 shadow-lg border-b-4 border-sky-400"><Briefcase size={24} /></div>
                  <div>
                    <h2 className="text-2xl font-black text-slate-900 tracking-tight uppercase">Projekt konfigurieren</h2>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Vollständige Initialisierung in einem Fenster</p>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-8">
                   {/* Col 1: Customer */}
                   <div className="space-y-4">
                      <p className="text-[11px] font-black text-slate-300 uppercase tracking-widest">1. Kunde wählen</p>
                      <div className="space-y-2 max-h-[350px] overflow-y-auto custom-scrollbar pr-2">
                        {clients.map(c => (
                          <button key={c.id} onClick={() => setProjectForm({...projectForm, clientId: c.id})} className={`w-full p-4 rounded-2xl border transition-all text-left flex items-center justify-between group ${projectForm.clientId === c.id ? 'border-sky-500 bg-sky-50 shadow-md' : 'border-slate-100 hover:border-sky-200'}`}>
                             <span className="text-xs font-black text-slate-700">{c.companyName || c.firstName}</span>
                             {projectForm.clientId === c.id && <CheckCircle2 size={16} className="text-sky-500" />}
                          </button>
                        ))}
                      </div>
                   </div>
                   {/* Col 2: Product */}
                   <div className="space-y-4">
                      <p className="text-[11px] font-black text-slate-300 uppercase tracking-widest">2. Service wählen</p>
                      <div className="space-y-2 max-h-[350px] overflow-y-auto custom-scrollbar pr-2">
                        {PRODUCT_TEMPLATES.map(p => (
                          <button key={p.id} onClick={() => setProjectForm({...projectForm, productId: p.id})} className={`w-full p-4 rounded-2xl border transition-all text-left flex flex-col justify-between h-24 ${projectForm.productId === p.id ? 'border-orange-500 bg-orange-50 shadow-md' : 'border-slate-100 hover:border-orange-200'}`}>
                             <p className="text-[10px] font-black text-slate-800 uppercase leading-tight">{p.name}</p>
                             <div className="flex justify-between items-center"><span className="text-[9px] font-black text-orange-600 bg-white px-2 py-0.5 rounded">CHF {p.price}</span>{projectForm.productId === p.id && <CheckCircle2 size={14} className="text-orange-500" />}</div>
                          </button>
                        ))}
                      </div>
                   </div>
                   {/* Col 3: Options & Submit */}
                   <div className="space-y-6">
                      <p className="text-[11px] font-black text-slate-300 uppercase tracking-widest">3. Optionen & Start</p>
                      <div className="space-y-4">
                        <label className="flex items-center gap-4 p-5 rounded-3xl border border-slate-100 bg-slate-50/50 cursor-pointer">
                          <input type="checkbox" checked={projectForm.isProforma} onChange={e => setProjectForm({...projectForm, isProforma: e.target.checked})} className="w-5 h-5 rounded-lg text-slate-900 focus:ring-0" />
                          <div className="flex-1 text-xs font-black text-slate-800 uppercase">Proforma Rechnung</div>
                        </label>
                        <label className="flex items-center gap-4 p-5 rounded-3xl border border-slate-100 bg-slate-50/50 cursor-pointer">
                          <input type="checkbox" checked={projectForm.isOffer} onChange={e => setProjectForm({...projectForm, isOffer: e.target.checked})} className="w-5 h-5 rounded-lg text-slate-900 focus:ring-0" />
                          <div className="flex-1 text-xs font-black text-slate-800 uppercase">Offerte beilegen</div>
                        </label>
                      </div>
                      <div className="p-6 bg-slate-900 rounded-[2rem] text-white relative overflow-hidden mt-4">
                         <Zap size={24} className="text-sky-400 mb-4" />
                         <p className="text-[10px] font-black uppercase text-sky-400">KI-Initialisierung</p>
                         <p className="text-xs text-slate-400 mt-1 italic">Saby (PM) wird automatisch zugewiesen.</p>
                      </div>
                      <button onClick={handleCreateProject} className="w-full py-5 bg-sky-500 text-white rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-xl hover:bg-sky-600 transition-all mt-4">Projekt jetzt starten</button>
                   </div>
                </div>
              </div>
            </div>
          )}

          {/* Office Wizard - ALL IN ONE WINDOW */}
          {isOfficeWizardOpen && (
            <div className="fixed inset-0 z-[100] bg-slate-900/40 backdrop-blur-xl flex items-center justify-center p-6">
              <div className="bg-white rounded-[3rem] shadow-2xl max-w-4xl w-full p-10 relative border border-white animate-in zoom-in-95 duration-200">
                <button onClick={() => setIsOfficeWizardOpen(false)} className="absolute top-8 right-8 text-slate-400 hover:text-slate-600 font-bold p-2 hover:bg-slate-50 rounded-xl transition-all"><X size={20} /></button>
                <div className="mb-10 flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-white shadow-lg ${officeDocType === DocumentType.OFFERTE ? 'bg-sky-500' : 'bg-emerald-500'}`}>
                    {officeDocType === DocumentType.OFFERTE ? <FilePlus size={24} /> : <Receipt size={24} />}
                  </div>
                  <div>
                    <h2 className="text-2xl font-black text-slate-900 tracking-tight uppercase">{officeDocType} konfigurieren</h2>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Direkt-Generierung aus dem Katalog</p>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-8">
                   <div className="space-y-4">
                      <p className="text-[11px] font-black text-slate-300 uppercase tracking-widest">1. Empfänger</p>
                      <div className="space-y-2 max-h-[350px] overflow-y-auto custom-scrollbar pr-2">
                        {clients.map(c => (
                          <button key={c.id} onClick={() => setOfficeForm({...officeForm, clientId: c.id})} className={`w-full p-4 rounded-2xl border transition-all text-left ${officeForm.clientId === c.id ? 'border-sky-500 bg-sky-50 shadow-md' : 'border-slate-100 hover:border-sky-200'}`}>
                             <span className="text-xs font-black text-slate-700">{c.companyName || c.firstName}</span>
                          </button>
                        ))}
                      </div>
                   </div>
                   <div className="space-y-4">
                      <p className="text-[11px] font-black text-slate-300 uppercase tracking-widest">2. Bezugsprojekt</p>
                      <div className="space-y-2 max-h-[350px] overflow-y-auto custom-scrollbar pr-2">
                        {projects.filter(p => !officeForm.clientId || p.clientId === officeForm.clientId).map(p => (
                          <button key={p.id} onClick={() => setOfficeForm({...officeForm, projectId: p.id})} className={`w-full p-4 rounded-2xl border transition-all text-left ${officeForm.projectId === p.id ? 'border-emerald-500 bg-emerald-50 shadow-md' : 'border-slate-100 hover:border-emerald-200'}`}>
                             <span className="text-xs font-black text-slate-700">{p.title}</span>
                          </button>
                        ))}
                      </div>
                   </div>
                   <div className="space-y-4">
                      <p className="text-[11px] font-black text-slate-300 uppercase tracking-widest">3. Leistung / Produkt</p>
                      <div className="space-y-2 max-h-[250px] overflow-y-auto custom-scrollbar pr-2">
                        {PRODUCT_TEMPLATES.map(p => (
                          <button key={p.id} onClick={() => setOfficeForm({...officeForm, productId: p.id})} className={`w-full p-4 rounded-2xl border transition-all text-left ${officeForm.productId === p.id ? 'border-emerald-500 bg-emerald-50 shadow-md' : 'border-slate-100 hover:border-emerald-200'}`}>
                             <p className="text-[10px] font-black text-slate-800 uppercase leading-tight">{p.name}</p>
                             <span className="text-[9px] font-black text-emerald-600">CHF {p.price}</span>
                          </button>
                        ))}
                      </div>
                      <button onClick={handleCreateOfficeDoc} className="w-full py-5 bg-slate-900 text-white rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-xl hover:bg-slate-800 transition-all mt-4">{officeDocType} generieren</button>
                   </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default App;
