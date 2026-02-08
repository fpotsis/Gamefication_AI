
import { User, Question, Theme, Language } from '../types';

const USERS_KEY = 'voda_quiz_users';
const CURRENT_USER_KEY = 'voda_quiz_current_user';

export const Store = {
  getUsers: (): User[] => {
    const data = localStorage.getItem(USERS_KEY);
    return data ? JSON.parse(data) : [];
  },

  saveUser: (user: User) => {
    const users = Store.getUsers();
    const existingIndex = users.findIndex(u => u.email === user.email);
    if (existingIndex > -1) {
      users[existingIndex] = user;
    } else {
      users.push(user);
    }
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  },

  login: (email: string, nickname: string, language: Language = 'en', profileImageUrl: string = ''): User => {
    const users = Store.getUsers();
    let user = users.find(u => u.email === email);
    
    if (user) {
      // If user exists, update their preferences
      user.language = language;
      if (profileImageUrl) user.profileImageUrl = profileImageUrl;
      if (nickname) user.nickname = nickname;
      Store.saveUser(user);
    } else {
      // New user registration
      const isAdmin = email === 'admin@vodafone.com';
      user = {
        email,
        nickname: nickname || email.split('@')[0],
        profileImageUrl: profileImageUrl || 'https://loremflickr.com/200/200/avatar',
        totalPoints: 0,
        quizzesPlayed: 0,
        role: isAdmin ? 'admin' : 'player',
        language: language
      };
      Store.saveUser(user);
    }
    
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
    return user;
  },

  getCurrentUser: (): User | null => {
    const data = localStorage.getItem(CURRENT_USER_KEY);
    return data ? JSON.parse(data) : null;
  },

  setCurrentUser: (user: User | null) => {
    if (user) {
      localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
      Store.saveUser(user);
    } else {
      localStorage.removeItem(CURRENT_USER_KEY);
    }
  },

  updateScore: (email: string, points: number) => {
    const users = Store.getUsers();
    const user = users.find(u => u.email === email);
    if (user) {
      user.totalPoints += points;
      user.quizzesPlayed += 1;
      Store.saveUser(user);
      
      const current = Store.getCurrentUser();
      if (current?.email === email) {
        localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
      }
    }
  },

  getLeaderboard: (): User[] => {
    return Store.getUsers().sort((a, b) => b.totalPoints - a.totalPoints);
  },

  resetLeaderboard: () => {
    const users = Store.getUsers().map(u => ({ ...u, totalPoints: 0, quizzesPlayed: 0 }));
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
    
    const current = Store.getCurrentUser();
    if (current) {
      const updated = users.find(u => u.email === current.email);
      if (updated) localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(updated));
    }
  }
};
