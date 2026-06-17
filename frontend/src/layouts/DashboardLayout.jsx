import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { Home, Calculator, TrendingUp, Database, FileText, Code2, Menu } from 'lucide-react';
import { Button } from '../components/ui/Button';

export default function DashboardLayout() {
  const navItems = [
    { name: 'Home', path: '/', icon: Home },
    { name: 'Predictor', path: '/predict', icon: Calculator },
    { name: 'Analytics', path: '/analytics', icon: TrendingUp },
    { name: 'Dataset', path: '/dataset', icon: Database },
    { name: 'About Model', path: '/about', icon: FileText },
    { name: 'Tech Stack', path: '/tech', icon: Code2 },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <header className="sticky top-0 z-50 w-full border-b border-white/40 bg-white/60 backdrop-blur-xl shadow-sm">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-primary to-secondary flex items-center justify-center text-white font-bold">
              AI
            </div>
            <span className="text-xl font-bold text-slate-900 tracking-tight">EstateAI</span>
          </div>
          
          <nav className="hidden md:flex items-center gap-6">
            {navItems.map(item => (
              <NavLink 
                key={item.name} 
                to={item.path}
                className={({isActive}) => `text-sm font-medium transition-colors ${isActive ? 'text-primary border-b-2 border-primary py-5' : 'text-slate-600 hover:text-primary py-5'}`}
              >
                {item.name}
              </NavLink>
            ))}
          </nav>
          
          <div className="flex items-center gap-4">
            <Button variant="outline" size="sm" className="hidden md:flex">Sign In</Button>
            <Button size="sm" variant="gradient" className="hidden md:flex">Get Started</Button>
            <button className="md:hidden p-2 text-slate-600"><Menu/></button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-6 h-6 rounded bg-primary flex items-center justify-center text-white text-xs font-bold">AI</div>
              <span className="text-lg font-bold text-white">EstateAI</span>
            </div>
            <p className="text-sm">Smart Real Estate Price Predictor powered by Machine Learning and Flask.</p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Product</h4>
            <ul className="space-y-2 text-sm">
              <li><NavLink to="/predict" className="hover:text-white transition-colors">Predict Price</NavLink></li>
              <li><NavLink to="/analytics" className="hover:text-white transition-colors">Analytics</NavLink></li>
              <li><NavLink to="/dataset" className="hover:text-white transition-colors">Dataset</NavLink></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Resources</h4>
            <ul className="space-y-2 text-sm">
              <li><NavLink to="/about" className="hover:text-white transition-colors">About Model</NavLink></li>
              <li><NavLink to="/tech" className="hover:text-white transition-colors">Tech Stack</NavLink></li>
              <li><a href="#" className="hover:text-white transition-colors">GitHub</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li>Privacy Policy</li>
              <li>Terms of Service</li>
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
}
