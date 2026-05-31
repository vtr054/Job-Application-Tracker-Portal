import React from 'react';

const StatCard = ({ title, count, icon: Icon, color }) => {
  // Map color schemes to specific CSS Tailwind styles
  const colorMap = {
    blue: {
      bg: 'bg-blue-500/10',
      border: 'border-blue-500/20',
      text: 'text-blue-400',
      shadow: 'shadow-blue-500/5',
    },
    amber: {
      bg: 'bg-amber-500/10',
      border: 'border-amber-500/20',
      text: 'text-amber-400',
      shadow: 'shadow-amber-500/5',
    },
    emerald: {
      bg: 'bg-emerald-500/10',
      border: 'border-emerald-500/20',
      text: 'text-emerald-400',
      shadow: 'shadow-emerald-500/5',
    },
    rose: {
      bg: 'bg-rose-500/10',
      border: 'border-rose-500/20',
      text: 'text-rose-400',
      shadow: 'shadow-rose-500/5',
    },
  };

  const theme = colorMap[color] || colorMap.blue;

  return (
    <div className={`glass-panel rounded-2xl p-6 border ${theme.border} ${theme.shadow} flex items-center justify-between glass-panel-hover`}>
      <div>
        <p className="text-sm font-medium text-slate-400 uppercase tracking-wider">{title}</p>
        <h3 className="text-3xl font-extrabold text-white mt-2 tracking-tight">{count}</h3>
      </div>
      <div className={`p-4 rounded-2xl ${theme.bg} ${theme.text}`}>
        <Icon size={24} />
      </div>
    </div>
  );
};

export default StatCard;
