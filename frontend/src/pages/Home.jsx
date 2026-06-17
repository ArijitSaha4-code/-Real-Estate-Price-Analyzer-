import React from 'react';
import { motion } from 'framer-motion';
import { Brain, MapPin, TrendingUp, Map, LineChart, Zap, ArrowRight } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card, CardContent } from '../components/ui/Card';
import { useNavigate } from 'react-router-dom';

export default function Home() {
  const navigate = useNavigate();
  
  const features = [
    { icon: Brain, title: "AI Price Prediction", desc: "Machine learning models trained on vast historical data." },
    { icon: MapPin, title: "Location Intelligence", desc: "Hyper-local insights mapping exact neighborhoods." },
    { icon: TrendingUp, title: "Market Trend Analysis", desc: "Track appreciation rates and investment viability." },
    { icon: Map, title: "Interactive Map", desc: "Visual representation of prime real estate hubs." },
    { icon: LineChart, title: "Regression Model", desc: "Robust Multiple Linear Regression backend." },
    { icon: Zap, title: "Instant Results", desc: "Sub-second inference times for immediate insights." }
  ];

  return (
    <div className="min-h-full">
      <section className="relative overflow-hidden pt-24 pb-32">
        <div className="absolute inset-0 z-0 opacity-20 pointer-events-none" 
             style={{ backgroundImage: 'radial-gradient(#4f46e5 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
        
        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block mb-6 px-4 py-1.5 rounded-full border border-primary/20 bg-primary/5 text-primary text-sm font-semibold tracking-wide uppercase"
          >
            EstateAI v2.0 Live
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8 text-slate-900"
          >
            Predict Property Prices <br/> with <span className="text-gradient">Artificial Intelligence</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-slate-600 max-w-2xl mx-auto mb-10"
          >
            Estimate house prices instantly using Machine Learning based on location, area, bedrooms, bathrooms, amenities, and market trends.
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex justify-center gap-4"
          >
            <Button size="lg" variant="gradient" onClick={() => navigate('/predict')}>
              Predict Price <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button size="lg" variant="outline" onClick={() => navigate('/analytics')}>
              Explore Market
            </Button>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-white/40 border-t border-white/50 backdrop-blur-md relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Enterprise-Grade Features</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">Everything you need to make informed real estate investments, powered by a robust Python Flask backend and modern React frontend.</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -5 }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <Card className="h-full border-slate-200/50 hover:border-primary/30 transition-colors bg-white/60">
                  <CardContent className="p-8">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6 text-primary">
                      <feature.icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-2">{feature.title}</h3>
                    <p className="text-slate-600">{feature.desc}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
