
import React from 'react';
import { Store } from '../services/store';

export const Leaderboard: React.FC = () => {
  const users = Store.getLeaderboard();

  return (
    <div className="space-y-8 max-w-2xl mx-auto">
      <div className="text-center">
        <h2 className="text-4xl font-black text-gray-900">Hall of Fame</h2>
        <p className="text-gray-500">The top Vodafone Managers worldwide.</p>
      </div>

      <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b">
              <th className="p-6 font-bold text-xs uppercase text-gray-400">Rank</th>
              <th className="p-6 font-bold text-xs uppercase text-gray-400">Manager</th>
              <th className="p-6 font-bold text-xs uppercase text-gray-400">Battles</th>
              <th className="p-6 font-bold text-xs uppercase text-gray-400 text-right">Points</th>
            </tr>
          </thead>
          <tbody>
            {users.length === 0 ? (
              <tr>
                <td colSpan={4} className="p-12 text-center text-gray-400 italic">No warriors yet. Be the first!</td>
              </tr>
            ) : (
              users.map((user, idx) => (
                <React.Fragment key={user.email}>
                  <tr className={`border-b last:border-0 hover:bg-gray-50 transition-colors ${idx === 0 ? 'bg-yellow-50/50' : ''}`}>
                    <td className="p-6">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center font-black text-lg ${idx === 0 ? 'bg-yellow-400 text-white animate-pulse shadow-lg shadow-yellow-200' : idx === 1 ? 'bg-gray-300 text-white' : idx === 2 ? 'bg-amber-600 text-white' : 'text-gray-400'}`}>
                        {idx + 1}
                      </div>
                    </td>
                    <td className="p-6">
                      <div className="flex items-center gap-3">
                        <img 
                          src={user.profileImageUrl} 
                          alt="Avatar" 
                          className="w-10 h-10 rounded-full object-cover border-2 border-white shadow-sm ring-2 ring-gray-100"
                        />
                        <div>
                          <p className="font-bold text-gray-800 text-lg leading-tight">{user.nickname}</p>
                          <p className="text-[10px] text-gray-400 uppercase font-black tracking-widest">
                            {user.email.includes('@') ? user.email.split('@')[0] : 'STAR PLAYER'}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="p-6 font-medium text-gray-600">{user.quizzesPlayed}</td>
                    <td className="p-6 text-right">
                      <span className="font-black text-2xl text-vodafone-red">{user.totalPoints}</span>
                    </td>
                  </tr>
                  
                  {idx === 0 && (
                    <tr className="bg-yellow-400/10">
                      <td colSpan={4} className="p-4 text-center">
                        <div className="space-y-1">
                          <p className="text-yellow-700 font-black text-lg animate-bounce">
                            🇬🇷 Κερδίζεις μια βραδιά στα μπουζούκια! 🎤
                          </p>
                          <p className="text-yellow-600 font-bold text-sm">
                            🇬🇧 You win a night at the bouzoukia!
                          </p>
                          <p className="text-yellow-600 font-bold text-sm italic">
                            🇷🇴 Câștigi o seară la bouzoukia!
                          </p>
                        </div>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
