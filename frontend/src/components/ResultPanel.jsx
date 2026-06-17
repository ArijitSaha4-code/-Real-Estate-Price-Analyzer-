import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, ShieldCheck } from 'lucide-react';

export default function ResultPanel({ result }) {
  
  const formatLakhs = (val) => {
    if (val >= 100) {
      return `₹${(val / 100).toFixed(2)} Cr`;
    }
    return `₹${val.toFixed(2)} L`;
  };

  return (
    <div className="bg-gradient-to-br from-primary to-secondary p-1 rounded-3xl shadow-xl shadow-primary/20">
      <div className="bg-white dark:bg-slate-900 rounded-[23px] p-8">
        <h3 className="text-xl font-bold text-slate-800 dark:text-slate-200 mb-6 flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-primary" />
          Prediction Results
        </h3>
        
        <div className="text-center mb-8">
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-2 uppercase tracking-wider">Estimated Value</p>
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', bounce: 0.5 }}
            className="text-5xl md:text-6xl font-extrabold font-mono bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent"
          >
            {formatLakhs(result.predicted_price)}
          </motion.div>
          <p className="text-sm text-slate-500 mt-2 font-mono">
            Range: {formatLakhs(result.price_low)} - {formatLakhs(result.price_high)}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-2xl text-center">
            <p className="text-sm font-semibold text-slate-500 dark:text-slate-400 mb-1">Price per sqft</p>
            <p className="text-2xl font-bold font-mono text-slate-800 dark:text-slate-100">
              ₹{Math.round(result.price_per_sqft).toLocaleString()}
            </p>
          </div>
          <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-2xl text-center">
            <p className="text-sm font-semibold text-slate-500 dark:text-slate-400 mb-1">Confidence</p>
            <div className="flex items-center justify-center gap-2">
              <ShieldCheck className="w-5 h-5 text-green-500" />
              <p className="text-2xl font-bold font-mono text-slate-800 dark:text-slate-100">
                {(result.confidence * 100).toFixed(0)}%
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
