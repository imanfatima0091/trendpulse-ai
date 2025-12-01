import React, { useState } from 'react';
import { Trend, ScraperParams } from './types';
import SearchForm from './components/SearchForm';
import Dashboard from './components/Dashboard';
import { fetchTrends } from './services/geminiService';
import { Activity, Download, AlertCircle } from 'lucide-react';

const App: React.FC = () => {
  const [trends, setTrends] = useState<Trend[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (params: ScraperParams) => {
    setLoading(true);
    setError(null);
    try {
      const results = await fetchTrends(params);
      setTrends(results);
    } catch (err: any) {
      console.error(err);
      setError("Failed to fetch trends. Please check your API key and try again.");
    } finally {
      setLoading(false);
    }
  };

  const downloadJSON = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(trends, null, 2));
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute("href", dataStr);
    downloadAnchorNode.setAttribute("download", "trendpulse_data.json");
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
  };

  return (
    <div className="min-h-screen bg-[#0f172a] text-slate-200">
      
      {/* Navbar */}
      <nav className="border-b border-slate-800 bg-[#0f172a]/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <div className="bg-indigo-600 p-1.5 rounded-lg">
                <Activity className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
                TrendPulse Scraper
              </span>
            </div>
            {trends.length > 0 && (
              <button 
                onClick={downloadJSON}
                className="flex items-center gap-2 text-sm font-medium text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 px-4 py-2 rounded-lg transition-colors border border-slate-700"
              >
                <Download className="w-4 h-4" /> Export JSON
              </button>
            )}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        
        {/* Intro Section */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h1 className="text-4xl font-extrabold text-white mb-4 tracking-tight">
            Real-Time <span className="text-indigo-500">Trend Intelligence</span>
          </h1>
          <p className="text-slate-400 text-lg">
            Identify, extract, and structure trending topics from social media, news, and forums instantly.
            Made by Iman Fatima.
          </p>
        </div>

        {/* Error Banner */}
        {error && (
          <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-4 rounded-lg flex items-center gap-3">
            <AlertCircle className="w-5 h-5 flex-shrink-0" />
            <p>{error}</p>
          </div>
        )}

        {/* Search & Config */}
        <SearchForm onSearch={handleSearch} isLoading={loading} />

        {/* Results */}
        <div className="min-h-[400px]">
            <Dashboard trends={trends} />
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800 bg-[#0f172a] mt-12 py-8">
        <div className="max-w-7xl mx-auto px-4 text-center text-slate-500 text-sm">
          <p>© {new Date().getFullYear()} TrendPulse Scraper. Iman Fatima</p>
        </div>
      </footer>
    </div>
  );
};

export default App;