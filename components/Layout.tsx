
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Store } from '../services/store';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const navigate = useNavigate();
  const user = Store.getCurrentUser();

  const handleLogout = () => {
    Store.setCurrentUser(null);
    navigate('/login');
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <header className="vodafone-red text-white p-4 shadow-lg flex justify-between items-center sticky top-0 z-50">
        <div 
          className="flex items-center gap-3 cursor-pointer" 
          onClick={() => navigate('/')}
        >
          <div className="bg-white p-1 rounded-full w-10 h-10 flex items-center justify-center shadow-inner">
            <span className="text-vodafone-red font-black text-xl">V</span>
          </div>
          <h1 className="font-black text-xl hidden sm:block tracking-tighter italic">
            Vodafone <span className="text-yellow-300">STAR BATTLE 🎤🔥</span>
          </h1>
        </div>
        
        {user && (
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3 bg-black/20 pr-4 pl-2 py-1 rounded-full border border-white/20">
              <img 
                src={user.profileImageUrl} 
                alt="Avatar" 
                className="w-8 h-8 rounded-full object-cover border-2 border-white shadow-md"
              />
              <div className="text-left hidden sm:block">
                <p className="font-bold text-xs">{user.nickname || user.email}</p>
              </div>
            </div>
            <button 
              onClick={handleLogout}
              className="bg-black/20 text-white px-4 py-1.5 rounded-full font-black text-xs uppercase tracking-widest hover:bg-black/40 transition-all border border-white/20"
            >
              Exit
            </button>
          </div>
        )}
      </header>

      <main className="flex-1 container mx-auto px-4 py-8 max-w-4xl">
        {children}
      </main>

      <footer className="bg-white border-t p-6 text-center text-gray-400 text-xs font-bold uppercase tracking-widest">
        &copy; 2024 Vodafone Greece • Giga Star Edition
      </footer>
    </div>
  );
};
