
import React, { useState, useCallback, useRef, useMemo } from 'react';
import { Search, FileText, Download, MoreHorizontal, Building2, Save, GripVertical, ShoppingCart, History, Image as ImageIcon } from 'lucide-react';
import GlassCard from './GlassCard';
import { Invoice, DocumentType, DocumentStatus, Expense } from '../types';

type ColumnKey = 'type' | 'invoiceNo' | 'clientName' | 'issueDate' | 'totalAmount' | 'status';

interface Column {
  key: ColumnKey;
  label: string;
  width: number;
}

const INITIAL_COLUMNS: Column[] = [
  { key: 'type', label: 'Typ', width: 80 },
  { key: 'invoiceNo', label: 'Beleg #', width: 130 },
  { key: 'clientName', label: 'Kunde / Händler', width: 220 },
  { key: 'issueDate', label: 'Datum', width: 120 },
  { key: 'totalAmount', label: 'Betrag (CHF)', width: 150 },
  { key: 'status', label: 'Status', width: 140 },
];

interface OfficeProps {
  invoices: Invoice[];
  expenses: Expense[];
  isEditingTable?: boolean;
}

const Office: React.FC<OfficeProps> = ({ invoices, expenses, isEditingTable = false }) => {
  const [activeTab, setActiveTab] = useState<'all' | 'offers' | 'invoices' | 'expenses'>('all');
  const [search, setSearch] = useState('');
  const [columns, setColumns] = useState<Column[]>(INITIAL_COLUMNS);
  const resizingCol = useRef<{ index: number; startX: number; startWidth: number } | null>(null);

  const formatCHF = (num: number) => {
    return new Intl.NumberFormat('de-CH', { style: 'currency', currency: 'CHF', minimumFractionDigits: 2 }).format(num);
  };

  const allDocs = useMemo(() => {
    const list = [
      ...invoices.map(inv => ({ id: inv.id, type: inv.type, invoiceNo: inv.invoiceNo, clientName: inv.clientName, issueDate: inv.issueDate, totalAmount: inv.totalAmount, status: inv.status })),
      ...expenses.map(exp => ({ id: exp.id, type: DocumentType.AUSGABE, invoiceNo: `EXP-${exp.id.slice(-4)}`, clientName: exp.vendor, issueDate: exp.date, totalAmount: exp.amount, status: exp.status }))
    ];
    return list.filter(doc => {
      const matchesSearch = doc.clientName.toLowerCase().includes(search.toLowerCase()) || doc.invoiceNo.toLowerCase().includes(search.toLowerCase());
      if (activeTab === 'all') return matchesSearch;
      if (activeTab === 'offers') return matchesSearch && doc.type === DocumentType.OFFERTE;
      if (activeTab === 'invoices') return matchesSearch && doc.type === DocumentType.RECHNUNG;
      if (activeTab === 'expenses') return matchesSearch && doc.type === DocumentType.AUSGABE;
      return matchesSearch;
    });
  }, [invoices, expenses, search, activeTab]);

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
    <div className="p-4 space-y-8 fade-in h-full select-none relative">
      <div className="flex items-center justify-between">
         <div>
            <h1 className="text-2xl font-black text-slate-900 tracking-tight leading-none">Office & Finance Hub</h1>
            <p className="text-sm text-slate-500 font-medium italic mt-2">Präzise Schweizer Buchhaltung & KI-Journal.</p>
         </div>
      </div>

      <div className="flex flex-wrap gap-2 bg-white/50 p-2 rounded-2xl border border-white backdrop-blur shadow-sm overflow-x-auto">
        {[ { id: 'all', label: 'Journal (Alle)', icon: <History size={14} /> }, { id: 'offers', label: 'Offerten', icon: <FileText size={14} /> }, { id: 'invoices', label: 'Rechnungen', icon: <FileText size={14} /> }, { id: 'expenses', label: 'Ausgaben', icon: <ShoppingCart size={14} /> } ].map(tab => (
          <button key={tab.id} onClick={() => setActiveTab(tab.id as any)} className={`flex items-center gap-3 px-6 py-3 rounded-xl transition-all font-black text-[10px] uppercase tracking-widest whitespace-nowrap ${activeTab === tab.id ? 'bg-slate-900 text-white shadow-xl shadow-slate-200' : 'text-slate-500 hover:bg-white border border-transparent'}`}>{tab.icon} {tab.label}</button>
        ))}
      </div>

      <GlassCard className="overflow-hidden flex flex-col p-0 border-0 shadow-2xl rounded-[2.5rem]">
        <div className="p-6 border-b border-slate-50 bg-white">
          <div className="relative max-w-lg">
            <input type="text" placeholder="Journal durchsuchen..." className="w-full pl-12 pr-4 py-4 bg-slate-50 border-0 rounded-2xl outline-none font-medium text-sm" value={search} onChange={(e) => setSearch(e.target.value)} />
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
              {allDocs.map((doc) => (
                <tr key={doc.id} className={`group transition-colors ${isEditingTable ? 'cursor-move bg-orange-50/20' : 'hover:bg-slate-50/50 cursor-pointer'}`}>
                  {isEditingTable && <td className="px-2 py-4 text-center text-slate-300"><GripVertical size={16} /></td>}
                  {columns.map(col => (<td key={col.key} className="px-4 py-4 whitespace-nowrap overflow-hidden text-ellipsis">{renderCell(doc, col.key, formatCHF)}</td>))}
                  <td className="px-4 py-4 text-right"><button className="p-2 text-slate-300 hover:text-sky-500 rounded-lg"><MoreHorizontal size={18} /></button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </GlassCard>
    </div>
  );
};

const renderCell = (doc: any, key: ColumnKey, formatCHF: (n: number) => string) => {
  switch (key) {
    case 'type': return doc.type === DocumentType.AUSGABE ? <ImageIcon size={18} className="text-orange-400" /> : <FileText size={18} className="text-sky-400" />;
    case 'invoiceNo': return <span className="text-[10px] font-black text-slate-400 bg-slate-100 px-2 py-1 rounded uppercase">{doc.invoiceNo}</span>;
    case 'clientName': return (
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-400">{doc.type === DocumentType.AUSGABE ? <ShoppingCart size={14} /> : <Building2 size={14} />}</div>
        <span className="font-black text-slate-800 text-xs">{doc.clientName}</span>
      </div>
    );
    case 'issueDate': return <span className="text-xs font-bold text-slate-500">{doc.issueDate}</span>;
    case 'totalAmount': return <span className="text-sm font-black text-slate-900">{formatCHF(doc.totalAmount).replace('CHF', '')}</span>;
    case 'status': return <span className={`text-[9px] font-black uppercase tracking-tighter px-2 py-1 rounded-lg ${doc.status === DocumentStatus.PAID ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'}`}>{doc.status}</span>;
    default: return null;
  }
};

export default Office;
