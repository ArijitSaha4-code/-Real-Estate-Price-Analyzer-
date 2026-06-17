import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { Map, Calculator, BarChart3, Database, History, Globe, Info, Cpu, Home } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Layout() {
  const navItems = [
    { path: '/', label: 'Map', icon: <Map className="w-4 h-4" /> },
    { path: '/predict', label: 'Predictor', icon: <Calculator className="w-4 h-4" /> },
    { path: '/analytics', label: 'Analytics', icon: <BarChart3 className="w-4 h-4" /> },
    { path: '/dataset', label: 'Dataset', icon: <Database className="w-4 h-4" /> },
    { path: '/history', label: 'History', icon: <History className="w-4 h-4" /> },
    { path: '/scraping', label: 'Web Scraping', icon: <Globe className="w-4 h-4" /> },
    { path: '/tech', label: 'Tech Stack', icon: <Cpu className="w-4 h-4" /> },
    { path: '/about', label: 'About', icon: <Info className="w-4 h-4" /> },
  ];

  return (
    <div className="min-h-screen flex flex-col text-textMain">
      <header className="sticky top-0 z-50 glass-panel border-b border-panelBorder shadow-md">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded bg-gradient-to-br from-primary to-secondary flex items-center justify-center glow-blue">
              <Home className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-lg tracking-wide text-glow-blue hidden sm:block">
              RE Analyzer
            </span>
          </div>

          <nav className="flex space-x-1 overflow-x-auto custom-scrollbar flex-1 justify-end">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-all duration-300 whitespace-nowrap ${
                    isActive
                      ? 'bg-primary/20 text-primary glow-blue border border-primary/30'
                      : 'text-textMuted hover:text-textMain hover:bg-white/5'
                  }`
                }
              >
                {item.icon}
                <span className="hidden lg:inline">{item.label}</span>
              </NavLink>
            ))}
          </nav>
        </div>
      </header>
      
      <main className="flex-1 overflow-x-hidden relative">
        <Outlet />
      </main>
    </div>
  );
}
