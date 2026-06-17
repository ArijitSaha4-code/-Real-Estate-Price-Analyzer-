import React, { useState } from 'react';
import { motion } from 'framer-motion';

export default function InputForm({ locations, onPredict, loading }) {
  const [formData, setFormData] = useState({
    location: '',
    total_sqft: 1000,
    bhk: 2,
    bath: 2
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.location) {
      alert("Please select a location");
      return;
    }
    onPredict({
      ...formData,
      total_sqft: Number(formData.total_sqft),
      bhk: Number(formData.bhk),
      bath: Number(formData.bath)
    });
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white dark:bg-slate-900 rounded-3xl shadow-xl shadow-slate-200/50 dark:shadow-none border border-slate-100 dark:border-slate-800 p-8"
    >
      <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
        Property Details
      </h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        
        <div className="space-y-2">
          <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300">Location</label>
          <select 
            name="location" 
            value={formData.location}
            onChange={handleChange}
            className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary/50 transition-all font-medium"
            required
          >
            <option value="" disabled>Select a location</option>
            {locations.map((loc, idx) => (
              <option key={idx} value={loc}>{loc}</option>
            ))}
          </select>
        </div>

        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300">Total Area (sqft)</label>
            <span className="font-mono bg-primary/10 text-primary px-3 py-1 rounded-lg text-sm font-bold">
              {formData.total_sqft} sqft
            </span>
          </div>
          <input 
            type="range" 
            name="total_sqft"
            min="300" max="10000" step="100"
            value={formData.total_sqft}
            onChange={handleChange}
            className="w-full accent-primary"
          />
          <input 
            type="number"
            name="total_sqft"
            value={formData.total_sqft}
            onChange={handleChange}
            className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary/50 transition-all font-mono"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300">BHK</label>
            <div className="flex bg-slate-50 dark:bg-slate-800 rounded-xl p-1 border border-slate-200 dark:border-slate-700">
              {[1, 2, 3, 4, 5, 6].map(num => (
                <button
                  key={num}
                  type="button"
                  onClick={() => setFormData(prev => ({ ...prev, bhk: num }))}
                  className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all ${formData.bhk === num ? 'bg-white dark:bg-slate-700 shadow-sm text-primary' : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'}`}
                >
                  {num}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300">Bathrooms</label>
            <div className="flex bg-slate-50 dark:bg-slate-800 rounded-xl p-1 border border-slate-200 dark:border-slate-700">
              {[1, 2, 3, 4, 5].map(num => (
                <button
                  key={num}
                  type="button"
                  onClick={() => setFormData(prev => ({ ...prev, bath: num }))}
                  className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all ${formData.bath === num ? 'bg-white dark:bg-slate-700 shadow-sm text-primary' : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'}`}
                >
                  {num}
                </button>
              ))}
            </div>
          </div>
        </div>

        <button 
          type="submit" 
          disabled={loading || locations.length === 0}
          className="w-full bg-gradient-to-r from-primary to-secondary hover:opacity-90 text-white font-bold text-lg py-4 rounded-xl shadow-lg shadow-primary/25 transition-all transform active:scale-95 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? (
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
              className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full"
            />
          ) : "Predict Price"}
        </button>
      </form>
    </motion.div>
  );
}
