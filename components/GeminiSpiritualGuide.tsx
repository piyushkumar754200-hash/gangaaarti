
import React, { useState } from 'react';
import { getSpiritualInsight } from '../services/geminiService';

const GeminiSpiritualGuide: React.FC = () => {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [insight, setInsight] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    
    setLoading(true);
    const response = await getSpiritualInsight(input);
    setInsight(response);
    setLoading(false);
    setInput('');
  };

  return (
    <div className="bg-deep-blue text-white rounded-3xl p-8 shadow-2xl relative overflow-hidden group">
      <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-32 w-32" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
      </div>

      <div className="relative z-10">
        <h3 className="text-2xl font-bold font-spiritual mb-2 flex items-center space-x-2">
          <span>✨</span>
          <span>Spiritual AI Guide</span>
        </h3>
        <p className="text-slate-300 mb-6 text-sm">Ask about the significance of Aarti, local traditions, or spiritual guidance.</p>
        
        {insight && (
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 mb-6 border border-white/20 animate-fade-in">
            <p className="text-slate-100 italic font-light leading-relaxed">"{insight}"</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-3">
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="e.g., Why is Ganga Aarti performed?"
            className="flex-1 bg-white/10 border border-white/20 rounded-xl px-4 py-3 outline-none focus:bg-white/20 transition-all placeholder:text-white/40"
          />
          <button 
            disabled={loading}
            className="bg-gold text-deep-blue px-6 py-3 rounded-xl font-bold shadow-lg hover:bg-amber-400 transition-colors disabled:opacity-50"
          >
            {loading ? 'Seeking Wisdom...' : 'Ask Guide'}
          </button>
        </form>
      </div>

      <style>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 0.5s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default GeminiSpiritualGuide;
