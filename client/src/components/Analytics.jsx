import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
  AreaChart,
  Area,
} from 'recharts';

const Analytics = ({ stats, timelineData }) => {
  // Format the status stats object for the BarChart
  const statusData = [
    { name: 'Applied', count: stats.Applied, color: '#3b82f6' },   // Blue
    { name: 'Interview', count: stats.Interview, color: '#f59e0b' }, // Amber
    { name: 'Offer', count: stats.Offer, color: '#10b981' },     // Emerald
    { name: 'Rejected', count: stats.Rejected, color: '#f43f5e' },  // Rose
  ];

  // Custom tooltips to match the dark glass UI theme
  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-[#0b0f19] border border-slate-800 p-3 rounded-xl shadow-xl">
          <p className="text-xs font-semibold text-slate-400 mb-1">{label}</p>
          <p className="text-sm font-bold text-white">
            Applications: <span className="text-brand-400">{payload[0].value}</span>
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">
      {/* Chart 1: Status Distribution */}
      <div className="glass-panel rounded-2xl p-6 border border-slate-800 shadow-xl">
        <h4 className="text-lg font-bold text-white mb-6">Pipeline Breakdown</h4>
        <div className="h-64">
          {statusData.reduce((acc, curr) => acc + curr.count, 0) === 0 ? (
            <div className="h-full flex items-center justify-center text-slate-500 text-sm">
              No application data yet to display chart
            </div>
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={statusData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} />
                <YAxis stroke="#64748b" fontSize={12} allowDecimals={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.02)' }} />
                <Bar dataKey="count" radius={[8, 8, 0, 0]}>
                  {statusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>

      {/* Chart 2: Timeline Trends */}
      <div className="glass-panel rounded-2xl p-6 border border-slate-800 shadow-xl">
        <h4 className="text-lg font-bold text-white mb-6">Activity Timeline</h4>
        <div className="h-64">
          {!timelineData || timelineData.length === 0 ? (
            <div className="h-full flex items-center justify-center text-slate-500 text-sm">
              Start adding applications to populate the timeline
            </div>
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={timelineData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4f75ff" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#4f75ff" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} />
                <YAxis stroke="#64748b" fontSize={12} allowDecimals={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Area
                  type="monotone"
                  dataKey="count"
                  stroke="#4f75ff"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#colorCount)"
                />
              </AreaChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>
    </div>
  );
};

export default Analytics;
