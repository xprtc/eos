
import React, { useState, useCallback, useRef, useMemo } from 'react';
import { Search, GripVertical, MoreHorizontal, Building2, User, Users } from 'lucide-react';
import GlassCard from './GlassCard';
import { Client, JourneyStage } from '../types';

type ColumnKey = 'companyName' | 'firstName' | 'city' | 'journeyStage' | 'statusText' | 'email';

interface Column {
  key: ColumnKey;
  label: string;
  width: number;
}

const INITIAL_COLUMNS: Column[] = [
  { key: 'companyName', label: 'Firma / Name', width: 220 },
  { key: 'firstName', label: 'Ansprechpartner', width: 160 },
  { key: 'city', label: 'Ort', width: 120 },
  { key: 'journeyStage', label: 'Stufe', width: 140 },
  { key: 'statusText', label: 'Letzter Status', width: 200 },
  { key: 'email', label: 'Kontakt', width: 180 },
];

interface CRMProps {
  clients: Client[];
  onSelectClient: (id: string) => void;
  isEditingTable?: boolean;
}

const CRM: React.FC<CRMProps> = ({ clients, onSelectClient, isEditingTable = false }) => {
  const [columns, setColumns] = useState<Column[]>(INITIAL_COLUMNS);
  const [activeTab, setActiveTab] = useState<JourneyStage | 'all'>('all');
  const [search, setSearch] = useState('');

  const resizingCol = useRef<{ index: number; startX: number; startWidth: number } | null>(null);

  const filteredClients = useMemo(() => {
    return clients.filter(c => {
      const matchesSearch = (c.companyName || '').toLowerCase().includes(search.toLowerCase()) || 
                            c.firstName.toLowerCase().includes(search.toLowerCase()) ||
                            c.lastName.toLowerCase().includes(search.toLowerCase());
      if (activeTab === 'all') return matchesSearch;
      return matchesSearch && c.journeyStage === activeTab;
    });
  }, [clients, search, activeTab]);

  const onMouseDownResize = (e: React.MouseEvent, index: number) => {
    e.preventDefault();
    if (!isEditingTable) return;
    resizingCol.current = { index, startX: e.clientX, startWidth: columns[index].width };
    document.addEventListener('mousemove', onMouseMoveResize);
    document.addEventListener('mouseup', onMouseUpResize);
  };

  const onMouseMoveResize = useCallback((e: MouseEvent) => {
    if (!resizingCol.current) return;
    const { index, startX, startWidth } = resizingCol.current;
    const delta = e.clientX - startX;
    const newColumns = [...columns];
    newColumns[index] = { ...newColumns[index], width: Math.max(50, startWidth + delta) };
    setColumns(newColumns);
  }, [columns]);

  const onMouseUpResize = () => {
    resizingCol.current = null;
    document.removeEventListener('mousemove', onMouseMoveResize);
    document.removeEventListener('mouseup', onMouseUpResize);
  };

  const [draggedColIndex, setDraggedColIndex] = useState<number | null>(null);
  const handleDragOverCol = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    if (!isEditingTable || draggedColIndex === null || draggedColIndex === index) return;
    const newCols = [...columns];
    const item = newCols.splice(draggedColIndex, 1)[0];
    newCols.splice(index, 0, item);
    setColumns(newCols);
    setDraggedColIndex(index);
  };

  return (
    <div className="p-4 space-y-8 fade-in h-full select-none">
      <div className="flex items-center justify-between">
         <div>
            <h1 className="text-2xl font-black text-slate-900 tracking-tight leading-none uppercase">CRM & Kunden</h1>
            <p className="text-sm text-slate-500 font-medium italic mt-2">Zentrales KMU-Beziehungsmanagement.</p>
         </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Aktive Leads', val: clients.length, color: 'text-slate-900' },
          { label: 'Conversion Rate', val: '18.5%', color: 'text-sky-600' },
          { label: 'Interessenten', val: clients.filter(c => c.journeyStage === JourneyStage.INTERESSENT).length, color: 'text-orange-600' },
          { label: 'Ambassadors', val: clients.filter(c => c.journeyStage === JourneyStage.AMBASSADOR).length, color: 'text-fuchsia-600' }
        ].map((stat, i) => (
          <div key={i} className={`bg-white p-5 rounded-[2rem] border border-slate-100 shadow-sm relative overflow-hidden h-24 flex flex-col justify-center transition-transform hover:scale-[1.02]`}>
            <div className="absolute right-0 top-0 w-16 h-16 bg-slate-50 rounded-bl-[2rem] -mr-4 -mt-4 opacity-50"></div>
            <p className="text-[9px] font-black text-slate-400 uppercase tracking-[0.2em] relative z-10">{stat.label}</p>
            <h2 className={`text-2xl font-black ${stat.color} tracking-tighter relative z-10`}>{stat.val}</h2>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-2 bg-white/50 p-2 rounded-2xl border border-white backdrop-blur shadow-sm overflow-x-auto">
        <button onClick={() => setActiveTab('all')} className={`flex items-center gap-3 px-6 py-3 rounded-xl transition-all font-black text-[10px] uppercase tracking-widest whitespace-nowrap ${activeTab === 'all' ? 'bg-slate-900 text-white shadow-xl shadow-slate-200' : 'text-slate-500 hover:bg-white border border-transparent'}`}>Alle Kunden</button>
        {Object.values(JourneyStage).map(stage => (
          <button key={stage} onClick={() => setActiveTab(stage)} className={`flex items-center gap-3 px-6 py-3 rounded-xl transition-all font-black text-[10px] uppercase tracking-widest whitespace-nowrap ${activeTab === stage ? 'bg-slate-900 text-white shadow-xl shadow-slate-200' : 'text-slate-500 hover:bg-white border border-transparent'}`}>{stage}</button>
        ))}
      </div>

      <GlassCard className="overflow-hidden flex flex-col p-0 border-0 shadow-2xl rounded-[2.5rem]">
        <div className="p-6 border-b border-slate-50 bg-white">
          <div className="relative max-w-lg">
            <input type="text" placeholder="KMU / Kontakt suchen..." className="w-full pl-12 pr-4 py-4 bg-slate-50 border-0 rounded-2xl outline-none font-medium text-sm" value={search} onChange={(e) => setSearch(e.target.value)} />
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"><Search size={20} /></span>
          </div>
        </div>

        <div className="overflow-x-auto custom-scrollbar">
          <table className="border-collapse table-fixed w-full">
            <thead className="bg-slate-50/80 backdrop-blur-sm border-b border-slate-100">
              <tr>
                {isEditingTable && <th className="w-12 px-2 py-4"></th>}
                {columns.map((col, idx) => (
                  <th key={col.key} draggable={isEditingTable} onDragStart={() => setDraggedColIndex(idx)} onDragOver={(e) => handleDragOverCol(e, idx)} className="relative group px-4 py-4 text-left text-[10px] font-black uppercase tracking-widest text-slate-400 select-none" style={{ width: col.width }}>
                    <div className="flex items-center gap-2 cursor-pointer hover:text-slate-900">{col.label}</div>
                    {isEditingTable && <div onMouseDown={(e) => onMouseDownResize(e, idx)} className="absolute right-0 top-0 bottom-0 w-1 bg-transparent hover:bg-sky-400 cursor-col-resize z-10"></div>}
                  </th>
                ))}
                <th className="w-20 px-4 py-4"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filteredClients.map((client) => (
                <tr key={client.id} className={`group transition-colors ${isEditingTable ? 'cursor-move bg-orange-50/20' : 'hover:bg-slate-50/50 cursor-pointer'}`} onClick={() => !isEditingTable && onSelectClient(client.id)}>
                  {isEditingTable && <td className="px-2 py-4 text-center text-slate-300"><GripVertical size={16} /></td>}
                  {columns.map(col => (<td key={col.key} className="px-4 py-4 whitespace-nowrap overflow-hidden text-ellipsis">{renderCell(client, col.key)}</td>))}
                  <td className="px-4 py-4 text-right"><button className="p-2 text-slate-300 hover:text-sky-500 rounded-lg"><MoreHorizontal size={18} /></button></td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredClients.length === 0 && (
            <div className="p-20 text-center text-slate-300 flex flex-col items-center">
               <Users size={48} className="mb-4 opacity-20" />
               <p className="text-xs font-black uppercase tracking-widest">Keine Kunden gefunden</p>
            </div>
          )}
        </div>
      </GlassCard>
    </div>
  );
};

const renderCell = (client: Client, key: ColumnKey) => {
  switch (key) {
    case 'companyName':
      return (
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-400">
            {client.companyName ? <Building2 size={16} /> : <User size={16} />}
          </div>
          <span className="font-black text-slate-800 text-xs">{client.companyName || `${client.firstName} ${client.lastName}`}</span>
        </div>
      );
    case 'journeyStage':
      return (
        <span className={`text-[9px] font-black uppercase tracking-tighter px-2 py-1 rounded-lg ${
          client.journeyStage === JourneyStage.AMBASSADOR ? 'bg-fuchsia-100 text-fuchsia-700' :
          client.journeyStage === JourneyStage.VIP ? 'bg-orange-100 text-orange-700' :
          client.journeyStage === JourneyStage.KUNDE ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-600'
        }`}>{client.journeyStage}</span>
      );
    case 'email':
      return <span className="text-[10px] font-bold text-slate-400 underline decoration-slate-100">{client.email}</span>;
    default:
      return <span className="text-xs font-bold text-slate-700">{client[key] as string}</span>;
  }
};

export default CRM;
