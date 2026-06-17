import React from 'react';
import { motion } from 'framer-motion';
import AnalyticsCards from '../components/AnalyticsCards';
import Charts from '../components/Charts';

export default function Analytics() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.4 }}
    >
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-text-main tracking-tight">Deep Analytics</h2>
        <p className="text-sm text-text-muted mt-1">Comprehensive market trends and data.</p>
      </div>
      <AnalyticsCards />
      <Charts />
    </motion.div>
  );
}
