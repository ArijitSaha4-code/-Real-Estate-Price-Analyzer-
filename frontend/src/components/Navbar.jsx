import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Bell, Search, User, Sparkles } from 'lucide-react';

export const Navbar = ({ title = 'Dashboard' }) => {
  const [scrolled, setScrolled] = useState(false);
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', h);
    const t = setInterval(() => setTime(new Date()), 60000);
    return () => { window.removeEventListener('scroll', h); clearInterval(t); };
  }, []);

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="h-16 flex items-center px-6 gap-4 flex-shrink-0 z-30"
      style={{
        background: scrolled ? 'rgba(5,8,22,0.9)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(255,255,255,0.05)' : '1px solid transparent',
        transition: 'all 300ms',
      }}
    >
      {/* Title */}
      <div className="flex-1">
        <h1 className="text-base font-bold text-white">{title}</h1>
        <p className="text-xs text-white/35">
          {time.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' })}
        </p>
      </div>

      {/* Search */}
      <div className="relative hidden md:flex items-center gap-2 rounded-xl px-3 py-2 w-56"
        style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}>
        <Search size={14} className="text-white/30 flex-shrink-0" />
        <input
          placeholder="Search location…"
          className="bg-transparent text-sm text-white placeholder-white/25 outline-none flex-1 w-full"
        />
      </div>

      {/* AI badge */}
      <div className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-xl"
        style={{
          background: 'linear-gradient(135deg, rgba(139,92,246,0.2), rgba(59,130,246,0.15))',
          border: '1px solid rgba(139,92,246,0.25)',
        }}>
        <Sparkles size={12} className="text-primary-purple" />
        <span className="text-xs font-semibold text-gradient">AI Powered</span>
      </div>

      {/* Notifications */}
      <button className="relative w-8 h-8 rounded-xl flex items-center justify-center"
        style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.07)' }}>
        <Bell size={15} className="text-white/60" />
        <span className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full bg-primary-purple" />
      </button>

      {/* Avatar */}
      <div className="w-8 h-8 rounded-xl flex items-center justify-center cursor-pointer animate-gradient"
        style={{ background: 'linear-gradient(135deg, #7c3aed, #4f46e5)', backgroundSize: '200% 200%' }}>
        <User size={14} className="text-white" />
      </div>
    </motion.header>
  );
};
