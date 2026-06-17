import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Download } from 'lucide-react';
import jsPDF from 'jspdf';
import 'jspdf-autotable';
import toast from 'react-hot-toast';

const API_BASE = 'http://localhost:8000';

export default function History() {
  const [history, setHistory] = useState([]);

  const fetchHistory = async () => {
    try {
      const res = await axios.get(`${API_BASE}/history`);
      setHistory(res.data);
    } catch (err) {
      toast.error("Failed to load history");
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  const exportPDF = () => {
    const doc = new jsPDF();
    doc.text("Prediction History", 14, 15);
    const tableData = history.map(h => [
      new Date(h.timestamp).toLocaleDateString(),
      h.location,
      h.area,
      h.bedrooms,
      `Rs. ${(h.predicted_price/100000).toFixed(2)} L`
    ]);
    
    doc.autoTable({
      head: [['Date', 'Location', 'Area (sqft)', 'BHK', 'Predicted Price']],
      body: tableData,
      startY: 20,
    });
    doc.save('predictions.pdf');
    toast.success("PDF Exported");
  };

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-3xl font-bold flex items-center gap-3">
          <span className="w-2 h-8 bg-primary rounded-full neon-glow"></span>
          Saved Predictions
        </h2>
        <button onClick={exportPDF} className="flex items-center gap-2 bg-primary/10 border border-primary/30 text-primary px-4 py-2 rounded-lg hover:bg-primary/20 transition-colors">
          <Download className="w-4 h-4" /> Export PDF
        </button>
      </div>

      <div className="glass-card overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-white/10 bg-white/5">
              <th className="p-4 font-semibold text-secondary">Date</th>
              <th className="p-4 font-semibold text-secondary">Location</th>
              <th className="p-4 font-semibold text-secondary">Details</th>
              <th className="p-4 font-semibold text-secondary">Prediction</th>
              <th className="p-4 font-semibold text-secondary">Confidence</th>
            </tr>
          </thead>
          <tbody>
            {history.map((item) => (
              <tr key={item.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                <td className="p-4 font-mono text-sm text-secondary">{new Date(item.timestamp).toLocaleDateString()}</td>
                <td className="p-4">{item.location}</td>
                <td className="p-4 font-mono text-sm text-secondary">{item.area} sqft • {item.bedrooms} BHK</td>
                <td className="p-4 font-mono font-bold text-primary">₹{(item.predicted_price/100000).toFixed(2)} L</td>
                <td className="p-4">
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-16 bg-white/10 rounded-full overflow-hidden">
                      <div className="h-full bg-primary" style={{ width: `${item.confidence * 100}%` }}></div>
                    </div>
                    <span className="text-xs font-mono text-secondary">{(item.confidence * 100).toFixed(0)}%</span>
                  </div>
                </td>
              </tr>
            ))}
            {history.length === 0 && (
              <tr>
                <td colSpan="5" className="p-8 text-center text-secondary">No predictions saved yet.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
