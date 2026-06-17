import React from 'react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, PieChart, Pie, Cell, LineChart, Line 
} from 'recharts';
import { motion } from 'framer-motion';

const dataTrend = [
  { name: 'Jan', price: 4000 },
  { name: 'Feb', price: 4200 },
  { name: 'Mar', price: 4100 },
  { name: 'Apr', price: 4600 },
  { name: 'May', price: 5100 },
  { name: 'Jun', price: 5900 },
];

const dataLoc = [
  { name: 'North', val: 40 },
  { name: 'South', val: 30 },
  { name: 'East', val: 20 },
  { name: 'West', val: 10 },
];

const COLORS = ['#00D4FF', '#FF3EBF', '#8B5CF6', '#F59E0B'];

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass-panel p-3 rounded-lg border border-primary/30 shadow-[0_0_15px_rgba(0,212,255,0.2)]">
        <p className="text-text-main font-semibold mb-1">{label || payload[0].name}</p>
        <p className="text-primary text-sm font-bold">
          {payload[0].value.toLocaleString()}
        </p>
      </div>
    );
  }
  return null;
};

export default function Charts() {
  return (
    <div className="grid grid-cols-1 gap-6 mb-6">
      
      {/* Area Chart: Price Trend */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="glass-card p-5 h-64"
      >
        <h3 className="text-sm font-semibold text-text-muted mb-4 tracking-wider uppercase">Price Trend Overview</h3>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={dataTrend}>
            <defs>
              <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#00D4FF" stopOpacity={0.4}/>
                <stop offset="95%" stopColor="#00D4FF" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
            <XAxis dataKey="name" stroke="#8189a1" fontSize={12} tickLine={false} axisLine={false} />
            <YAxis stroke="#8189a1" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(val) => `₹${val/1000}k`} />
            <Tooltip content={<CustomTooltip />} />
            <Area type="monotone" dataKey="price" stroke="#00D4FF" strokeWidth={3} fillOpacity={1} fill="url(#colorPrice)" />
          </AreaChart>
        </ResponsiveContainer>
      </motion.div>

      {/* Two smaller charts side by side */}
      <div className="grid grid-cols-2 gap-4 h-56">
        
        {/* Pie Chart: Distribution */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4 }}
          className="glass-card p-4 flex flex-col"
        >
          <h3 className="text-xs font-semibold text-text-muted mb-2 tracking-wider uppercase">Market Share</h3>
          <div className="flex-1">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={dataLoc}
                  innerRadius={30}
                  outerRadius={50}
                  paddingAngle={5}
                  dataKey="val"
                  stroke="none"
                >
                  {dataLoc.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} style={{ filter: `drop-shadow(0px 0px 5px ${COLORS[index % COLORS.length]})` }} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Bar Chart: Comparisons */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5 }}
          className="glass-card p-4 flex flex-col"
        >
          <h3 className="text-xs font-semibold text-text-muted mb-2 tracking-wider uppercase">Zonal Demand</h3>
          <div className="flex-1">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dataLoc}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis dataKey="name" stroke="#8189a1" fontSize={10} tickLine={false} axisLine={false} />
                <Tooltip cursor={{ fill: 'rgba(255,255,255,0.05)' }} content={<CustomTooltip />} />
                <Bar dataKey="val" fill="#FF3EBF" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
