import React, { useEffect, useMemo, useState } from 'react';
import axios from 'axios';
import {
  Area,
  AreaChart,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
} from 'recharts';
import { TrendingDown, TrendingUp } from 'lucide-react';

const API_BASE = 'http://localhost:8000';
const colors = ['#00b4ff', '#a855f7', '#00ff88', '#f8b84e'];

const fallbackAnalytics = {
  kpis: {
    avg_price: 34700000,
    properties: 12483,
    scraped_records: 98400,
    model_accuracy: 0.924,
  },
  category_distribution: [
    { name: 'Residential', value: 38 },
    { name: 'Apartments', value: 27 },
    { name: 'Commercial', value: 18 },
    { name: 'Luxury', value: 17 },
  ],
  availability: [
    { price: '10L', available: 42 },
    { price: '30L', available: 79 },
    { price: '50L', available: 118 },
    { price: '70L', available: 92 },
    { price: '1Cr', available: 67 },
    { price: '2Cr', available: 38 },
    { price: '3Cr', available: 24 },
  ],
  feature_weights: [
    { name: 'Location Score', value: 34 },
    { name: 'Square Footage', value: 29 },
    { name: 'Bedrooms', value: 16 },
    { name: 'Bathrooms', value: 11 },
    { name: 'Year Built', value: 6 },
    { name: 'Amenities Index', value: 4 },
  ],
};

function formatCompactPrice(value) {
  if (!Number.isFinite(value)) return 'Rs 0';
  if (value >= 10000000) return `Rs ${(value / 10000000).toFixed(2)}Cr`;
  return `Rs ${(value / 100000).toFixed(1)}L`;
}

function KpiCard({ label, value, trend, positive = true }) {
  return (
    <div className="relative overflow-hidden rounded-lg border border-panelBorder bg-black/30 p-3.5">
      <div className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-neonBlue via-neonPurple to-neonGreen" />
      <div className="text-[10px] font-bold uppercase tracking-[0.18em] text-textMuted">{label}</div>
      <div className="mt-3 font-mono text-[21px] font-black text-white">{value}</div>
      <div className={`mt-2 inline-flex items-center gap-1 rounded-full px-2 py-1 font-mono text-[10px] ${positive ? 'bg-neonGreen/10 text-neonGreen' : 'bg-red-500/10 text-red-300'}`}>
        {positive ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
        {trend}
      </div>
    </div>
  );
}

export default function SidebarCharts() {
  const [analytics, setAnalytics] = useState(fallbackAnalytics);

  useEffect(() => {
    axios.get(`${API_BASE}/analytics`)
      .then((res) => setAnalytics({ ...fallbackAnalytics, ...res.data }))
      .catch(() => setAnalytics(fallbackAnalytics));
  }, []);

  const heatmap = useMemo(() => [1, 3, 5, 2, 8, 9, 6, 4, 7, 10, 6, 3, 5, 9, 2, 4, 8, 7, 6, 5, 10, 3, 6, 9, 4, 7, 8, 5], []);
  const maxWeight = Math.max(...analytics.feature_weights.map((item) => item.value));

  return (
    <aside className="relative z-40 h-full w-[300px] shrink-0 overflow-y-auto border-r border-neonBlue/10 bg-darkBg/55 p-4 custom-scrollbar">
      <section className="grid grid-cols-2 gap-2.5">
        <KpiCard label="Avg Price" value={formatCompactPrice(analytics.kpis.avg_price)} trend="+8.2%" />
        <KpiCard label="Properties" value={analytics.kpis.properties.toLocaleString('en-IN')} trend="+3.4%" />
        <KpiCard label="Scraped Records" value={`${(analytics.kpis.scraped_records / 1000).toFixed(1)}K`} trend="+12%" />
        <KpiCard label="Model Accuracy" value={`${(analytics.kpis.model_accuracy * 100).toFixed(1)}%`} trend="-0.3%" positive={false} />
      </section>

      <section className="glass-panel mt-4 rounded-lg p-4">
        <h3 className="mb-3 text-xs font-black uppercase tracking-[0.18em] text-textMuted">Distribution by Category</h3>
        <div className="h-40">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={analytics.category_distribution} innerRadius={44} outerRadius={64} paddingAngle={5} dataKey="value" stroke="none">
                {analytics.category_distribution.map((entry, index) => (
                  <Cell key={entry.name} fill={colors[index % colors.length]} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ background: '#0c1526', border: '1px solid rgba(255,255,255,.12)', borderRadius: 8 }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="grid grid-cols-2 gap-2">
          {analytics.category_distribution.map((entry, index) => (
            <div key={entry.name} className="flex items-center gap-2 text-xs text-textMuted">
              <span className="h-2.5 w-2.5 rounded-full shadow-[0_0_12px_currentColor]" style={{ color: colors[index], background: colors[index] }} />
              {entry.name} {entry.value}%
            </div>
          ))}
        </div>
      </section>

      <section className="glass-panel mt-4 rounded-lg p-4">
        <h3 className="mb-3 text-xs font-black uppercase tracking-[0.18em] text-textMuted">Housing Market Overview</h3>
        <div className="mb-2 grid grid-cols-7 gap-1.5 text-center text-[10px] text-textMuted">
          {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, index) => <span key={`${day}-${index}`}>{day}</span>)}
        </div>
        <div className="grid grid-cols-7 gap-1.5">
          {heatmap.map((level, index) => (
            <span
              key={index}
              className="aspect-square rounded border border-neonPurple/10 transition hover:-translate-y-0.5 hover:shadow-[0_0_16px_rgba(168,85,247,.35)]"
              style={{ background: level > 8 ? '#a855f7' : `rgba(168, 85, 247, ${0.06 + level * 0.08})` }}
              title={`Activity level ${level}`}
            />
          ))}
        </div>
      </section>

      <section className="glass-panel mt-4 rounded-lg p-4">
        <h3 className="mb-3 text-xs font-black uppercase tracking-[0.18em] text-textMuted">Property Availability by Price</h3>
        <div className="h-36">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={analytics.availability}>
              <defs>
                <linearGradient id="availabilityFill" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="#00b4ff" stopOpacity={0.46} />
                  <stop offset="100%" stopColor="#00b4ff" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="price" tick={{ fontSize: 10, fill: '#8190a8' }} tickLine={false} axisLine={false} interval="preserveStartEnd" />
              <Tooltip contentStyle={{ background: '#0c1526', border: '1px solid rgba(255,255,255,.12)', borderRadius: 8 }} />
              <Area type="monotone" dataKey="available" stroke="#00b4ff" strokeWidth={3} fill="url(#availabilityFill)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </section>

      <section className="glass-panel mt-4 rounded-lg p-4">
        <h3 className="mb-3 text-xs font-black uppercase tracking-[0.18em] text-textMuted">Regression Feature Weights</h3>
        <div className="space-y-3">
          {analytics.feature_weights.map((feature) => (
            <div key={feature.name}>
              <div className="mb-1.5 flex items-center justify-between text-xs">
                <span className="text-slate-200">{feature.name}</span>
                <span className="font-mono text-textMuted">{feature.value}%</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-neonBlue to-neonPurple shadow-[0_0_16px_rgba(0,180,255,.42)] transition-all"
                  style={{ width: `${(feature.value / maxWeight) * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>
    </aside>
  );
}
