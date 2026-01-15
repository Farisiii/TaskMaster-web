'use client'

import { BarChart3, TrendingUp, Zap } from 'lucide-react'
import {
  BarChart,
  Bar,
  XAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
  PieChart,
  Pie,
} from 'recharts'

export const PerformanceStats = ({ stats }: { stats: any }) => {
  const pieData = [
    { name: 'Completed', value: stats.summary.completed, color: '#4ADE80' },
    { name: 'Active', value: stats.summary.active, color: '#1D4D4F' },
    { name: 'Missed', value: stats.summary.missed, color: '#FB7185' },
  ]

  return (
    <section className="space-y-6">
      <div className="flex items-center gap-3 px-1">
        <div className="p-2 sm:p-2.5 bg-brand-lime rounded-lg sm:rounded-xl text-brand-teal shadow-lg shadow-brand-lime/20">
          <TrendingUp size={18} />
        </div>
        <h3 className="text-base sm:text-lg lg:text-xl font-black uppercase italic tracking-tighter text-brand-text-primary">
          Task Performance
        </h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Pie Chart */}
        <div className="bg-white rounded-[32px] p-6 lg:p-8 border border-brand-border shadow-sm flex flex-col min-h-[340px]">
          <div className="flex items-center gap-2 mb-8">
            <Zap size={14} className="text-brand-lime animate-pulse" />
            <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-brand-text-muted">
              General Overview
            </h4>
          </div>
          <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 items-center gap-6">
            <div className="relative w-32 h-32 sm:w-36 sm:h-36 mx-auto">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    innerRadius="70%"
                    outerRadius="95%"
                    dataKey="value"
                    stroke="none"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-xl lg:text-2xl font-black">
                  {stats.totalPerformance}%
                </span>
                <span className="text-[7px] font-black uppercase text-brand-text-muted">
                  Efficiency
                </span>
              </div>
            </div>
            <div className="space-y-2">
              {pieData.map((item, idx) => (
                <div
                  key={item.name}
                  className={`flex items-center justify-between py-2 ${
                    idx !== 2 ? 'border-b border-brand-border/50' : ''
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <div
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: item.color }}
                    />
                    <span className="text-[9px] font-black text-brand-text-muted uppercase">
                      {item.name}
                    </span>
                  </div>
                  <span className="text-xs font-black">{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bar Chart */}
        <div className="bg-white rounded-[32px] p-6 lg:p-8 border border-brand-border shadow-sm flex flex-col min-h-[340px]">
          <p className="text-[10px] font-black text-brand-text-muted uppercase tracking-[0.2em] mb-8 flex items-center gap-2">
            <BarChart3 size={12} /> Daily Comparison
          </p>
          <div className="flex-1 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stats.weeklyAnalysis}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#F3F4F6"
                />
                <XAxis
                  dataKey="name"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 9, fontWeight: 800 }}
                  tickFormatter={(n) => n.substring(0, 3)}
                />
                <Tooltip
                  cursor={{ fill: 'transparent' }}
                  contentStyle={{ borderRadius: '12px', border: 'none' }}
                />
                <Bar
                  dataKey="completed"
                  stackId="a"
                  fill="#4ADE80"
                  barSize={30}
                />
                <Bar
                  dataKey="missed"
                  stackId="a"
                  fill="#FB7185"
                  radius={[4, 4, 0, 0]}
                  barSize={30}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </section>
  )
}
