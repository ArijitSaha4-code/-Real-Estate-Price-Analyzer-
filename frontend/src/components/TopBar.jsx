import React, { useState, useEffect } from 'react';
import { Bell, Search, Moon, User } from 'lucide-react';
import { motion } from 'framer-motion';

export default function TopBar() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header className="h-20 shrink-0 px-6 flex items-center justify-between border-b border-panel-border bg-background/50 backdrop-blur-md z-10 sticky top-0">
      
      {/* Search Area */}
      <div className="flex-1 max-w-md relative group">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Search className="h-5 w-5 text-text-muted group-focus-within:text-primary transition-colors" />
        </div>
        <input 
          type="text" 
          placeholder="Search locations, properties..." 
          className="w-full h-11 bg-panel border border-panel-border rounded-xl pl-10 pr-4 text-sm text-text-main placeholder:text-text-muted focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary shadow-inner transition-all duration-300"
        />
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-4 ml-4">
        
        {/* Live Clock */}
        <div className="hidden sm:flex flex-col items-end mr-4">
          <span className="text-sm font-semibold text-text-main tracking-wider">
            {time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
          </span>
          <span className="text-[10px] text-text-muted uppercase tracking-widest font-mono">
            Live Server Time
          </span>
        </div>

        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="w-10 h-10 rounded-xl glass-card flex items-center justify-center text-text-muted hover:text-primary hover:border-primary/50 transition-colors"
          aria-label="Toggle Dark Mode"
        >
          <Moon size={18} />
        </motion.button>

        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="w-10 h-10 rounded-xl glass-card flex items-center justify-center text-text-muted hover:text-accent hover:border-accent/50 transition-colors relative"
          aria-label="Notifications"
        >
          <Bell size={18} />
          <span className="absolute top-2 right-2 w-2 h-2 bg-accent rounded-full animate-pulse shadow-[0_0_8px_#FF3EBF]"></span>
        </motion.button>

        <motion.div 
          whileHover={{ scale: 1.05 }}
          className="w-10 h-10 rounded-xl bg-gradient-to-tr from-primary to-secondary p-[1px] cursor-pointer shadow-[0_0_15px_rgba(139,92,246,0.3)]"
        >
          <div className="w-full h-full bg-[#050816] rounded-xl flex items-center justify-center overflow-hidden">
            <User size={18} className="text-white/80" />
          </div>
        </motion.div>
        
      </div>
    </header>
  );
}
