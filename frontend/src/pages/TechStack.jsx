import React from 'react';
import { Card, CardContent } from '../components/ui/Card';
import { motion } from 'framer-motion';

export default function TechStack() {
  const tech = [
    { name: "React.js", category: "Frontend", color: "text-blue-500" },
    { name: "Tailwind CSS", category: "Frontend", color: "text-cyan-500" },
    { name: "Python Flask", category: "Backend", color: "text-slate-800" },
    { name: "Scikit-learn", category: "Machine Learning", color: "text-orange-500" },
    { name: "Pandas", category: "Data Science", color: "text-indigo-800" },
    { name: "NumPy", category: "Data Science", color: "text-blue-600" },
    { name: "BeautifulSoup", category: "Scraping", color: "text-slate-600" },
    { name: "Selenium", category: "Scraping", color: "text-green-500" },
    { name: "Recharts", category: "Visualization", color: "text-purple-500" }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-extrabold text-slate-900 mb-4">Built with Modern Tech</h1>
        <p className="text-xl text-slate-600">The powerful stack behind our real estate AI platform.</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {tech.map((item, idx) => (
          <motion.div 
            key={idx}
            whileHover={{ scale: 1.05 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.05 }}
          >
            <Card className="h-full flex flex-col items-center justify-center p-8 text-center hover:border-primary/20 transition-colors">
              <h3 className={`text-xl font-bold mb-2 ${item.color}`}>{item.name}</h3>
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 bg-slate-100 px-3 py-1 rounded-full">{item.category}</span>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
