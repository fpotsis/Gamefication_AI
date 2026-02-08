
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Store } from '../services/store';
import { Language } from '../types';
import { CORRECT_REACTIONS } from '../constants';

export const Login: React.FC = () => {
  const [nickname, setNickname] = useState('');
  const [language, setLanguage] = useState<Language>('en');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    
    const cleanNickname = nickname.trim();
    if (!cleanNickname || cleanNickname.length < 2) {
      setError('Please enter a nickname (at least 2 characters).');
      return;
    }

    // Pick a random avatar from the existing reactions pool
    const randomIndex = Math.floor(Math.random() * CORRECT_REACTIONS.length);
    const assignedAvatar = CORRECT_REACTIONS[randomIndex].imageUrl;

    // Login logic: we treat the nickname as the unique identifier (email field in the store).
    // Special check for admin access
    const userIdentifier = cleanNickname.toLowerCase() === 'admin' ? 'admin@vodafone.com' : cleanNickname;
    
    const user = Store.login(userIdentifier, cleanNickname, language, assignedAvatar);
    navigate(user.role === 'admin' ? '/admin' : '/themes');
  };

  const languages: { code: Language; label: string; flag: string }[] = [
    { code: 'en', label: 'English', flag: '🇬🇧' },
    { code: 'el', label: 'Ελληνικά', flag: '🇬🇷' },
    { code: 'ro', label: 'Română', flag: '🇷🇴' }
  ];

  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] py-10 animate-in fade-in zoom-in duration-700">
      <div className="w-full max-w-md bg-white p-10 rounded-[2.5rem] shadow-2xl border-4 border-white neon-border">
        <div className="text-center mb-10">
          <div className="flex justify-center mb-6">
            <img 
              src="https://res.cloudinary.com/ddsfaaie0/image/upload/v1770542969/Vodafone_Logo_3_z6itg0.jpg" 
              alt="Vodafone Logo" 
              className="w-24 h-24 animate-float drop-shadow-xl"
            />
          </div>
          <h2 className="text-4xl font-black text-gray-900 tracking-tighter italic leading-tight">
            GIGA-QUIZ <br/> <span className="text-vodafone-red">STARDOM!</span> 🚀
          </h2>
          <p className="text-gray-400 font-bold uppercase tracking-widest text-xs mt-3">Manager Battle Arena</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-8">
          <div className="group">
            <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-2 px-1">Manager Nickname *</label>
            <input 
              type="text"
              required
              value={nickname}
              onChange={(e) => setNickname(e.target.value)}
              placeholder="e.g. GigaBoss_24"
              className="w-full px-5 py-4 rounded-2xl border-2 border-gray-100 bg-gray-50 text-gray-900 font-black focus:ring-4 focus:ring-red-500/10 focus:border-vodafone-red outline-none transition-all shadow-inner block"
            />
          </div>

          <div className="group">
            <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-3 px-1">Select Battle Language 🗣️</label>
            <div className="grid grid-cols-3 gap-2">
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => setLanguage(lang.code)}
                  className={`py-3 px-2 rounded-xl border-2 font-black text-sm transition-all flex flex-col items-center gap-1 ${
                    language === lang.code 
                    ? 'border-vodafone-red bg-red-50 text-vodafone-red shadow-md scale-105' 
                    : 'border-gray-100 bg-gray-50 text-gray-400 hover:border-gray-200'
                  }`}
                >
                  <span className="text-xl">{lang.flag}</span>
                  {lang.label}
                </button>
              ))}
            </div>
          </div>

          <p className="text-[10px] text-gray-400 font-bold text-center italic">
            * A random Giga-Star avatar will be assigned to your profile!
          </p>

          {error && (
            <div className="bg-red-50 text-red-500 p-4 rounded-xl text-sm font-black border-2 border-red-100 animate-pulse">
              ⚠️ {error}
            </div>
          )}

          <button 
            type="submit"
            className="w-full py-5 vodafone-red text-white rounded-2xl font-black text-2xl shadow-xl shadow-red-500/30 hover:scale-[1.02] active:scale-95 transition-all btn-fun uppercase tracking-tighter"
          >
            ENTER THE ARENA ➜
          </button>
        </form>

        <div className="mt-10 pt-8 border-t border-gray-100 text-center">
          <p className="text-[10px] text-gray-400 font-black uppercase tracking-[0.4em]">Powered by Giga AI Pro</p>
        </div>
      </div>
    </div>
  );
};
