import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Download, Search } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';

export default function Dataset() {
  const [data, setData] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    axios.get('http://localhost:8000/dataset')
      .then(res => setData(res.data))
      .catch(err => console.error(err));
  }, []);

  const filteredData = data.filter(item => 
    item.location.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const exportCSV = () => {
    const csvRows = [];
    const headers = ["Location", "Area (sqft)", "BHK", "Price", "Source"];
    csvRows.push(headers.join(","));

    filteredData.forEach(row => {
      csvRows.push([row.location, row.area, row.bedrooms, row.price, row.source].join(","));
    });

    const csvData = csvRows.join("\n");
    const blob = new Blob([csvData], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.setAttribute("hidden", "");
    a.setAttribute("href", url);
    a.setAttribute("download", "estate_dataset.csv");
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Scraped Dataset</h1>
          <p className="text-slate-600">Raw market data collected for model training.</p>
        </div>
        <div className="flex items-center gap-4 w-full md:w-auto">
          <div className="relative w-full md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <Input 
              className="pl-9" 
              placeholder="Search by location..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <Button variant="outline" onClick={exportCSV}><Download className="w-4 h-4 mr-2" /> CSV</Button>
        </div>
      </div>

      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/50">
                <th className="p-4 font-semibold text-slate-600">Location</th>
                <th className="p-4 font-semibold text-slate-600">Area (sqft)</th>
                <th className="p-4 font-semibold text-slate-600">BHK</th>
                <th className="p-4 font-semibold text-slate-600">Price (₹)</th>
                <th className="p-4 font-semibold text-slate-600">Source</th>
              </tr>
            </thead>
            <tbody>
              {filteredData.map((item, i) => (
                <tr key={i} className="border-b border-slate-100 hover:bg-slate-50/80 transition-colors">
                  <td className="p-4 text-slate-900">{item.location}</td>
                  <td className="p-4 text-slate-600">{item.area}</td>
                  <td className="p-4 text-slate-600">{item.bedrooms}</td>
                  <td className="p-4 font-medium text-slate-900">{(item.price/100000).toFixed(2)} L</td>
                  <td className="p-4">
                    <span className="bg-primary/10 text-primary px-2 py-1 rounded-md text-xs font-medium">{item.source}</span>
                  </td>
                </tr>
              ))}
              {filteredData.length === 0 && (
                <tr>
                  <td colSpan="5" className="p-8 text-center text-slate-500">No data available.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
