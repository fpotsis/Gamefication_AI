
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Theme } from '../types';

const THEME_CONFIG = [
  { theme: Theme.MOBILE, icon: '📱', color: 'from-blue-500 to-blue-700', description: 'Giga Unlimited power!' },
  { theme: Theme.INTERNET, icon: '🌐', color: 'from-green-500 to-emerald-700', description: 'Fiber to the people.' },
  { theme: Theme.TV, icon: '📺', color: 'from-purple-500 to-indigo-700', description: 'HBO, Disney & more.' },
  { theme: Theme.DEVICES, icon: '🎧', color: 'from-yellow-400 to-orange-600', description: 'Gadgets galore!' },
  { theme: Theme.BUSINESS, icon: '💼', color: 'from-slate-500 to-slate-800', description: 'Pro solutions only.' },
  { theme: Theme.OFFERS, icon: '🔥', color: 'from-red-500 to-rose-700', description: 'The best deals.' },
];

export const ThemeSelection: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="space-y-12 py-6">
      <div className="text-center space-y-4">
        <h2 className="text-6xl font-black text-gray-900 tracking-tighter animate-float">
          PICK YOUR <span className="text-vodafone-red">ARENA!</span>
        </h2>
        <p className="text-gray-500 text-xl font-medium">Which Vodafone domain do you master?</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 px-2">
        {THEME_CONFIG.map(({ theme, icon, color, description }) => (
          <button
            key={theme}
            onClick={() => navigate(`/quiz/${encodeURIComponent(theme)}`)}
            className="group relative bg-white p-1 rounded-[2rem] shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 text-left overflow-hidden"
          >
            <div className={`absolute inset-0 bg-gradient-to-br ${color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>
            <div className="p-8 relative z-10 flex flex-col h-full">
              <div className={`w-16 h-16 bg-gradient-to-br ${color} rounded-2xl flex items-center justify-center text-4xl shadow-lg mb-6 group-hover:rotate-12 group-hover:scale-110 transition-all duration-500`}>
                {icon}
              </div>
              <h3 className="text-2xl font-black text-gray-900 mb-2">{theme}</h3>
              <p className="text-gray-400 font-medium mb-6 flex-grow">{description}</p>
              
              <div className="flex items-center justify-between mt-auto">
                <span className="text-xs font-black uppercase tracking-widest text-vodafone-red bg-red-50 px-3 py-1 rounded-full">5 Battles</span>
                <div className="w-10 h-10 rounded-full border-2 border-vodafone-red flex items-center justify-center group-hover:bg-vodafone-red group-hover:text-white transition-colors duration-300">
                  <span className="font-bold">➜</span>
                </div>
              </div>
            </div>
          </button>
        ))}
      </div>

      <div className="mt-16 bg-gradient-to-r from-gray-900 to-black p-8 rounded-[2.5rem] shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6 border-4 border-vodafone-red neon-border">
        <div className="text-center md:text-left">
          <h4 className="font-black text-3xl text-white">THE LEADERBOARD AWAITS</h4>
          <p className="text-gray-400 font-medium text-lg">Are you the #1 Manager this week?</p>
        </div>
        <button 
          onClick={() => navigate('/leaderboard')}
          className="px-10 py-4 vodafone-red text-white font-black text-xl rounded-2xl hover:scale-105 active:scale-95 transition-all shadow-xl shadow-red-900/40"
        >
          VIEW HALL OF FAME 🏆
        </button>
      </div>
    </div>
  );
};
