import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Database, RefreshCw } from 'lucide-react';
import toast from 'react-hot-toast';

const API_BASE = 'http://localhost:8000';

export default function WebScraping() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchScrapedData = async () => {
    try {
      const res = await axios.get(`${API_BASE}/scraped-data`);
      setData(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchScrapedData();
  }, []);

  const handleScrape = async () => {
    setLoading(true);
    try {
      await axios.post(`${API_BASE}/scrape`);
      toast.success("Scraping triggered successfully!");
      fetchScrapedData();
    } catch (err) {
      toast.error("Failed to scrape data");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-3xl font-bold flex items-center gap-3">
          <span className="w-2 h-8 bg-primary rounded-full neon-glow"></span>
          Live Market Data
        </h2>
        <button 
          onClick={handleScrape} disabled={loading}
          className="flex items-center gap-2 bg-primary text-black font-bold px-6 py-3 rounded-xl hover:opacity-90 transition-opacity neon-glow disabled:opacity-50"
        >
          <RefreshCw className={`w-5 h-5 ${loading ? 'animate-spin' : ''}`} /> 
          Fetch Latest Listings
        </button>
      </div>

      <div className="glass-card p-8 flex items-center gap-6 mb-8 bg-gradient-to-r from-primary/10 to-transparent">
        <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center border border-primary/50 neon-glow">
          <Database className="w-8 h-8 text-primary" />
        </div>
        <div>
          <h3 className="text-xl font-bold">Database Status</h3>
          <p className="text-secondary mt-1">
            Total Scraped Records: <span className="text-white font-mono">{data.length}</span>
          </p>
        </div>
      </div>

      <div className="glass-card overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-white/10 bg-white/5">
              <th className="p-4 font-semibold text-secondary">Location</th>
              <th className="p-4 font-semibold text-secondary">Details</th>
              <th className="p-4 font-semibold text-secondary">Price</th>
              <th className="p-4 font-semibold text-secondary">Source</th>
            </tr>
          </thead>
          <tbody>
            {data.map((item) => (
              <tr key={item.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                <td className="p-4">{item.location}</td>
                <td className="p-4 font-mono text-sm text-secondary">{item.area} sqft • {item.bedrooms} BHK</td>
                <td className="p-4 font-mono font-bold text-white">₹{(item.price/100000).toFixed(2)} L</td>
                <td className="p-4 text-sm">
                  <span className="bg-white/10 px-2 py-1 rounded text-secondary">{item.source}</span>
                </td>
              </tr>
            ))}
            {data.length === 0 && (
              <tr>
                <td colSpan="4" className="p-8 text-center text-secondary">No data scraped yet. Click 'Fetch Latest Listings'.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
