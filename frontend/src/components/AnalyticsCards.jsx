import React, { useEffect } from 'react';
import { motion, useMotionValue, useTransform, animate } from 'framer-motion';
import { Building, DollarSign, TrendingUp, Target, Activity, Flame } from 'lucide-react';

function AnimatedCounter({ value, prefix = "", suffix = "" }) {
  const count = useMotionValue(0);
  const rounded = useTransform(count, Math.round);
  const display = useTransform(rounded, (latest) => `${prefix}${latest.toLocaleString()}${suffix}`);

  useEffect(() => {
    const controls = animate(count, value, { duration: 2, ease: "easeOut" });
    return controls.stop;
  }, [value, count]);

  return <motion.span>{display}</motion.span>;
}

const metrics = [
  { id: 1, title: 'Total Listings', value: 12450, icon: <Building size={20} />, color: 'from-[#00D4FF] to-blue-600', shadow: 'shadow-[0_0_15px_rgba(0,212,255,0.3)]' },
  { id: 2, title: 'Avg Price', value: 8500000, prefix: '₹', icon: <DollarSign size={20} />, color: 'from-[#FF3EBF] to-pink-600', shadow: 'shadow-[0_0_15px_rgba(255,62,191,0.3)]' },
  { id: 3, title: 'Prediction Acc', value: 94, suffix: '%', icon: <Target size={20} />, color: 'from-[#8B5CF6] to-purple-600', shadow: 'shadow-[0_0_15px_rgba(139,92,246,0.3)]' },
  { id: 4, title: 'Demand Score', value: 88, suffix: '/100', icon: <Flame size={20} />, color: 'from-orange-400 to-red-500', shadow: 'shadow-[0_0_15px_rgba(249,115,22,0.3)]' },
];

export default function AnalyticsCards() {
  return (
    <div className="grid grid-cols-2 gap-4 mb-6">
      {metrics.map((metric, i) => (
        <motion.div
          key={metric.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1, duration: 0.5, ease: "easeOut" }}
          whileHover={{ scale: 1.03, translateY: -5 }}
          className={`glass-card p-4 flex flex-col relative overflow-hidden group border-t border-l border-white/10`}
        >
          {/* Background Glow */}
          <div className={`absolute -right-6 -top-6 w-24 h-24 bg-gradient-to-br ${metric.color} rounded-full blur-2xl opacity-20 group-hover:opacity-40 transition-opacity duration-500`}></div>
          
          <div className="flex items-center gap-3 mb-2">
            <div className={`p-2 rounded-lg bg-gradient-to-br ${metric.color} text-white ${metric.shadow}`}>
              {metric.icon}
            </div>
            <h3 className="text-sm font-medium text-text-muted">{metric.title}</h3>
          </div>
          
          <div className="text-2xl font-bold text-text-main tracking-tight mt-1">
            <AnimatedCounter value={metric.value} prefix={metric.prefix} suffix={metric.suffix} />
          </div>
        </motion.div>
      ))}
    </div>
  );
}
