import React from 'react';
import { motion } from 'framer-motion';

export default function LoadingScreen() {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#050816]">
      <div className="flex flex-col items-center">
        {/* Neon spinning ring */}
        <motion.div
          className="w-16 h-16 border-4 border-transparent border-t-[#00D4FF] border-b-[#8B5CF6] rounded-full shadow-[0_0_15px_rgba(0,212,255,0.5)]"
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
        />
        
        {/* Pulsing text */}
        <motion.div 
          className="mt-6 text-[#e6e8ee] font-medium tracking-widest text-sm uppercase"
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          Initializing Environment
        </motion.div>

        {/* Loading Bar */}
        <div className="w-48 h-1 mt-4 bg-white/10 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-[#00D4FF] to-[#8B5CF6]"
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </div>
      </div>
    </div>
  );
}
