import React from 'react';
import { motion } from 'framer-motion';
import AIPredictionPanel from '../components/AIPredictionPanel';

export default function Predictor() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.4 }}
    >
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-text-main tracking-tight">AI Price Prediction</h2>
        <p className="text-sm text-text-muted mt-1">Standalone predictive modeling engine.</p>
      </div>
      <AIPredictionPanel />
    </motion.div>
  );
}
