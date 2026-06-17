import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Loader2, ArrowRight } from 'lucide-react';
import toast from 'react-hot-toast';

export default function AIPredictionPanel() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handlePredict = (e) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);
    
    // Simulate API Call
    setTimeout(() => {
      setResult({
        price: '₹ 1.25 Cr',
        confidence: '96%',
        trend: '+4.5% YoY',
        risk: 'Low',
        accuracy: '94.2%'
      });
      setLoading(false);
      toast.success("AI Analysis Complete");
    }, 2000);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6 }}
      className="glass-card p-5 relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
        <Sparkles size={100} />
      </div>

      <div className="flex items-center gap-2 mb-4">
        <Sparkles className="text-accent" size={20} />
        <h3 className="font-bold text-text-main tracking-wide">AI Engine Prediction</h3>
      </div>

      <form onSubmit={handlePredict} className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-[10px] text-text-muted uppercase tracking-wider mb-1 block">Location</label>
            <input type="text" placeholder="e.g. Indiranagar" className="w-full bg-[#050816]/50 border border-panel-border rounded-lg px-3 py-2 text-sm text-text-main focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent transition-all" required />
          </div>
          <div>
            <label className="text-[10px] text-text-muted uppercase tracking-wider mb-1 block">Square Feet</label>
            <input type="number" placeholder="1500" className="w-full bg-[#050816]/50 border border-panel-border rounded-lg px-3 py-2 text-sm text-text-main focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent transition-all" required />
          </div>
          <div>
            <label className="text-[10px] text-text-muted uppercase tracking-wider mb-1 block">Bedrooms</label>
            <input type="number" placeholder="3" className="w-full bg-[#050816]/50 border border-panel-border rounded-lg px-3 py-2 text-sm text-text-main focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent transition-all" required />
          </div>
          <div>
            <label className="text-[10px] text-text-muted uppercase tracking-wider mb-1 block">Property Age</label>
            <input type="number" placeholder="5" className="w-full bg-[#050816]/50 border border-panel-border rounded-lg px-3 py-2 text-sm text-text-main focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent transition-all" required />
          </div>
        </div>

        <button 
          type="submit" 
          disabled={loading}
          className="w-full relative overflow-hidden group rounded-lg p-[1px] mt-2"
        >
          <span className="absolute inset-0 bg-gradient-to-r from-accent to-secondary opacity-70 group-hover:opacity-100 transition-opacity duration-300 rounded-lg"></span>
          <div className="relative bg-[#050816] rounded-lg px-4 py-2 flex items-center justify-center gap-2 group-hover:bg-opacity-0 transition-all duration-300">
            {loading ? (
              <Loader2 className="animate-spin text-white" size={18} />
            ) : (
              <>
                <span className="text-sm font-semibold text-white">Generate Prediction</span>
                <ArrowRight size={16} className="text-white group-hover:translate-x-1 transition-transform" />
              </>
            )}
          </div>
        </button>
      </form>

      <AnimatePresence>
        {result && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-4 pt-4 border-t border-panel-border"
          >
            <div className="flex items-end justify-between mb-3">
              <div>
                <span className="text-[10px] text-text-muted uppercase tracking-wider">Est. Value</span>
                <div className="text-3xl font-bold text-gradient-accent">{result.price}</div>
              </div>
              <div className="text-right">
                <span className="text-[10px] text-text-muted uppercase tracking-wider">Confidence</span>
                <div className="text-lg font-semibold text-primary">{result.confidence}</div>
              </div>
            </div>
            
            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="bg-[#050816]/40 rounded p-2">
                <div className="text-[9px] text-text-muted uppercase">Trend</div>
                <div className="text-xs font-medium text-green-400">{result.trend}</div>
              </div>
              <div className="bg-[#050816]/40 rounded p-2">
                <div className="text-[9px] text-text-muted uppercase">Risk</div>
                <div className="text-xs font-medium text-primary">{result.risk}</div>
              </div>
              <div className="bg-[#050816]/40 rounded p-2">
                <div className="text-[9px] text-text-muted uppercase">Model Acc</div>
                <div className="text-xs font-medium text-secondary">{result.accuracy}</div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
