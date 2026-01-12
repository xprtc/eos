
import React from 'react';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  title?: string;
  fuchsia?: boolean;
}

const GlassCard: React.FC<GlassCardProps> = ({ children, className = '', title, fuchsia }) => {
  return (
    <div className={`glass-card rounded-2xl p-6 shadow-sm border transition-all duration-300 ${fuchsia ? 'border-fuchsia-100' : 'border-slate-100'} ${className}`}>
      {title && (
        <div className="flex items-center justify-between mb-4">
          <h3 className={`text-lg font-semibold ${fuchsia ? 'text-fuchsia-700' : 'text-slate-800'}`}>{title}</h3>
          {fuchsia && <div className="w-2 h-2 rounded-full bg-fuchsia-500 animate-ping"></div>}
        </div>
      )}
      {children}
    </div>
  );
};

export default GlassCard;
