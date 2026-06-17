import React, { Suspense, lazy } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import TopBar from '../components/TopBar';

const CityScene = lazy(() => import('../scene/CityScene'));

export default function MainLayout() {
  return (
    <div className="flex h-screen w-screen overflow-hidden bg-background relative">
      {/* Background Noise */}
      <div className="bg-noise"></div>
      
      {/* 1. Sidebar (Fixed) */}
      <Sidebar />
      
      {/* 2. Left Dashboard Panel (Scrollable) */}
      <div className="flex flex-col w-full md:w-[450px] lg:w-[500px] z-10 glass-panel border-r border-panel-border border-y-0 border-l-0 shadow-[20px_0_50px_rgba(0,0,0,0.5)] relative shrink-0 transition-all duration-300">
        <TopBar />
        <main className="flex-1 overflow-y-auto p-6 custom-scrollbar relative">
          {/* Framer motion page transitions can be added in the Outlet's children */}
          <Outlet />
        </main>
      </div>

      {/* 3. Right 3D Scene (Takes remaining space) */}
      <div className="flex-1 relative bg-[#03050c]">
        {/* Soft radial gradient behind the 3D scene for depth */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,212,255,0.05)_0%,transparent_70%)] pointer-events-none"></div>
        <Suspense fallback={<div className="flex items-center justify-center h-full w-full text-primary animate-pulse">Initializing 3D Environment...</div>}>
          <CityScene />
        </Suspense>
      </div>
    </div>
  );
}
