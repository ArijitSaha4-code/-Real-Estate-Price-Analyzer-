import { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard, Sparkles, Map, BarChart3, Building2,
  History, Heart, Settings, Shield, ChevronLeft, Home, Zap
} from 'lucide-react';

const NAV_ITEMS = [
  { to: '/',          icon: LayoutDashboard, label: 'Dashboard'   },
  { to: '/predict',   icon: Sparkles,        label: 'Predict'     },
  { to: '/map',       icon: Map,             label: 'Map Explorer'},
  { to: '/analytics', icon: BarChart3,       label: 'Analytics'   },
  { to: '/properties',icon: Building2,       label: 'Properties'  },
  { to: '/history',   icon: History,         label: 'History'     },
  { to: '/favorites', icon: Heart,           label: 'Favorites'   },
];

const BOTTOM_ITEMS = [
  { to: '/admin',    icon: Shield,   label: 'Admin'    },
  { to: '/settings', icon: Settings, label: 'Settings' },
];

export const Sidebar = () => {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();

  return (
    <motion.aside
      animate={{ width: collapsed ? 64 : 220 }}
      transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
      className="flex-shrink-0 h-full flex flex-col relative z-20"
      style={{
        background: 'rgba(8, 10, 24, 0.9)',
        borderRight: '1px solid rgba(255,255,255,0.05)',
        backdropFilter: 'blur(20px)',
      }}
    >
      {/* Logo */}
      <div className="flex items-center gap-3 p-4 mb-2">
        <div className="w-9 h-9 rounded-xl flex-shrink-0 flex items-center justify-center animate-gradient"
          style={{ background: 'linear-gradient(135deg, #7c3aed, #4f46e5, #0ea5e9)', backgroundSize: '200% 200%' }}>
          <Home size={16} className="text-white" />
        </div>
        <AnimatePresence>
          {!collapsed && (
            <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }}>
              <span className="font-bold text-sm text-white leading-none">AI Real Estate</span>
              <p className="text-[10px] text-white/40 leading-none mt-0.5">Price Analyzer</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Collapse button */}
      <motion.button
        onClick={() => setCollapsed(c => !c)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="absolute -right-3 top-14 w-6 h-6 rounded-full flex items-center justify-center z-30"
        style={{
          background: 'rgba(14,18,36,0.95)',
          border: '1px solid rgba(255,255,255,0.1)',
          boxShadow: '0 2px 8px rgba(0,0,0,0.4)',
        }}
      >
        <motion.div animate={{ rotate: collapsed ? 180 : 0 }} transition={{ duration: 0.3 }}>
          <ChevronLeft size={12} className="text-white/60" />
        </motion.div>
      </motion.button>

      {/* Nav items */}
      <nav className="flex-1 px-2 space-y-0.5">
        {NAV_ITEMS.map(({ to, icon: Icon, label }) => {
          const isActive = location.pathname === to;
          return (
            <NavLink key={to} to={to}>
              <motion.div
                whileHover={{ x: collapsed ? 0 : 4 }}
                className={`sidebar-item ${isActive ? 'active' : ''}`}
                style={{ justifyContent: collapsed ? 'center' : 'flex-start' }}
              >
                <Icon size={17} className={isActive ? 'text-primary-purple' : ''} />
                <AnimatePresence>
                  {!collapsed && (
                    <motion.span
                      initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }}
                      className="text-sm"
                    >
                      {label}
                    </motion.span>
                  )}
                </AnimatePresence>
                {isActive && !collapsed && (
                  <motion.div
                    layoutId="active-indicator"
                    className="ml-auto w-1.5 h-1.5 rounded-full bg-primary-purple"
                  />
                )}
              </motion.div>
            </NavLink>
          );
        })}
      </nav>

      {/* Bottom items */}
      <div className="px-2 pb-4 space-y-0.5 border-t border-white/[0.04] pt-3">
        {BOTTOM_ITEMS.map(({ to, icon: Icon, label }) => {
          const isActive = location.pathname === to;
          return (
            <NavLink key={to} to={to}>
              <div
                className={`sidebar-item ${isActive ? 'active' : ''}`}
                style={{ justifyContent: collapsed ? 'center' : 'flex-start' }}
              >
                <Icon size={16} />
                <AnimatePresence>
                  {!collapsed && (
                    <motion.span
                      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                      className="text-sm"
                    >
                      {label}
                    </motion.span>
                  )}
                </AnimatePresence>
              </div>
            </NavLink>
          );
        })}
      </div>
    </motion.aside>
  );
};
