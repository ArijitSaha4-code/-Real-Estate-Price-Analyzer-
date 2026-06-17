import React, { useState } from 'react';
import { User } from 'lucide-react';

const tabs = ['Overview', 'Real Estate', 'Networks', 'Predictions'];

export default function TopNav() {
  const [activeTab, setActiveTab] = useState('Overview');

  return (
    <header className="relative z-50 flex h-[74px] w-full items-center justify-between gap-6 border-b border-neonBlue/15 bg-darkBg/85 px-6 backdrop-blur-2xl">
      <div className="flex min-w-[260px] items-center gap-3">
        <span className="pulse-dot h-4 w-4 rounded-full bg-neonBlue shadow-[0_0_24px_rgba(0,180,255,.9)]" />
        <div>
          <div className="text-lg font-black tracking-tight text-white">Real Estate Price Analyzer</div>
          <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-textMuted">Multiple Regression Engine</div>
        </div>
      </div>

      <nav className="hidden items-center gap-2 rounded-lg border border-panelBorder bg-white/[0.035] p-1 md:flex">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`rounded-md px-4 py-2.5 text-sm font-semibold transition-all ${
              activeTab === tab
                ? 'bg-[#0066cc] text-white shadow-[0_0_24px_rgba(0,102,204,.62)]'
                : 'text-textMuted hover:bg-white/5 hover:text-white'
            }`}
          >
            {tab}
          </button>
        ))}
      </nav>

      <div className="flex items-center gap-4">
        <div className="hidden rounded-full border border-neonGreen/30 bg-neonGreen/10 px-4 py-2 font-mono text-sm font-bold text-neonGreen shadow-[0_0_24px_rgba(0,255,136,.16)] sm:block">
          MODEL R2: 0.924
        </div>
        <button className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-neonBlue to-neonPurple font-bold text-white shadow-[0_0_26px_rgba(0,180,255,.28)]">
          <User className="h-5 w-5" />
        </button>
      </div>
    </header>
  );
}
