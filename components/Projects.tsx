
import React, { useState, useCallback, useRef, useMemo } from 'react';
import { Search, GripVertical, MoreHorizontal, Layout, Briefcase } from 'lucide-react';
import GlassCard from './GlassCard';
import { Project, TaskStatus } from '../types';

type ColumnKey = 'title' | 'clientName' | 'status' | 'progress' | 'lastAction';

interface Column {
  key: ColumnKey;
  label: string;
  width: number;
}

const INITIAL_COLUMNS: Column[] = [
  { key: 'title', label: 'Projektname', width: 250 },
  { key: 'clientName', label: 'Kunde', width: 200 },
  { key: 'status', label: 'Status', width: 140 },
  { key: 'progress', label: 'Fortschritt', width: 150 },
  { key: 'lastAction', label: 'Letzte Aktion', width: 180 },
];

interface ProjectsProps {
  projects: Project[];
  onSelectClient: (id: string) => void;
  isEditingTable?: boolean;
}

const Projects: React.FC<ProjectsProps> = ({ projects, onSelectClient, isEditingTable = false }) => {
  const [columns, setColumns] = useState<Column[]>(INITIAL_COLUMNS);
  const [activeTab, setActiveTab] = useState<TaskStatus | 'all'>('all');
  const [search, setSearch] = useState('');

  const resizingCol = useRef<{ index: number; startX: number; startWidth: number } | null>(null);

  const filteredProjects = useMemo(() => {
    return projects.filter(p => {
      const matchesSearch = p.title.toLowerCase().includes(search.toLowerCase()) || 
                            p.clientName.toLowerCase().includes(search.toLowerCase());
      if (activeTab === 'all') return matchesSearch;
      return matchesSearch && p.status === activeTab;
    });
  }, [projects, search, activeTab]);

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
            <h1 className="text-2xl font-black text-slate-900 tracking-tight leading-none uppercase">Projekte & Services</h1>
            <p className="text-sm text-slate-500 font-medium italic mt-2">Delivery-Pipeline & AI-Workflows.</p>
         </div>
      </div>

      <div className="flex flex-wrap gap-2 bg-white/50 p-2 rounded-2xl border border-white backdrop-blur shadow-sm overflow-x-auto">
        <button onClick={() => setActiveTab('all')} className={`flex items-center gap-3 px-6 py-3 rounded-xl transition-all font-black text-[10px] uppercase tracking-widest whitespace-nowrap ${activeTab === 'all' ? 'bg-slate-900 text-white shadow-xl shadow-slate-200' : 'text-slate-500 hover:bg-white border border-transparent'}`}>Alle Projekte</button>
        {Object.values(TaskStatus).map(status => (
          <button key={status} onClick={() => setActiveTab(status)} className={`flex items-center gap-3 px-6 py-3 rounded-xl transition-all font-black text-[10px] uppercase tracking-widest whitespace-nowrap ${activeTab === status ? 'bg-slate-900 text-white shadow-xl shadow-slate-200' : 'text-slate-500 hover:bg-white border border-transparent'}`}>{status}</button>
        ))}
      </div>

      <GlassCard className="overflow-hidden flex flex-col p-0 border-0 shadow-2xl rounded-[2.5rem]">
        <div className="p-6 border-b border-slate-50 bg-white">
          <div className="relative max-w-lg">
            <input type="text" placeholder="Projekt oder Kunde suchen..." className="w-full pl-12 pr-4 py-4 bg-slate-50 border-0 rounded-2xl outline-none font-medium text-sm" value={search} onChange={(e) => setSearch(e.target.value)} />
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
              {filteredProjects.map((project) => (
                <tr key={project.id} className={`group transition-colors ${isEditingTable ? 'cursor-move bg-orange-50/20' : 'hover:bg-slate-50/50 cursor-pointer'}`} onClick={() => !isEditingTable && onSelectClient(project.id)}>
                  {isEditingTable && <td className="px-2 py-4 text-center text-slate-300"><GripVertical size={16} /></td>}
                  {columns.map(col => (<td key={col.key} className="px-4 py-4 whitespace-nowrap overflow-hidden text-ellipsis">{renderCell(project, col.key)}</td>))}
                  <td className="px-4 py-4 text-right"><button className="p-2 text-slate-300 hover:text-sky-500 rounded-lg"><MoreHorizontal size={18} /></button></td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredProjects.length === 0 && (
            <div className="p-20 text-center text-slate-300 flex flex-col items-center">
               <Briefcase size={48} className="mb-4 opacity-20" />
               <p className="text-xs font-black uppercase tracking-widest">Keine Projekte gefunden</p>
            </div>
          )}
        </div>
      </GlassCard>
    </div>
  );
};

const renderCell = (project: Project, key: ColumnKey) => {
  switch (key) {
    case 'title':
      return (
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-slate-900 flex items-center justify-center text-sky-400">
            <Layout size={16} />
          </div>
          <span className="font-black text-slate-800 text-xs">{project.title}</span>
        </div>
      );
    case 'clientName':
      return <span className="text-xs font-bold text-slate-500">{project.clientName}</span>;
    case 'status':
      return (
        <span className={`text-[9px] font-black uppercase tracking-tighter px-2 py-1 rounded-lg ${
          project.status === TaskStatus.COMPLETED ? 'bg-green-100 text-green-700' : 
          project.status === TaskStatus.IN_PROGRESS ? 'bg-sky-100 text-sky-700' : 'bg-orange-100 text-orange-700'
        }`}>{project.status}</span>
      );
    case 'progress':
      return (
        <div className="flex items-center gap-3">
          <div className="flex-1 bg-slate-100 h-1 rounded-full overflow-hidden">
             <div className="bg-sky-500 h-full" style={{ width: `${project.progress}%` }}></div>
          </div>
          <span className="text-[10px] font-black text-slate-900">{project.progress}%</span>
        </div>
      );
    case 'lastAction':
      return <span className="text-[10px] font-bold text-slate-400 italic">Letztes Update heute</span>;
    default:
      return null;
  }
};

export default Projects;
