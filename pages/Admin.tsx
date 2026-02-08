
import React, { useState } from 'react';
import { Store } from '../services/store';

export const Admin: React.FC = () => {
  // Always use the sorted list from Store
  const [users, setUsers] = useState(Store.getLeaderboard());

  const handleReset = () => {
    if (window.confirm("Are you sure? This resets all scores to zero!")) {
      Store.resetLeaderboard();
      setUsers(Store.getLeaderboard());
    }
  };

  const exportCSV = () => {
    const headers = ['Email', 'Nickname', 'Total Points', 'Quizzes Played'];
    const rows = users.map(u => [u.email, u.nickname, u.totalPoints, u.quizzesPlayed]);
    const csvContent = [headers, ...rows].map(e => e.join(",")).join("\n");
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", "vodafone_quiz_stats.csv");
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-4xl font-black text-gray-900">Command Center</h2>
          <p className="text-gray-500">Admin oversight & content management.</p>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={exportCSV}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg font-bold shadow-sm"
          >
            Export CSV
          </button>
          <button 
            onClick={handleReset}
            className="px-4 py-2 bg-red-600 text-white rounded-lg font-bold shadow-sm"
          >
            Reset Week
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
           <p className="text-sm font-bold text-gray-400 uppercase">Active Players</p>
           <h4 className="text-4xl font-black text-gray-900 mt-1">{users.length}</h4>
        </div>
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
           <p className="text-sm font-bold text-gray-400 uppercase">AI Status</p>
           <h4 className="text-xl font-black text-green-600 mt-1">Crawling Ready</h4>
        </div>
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
           <p className="text-sm font-bold text-gray-400 uppercase">Source</p>
           <h4 className="text-xl font-black text-gray-900 mt-1">vodafone.gr</h4>
        </div>
      </div>

      <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
        <div className="p-6 border-b flex justify-between items-center">
          <h3 className="font-bold text-lg">Manager Directory (Ranked)</h3>
        </div>
        <table className="w-full text-left">
          <thead className="bg-gray-50">
            <tr>
              <th className="p-4 text-xs font-bold text-gray-400 uppercase text-center w-16">Rank</th>
              <th className="p-4 text-xs font-bold text-gray-400 uppercase">Email</th>
              <th className="p-4 text-xs font-bold text-gray-400 uppercase text-center">Plays</th>
              <th className="p-4 text-xs font-bold text-gray-400 uppercase text-right">Points</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user, idx) => (
              <tr key={user.email} className="border-b last:border-0 hover:bg-gray-50">
                <td className="p-4 text-center font-bold text-gray-400">#{idx + 1}</td>
                <td className="p-4">
                  <p className="font-bold">{user.nickname}</p>
                  <p className="text-xs text-gray-400">{user.email}</p>
                </td>
                <td className="p-4 text-center">{user.quizzesPlayed}</td>
                <td className="p-4 text-right font-black text-vodafone-red">{user.totalPoints}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
