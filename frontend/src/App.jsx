import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Sidebar } from './components/Sidebar';
import { Navbar } from './components/Navbar';
import { Dashboard } from './pages/Dashboard';

// Lazy-loaded pages
const PAGE_TITLES = {
  '/': 'Dashboard',
  '/predict': 'Predict Price',
  '/map': 'Map Explorer',
  '/analytics': 'Analytics',
  '/properties': 'Properties',
  '/history': 'History',
  '/favorites': 'Favorites',
  '/admin': 'Admin Panel',
  '/settings': 'Settings',
};

const PlaceholderPage = ({ name }) => (
  <div className="flex-1 flex items-center justify-center h-full">
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="text-center"
    >
      <div className="w-20 h-20 rounded-3xl mx-auto mb-5 flex items-center justify-center animate-pulse-glow"
        style={{ background: 'linear-gradient(135deg, rgba(139,92,246,0.3), rgba(59,130,246,0.2))', border: '1px solid rgba(139,92,246,0.3)' }}>
        <span className="text-3xl">🏗️</span>
      </div>
      <h2 className="text-xl font-bold text-white mb-2">{name}</h2>
      <p className="text-sm text-white/40">This page is being built. Coming soon!</p>
    </motion.div>
  </div>
);

function AppInner() {
  const location = useLocation();
  const title = PAGE_TITLES[location.pathname] || 'Dashboard';

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Navbar title={title} />
        <main className="flex-1 overflow-hidden px-5 pb-5 min-h-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="h-full"
            >
              <Routes location={location}>
                <Route path="/" element={<Dashboard />} />
                <Route path="/predict" element={<Dashboard />} />
                <Route path="/map" element={<PlaceholderPage name="Map Explorer" />} />
                <Route path="/analytics" element={<PlaceholderPage name="Analytics" />} />
                <Route path="/properties" element={<PlaceholderPage name="Properties" />} />
                <Route path="/history" element={<PlaceholderPage name="History" />} />
                <Route path="/favorites" element={<PlaceholderPage name="Favorites" />} />
                <Route path="/admin" element={<PlaceholderPage name="Admin Panel" />} />
                <Route path="/settings" element={<PlaceholderPage name="Settings" />} />
              </Routes>
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppInner />
    </BrowserRouter>
  );
}
