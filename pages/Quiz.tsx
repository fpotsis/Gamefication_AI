
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Theme, Question, Reaction } from '../types';
import { generateQuizForTheme } from '../services/geminiService';
import { Store } from '../services/store';
import { ReactionModal } from '../components/ReactionModal';
import { CORRECT_REACTIONS, WRONG_REACTIONS, FINAL_REACTIONS } from '../constants';

export const Quiz: React.FC = () => {
  const { themeName } = useParams();
  const navigate = useNavigate();
  const theme = decodeURIComponent(themeName || '') as Theme;

  const [questions, setQuestions] = useState<Question[]>([]);
  const [loading, setLoading] = useState(true);
  const [isStarting, setIsStarting] = useState(false);
  const [countdown, setCountdown] = useState(3);
  const [activePhotoIdx, setActivePhotoIdx] = useState(0);
  
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(15);
  const [reaction, setReaction] = useState<Reaction | null>(null);
  const [showResults, setShowResults] = useState(false);

  // Track used reactions to prevent repeats in the same session
  const [usedCorrectImages, setUsedCorrectImages] = useState<string[]>([]);
  const [usedWrongImages, setUsedWrongImages] = useState<string[]>([]);

  // Load questions
  useEffect(() => {
    const initQuiz = async () => {
      const data = await generateQuizForTheme(theme);
      setQuestions(data);
      setLoading(false);
      setIsStarting(true); // Start countdown once data is ready
    };
    initQuiz();
  }, [theme]);

  // Slowed down countdown logic (2000ms instead of 1000ms)
  useEffect(() => {
    if (!isStarting) return;

    if (countdown <= 0) {
      const timer = setTimeout(() => setIsStarting(false), 800);
      return () => clearTimeout(timer);
    }

    const timer = setInterval(() => {
      setCountdown(prev => prev - 1);
      setActivePhotoIdx(prev => (prev + 1) % CORRECT_REACTIONS.length);
    }, 2000); // 2 seconds per countdown step

    return () => clearInterval(timer);
  }, [isStarting, countdown]);

  // Quiz timer logic
  useEffect(() => {
    if (loading || isStarting || showResults || reaction) return;

    if (timeLeft <= 0) {
      handleAnswer(''); 
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, loading, isStarting, showResults, reaction]);

  const handleAnswer = (answer: string) => {
    const q = questions[currentIndex];
    const isCorrect = answer === q.correctAnswer;
    
    let points = 0;
    if (isCorrect) {
      points = 10;
      if (timeLeft > 0) points += 5; 
    }

    setScore(prev => prev + points);

    // Filter pool to avoid repeating the same reaction images
    const pool = isCorrect ? CORRECT_REACTIONS : WRONG_REACTIONS;
    const usedList = isCorrect ? usedCorrectImages : usedWrongImages;
    
    let availablePool = pool.filter(r => !usedList.includes(r.imageUrl));
    
    // If we ran out of new reactions (unlikely in 5 questions), reset the used list for that category
    if (availablePool.length === 0) {
      availablePool = pool;
      if (isCorrect) setUsedCorrectImages([]);
      else setUsedWrongImages([]);
    }

    const randomReaction = availablePool[Math.floor(Math.random() * availablePool.length)];
    
    // Update used trackers
    if (isCorrect) {
      setUsedCorrectImages(prev => [...prev, randomReaction.imageUrl]);
    } else {
      setUsedWrongImages(prev => [...prev, randomReaction.imageUrl]);
    }

    setReaction(randomReaction);
  };

  const handleNext = () => {
    setReaction(null);
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setTimeLeft(15);
    } else {
      finishQuiz();
    }
  };

  const finishQuiz = () => {
    const user = Store.getCurrentUser();
    if (user) {
      Store.updateScore(user.email, score);
    }
    setShowResults(true);
    setReaction(FINAL_REACTIONS[0]);
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-8">
        <div className="relative">
          <div className="w-24 h-24 border-8 border-vodafone-red border-t-transparent rounded-full animate-spin"></div>
          <div className="absolute inset-0 flex items-center justify-center text-vodafone-red font-black">AI</div>
        </div>
        <div className="text-center space-y-2">
          <p className="text-3xl font-black text-gray-900 animate-pulse uppercase tracking-tighter">Analyzing Vodafone Network...</p>
          <p className="text-gray-400 font-bold uppercase tracking-widest text-sm">Target Arena: {theme}</p>
        </div>
      </div>
    );
  }

  if (isStarting) {
    return (
      <div className="fixed inset-0 z-[200] flex items-center justify-center bg-vodafone-red overflow-hidden">
        {/* Rapid background photo cycle */}
        <div className="absolute inset-0 opacity-40 transition-opacity duration-500">
           <img 
            src={CORRECT_REACTIONS[activePhotoIdx].imageUrl} 
            className="w-full h-full object-cover scale-110 animate-pulse"
            onError={(e) => {
               const target = e.target as HTMLImageElement;
               target.src = `https://loremflickr.com/800/600/music,popstar?lock=${activePhotoIdx}`;
            }}
           />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/60"></div>

        <div className="relative z-10 text-center scale-up-center">
          <div className="mb-6">
            <p className="text-white/80 font-black uppercase tracking-[0.5em] text-xl animate-bounce">Get Ready</p>
            <p className="text-white font-black text-3xl uppercase tracking-tighter italic">{theme}</p>
          </div>
          
          <div className="relative">
            <span className={`text-[15rem] font-black text-white leading-none tracking-tighter italic drop-shadow-[0_10px_30px_rgba(0,0,0,0.5)] transition-all duration-300 ${countdown === 0 ? 'scale-150 text-yellow-400' : 'scale-100'}`}>
              {countdown > 0 ? countdown : 'GO!'}
            </span>
          </div>
          
          <div className="mt-8 flex justify-center gap-2">
            {[1, 2, 3].map((i) => (
              <div key={i} className={`h-4 w-4 rounded-full border-2 border-white transition-all duration-500 ${3 - i < countdown ? 'bg-transparent' : 'bg-white scale-125'}`} />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (showResults) {
    return (
      <div className="max-w-2xl mx-auto space-y-8 animate-in zoom-in duration-500 py-10">
        <div className="bg-white rounded-[3rem] p-12 shadow-2xl text-center border-t-[12px] border-vodafone-red">
          <h2 className="text-5xl font-black text-gray-900 mb-4">VICTORY!</h2>
          <p className="text-gray-500 font-bold mb-10 text-xl">The {theme} battle is over.</p>
          
          <div className="relative inline-block mb-10">
             <div className="text-8xl font-black text-vodafone-red drop-shadow-xl">{score}</div>
             <div className="absolute -top-4 -right-8 bg-black text-white px-3 py-1 rounded-full font-black text-sm rotate-12">POINTS</div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
             <button 
                onClick={() => navigate('/themes')}
                className="w-full py-5 vodafone-red text-white rounded-[1.5rem] font-black text-xl shadow-lg hover:scale-105 active:scale-95 transition-all"
              >
                PLAY AGAIN
              </button>
              <button 
                onClick={() => navigate('/leaderboard')}
                className="w-full py-5 bg-gray-900 text-white rounded-[1.5rem] font-black text-xl hover:scale-105 active:scale-95 transition-all"
              >
                LEADERBOARD
              </button>
          </div>
        </div>
        {reaction && <ReactionModal reaction={reaction} onClose={() => setReaction(null)} />}
      </div>
    );
  }

  const currentQuestion = questions[currentIndex];

  return (
    <div className="max-w-3xl mx-auto space-y-8 py-4">
      {/* HUD Header */}
      <div className="bg-gray-900 text-white p-6 rounded-[2rem] shadow-2xl flex items-center justify-between border-b-4 border-vodafone-red">
        <div className="flex flex-col">
          <span className="text-[10px] font-black text-vodafone-red uppercase tracking-[0.3em]">Current Arena</span>
          <span className="text-xl font-black">{theme}</span>
        </div>
        
        <div className="flex items-center gap-4">
            <div className="flex gap-2">
              {questions.map((_, idx) => (
                <div 
                  key={idx}
                  className={`h-3 w-3 rounded-full transition-all duration-500 ${idx === currentIndex ? 'bg-vodafone-red w-8' : idx < currentIndex ? 'bg-green-500' : 'bg-gray-700'}`}
                />
              ))}
            </div>
        </div>

        <div className={`flex flex-col items-end ${timeLeft < 5 ? 'text-red-500 animate-pulse' : 'text-white'}`}>
          <span className="text-[10px] font-black uppercase tracking-[0.3em]">Signal Time</span>
          <span className="text-2xl font-black">00:{timeLeft < 10 ? `0${timeLeft}` : timeLeft}</span>
        </div>
      </div>

      {/* Question Card */}
      <div className="bg-white p-10 rounded-[3rem] shadow-2xl border border-gray-100 relative overflow-hidden group">
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-red-50 rounded-full opacity-50 group-hover:scale-150 transition-transform duration-700"></div>
        
        <div className="relative z-10">
          <span className="bg-red-100 text-vodafone-red px-4 py-1.5 rounded-full font-black text-xs uppercase tracking-widest">Question {currentIndex + 1} of 5</span>
          <h3 className="text-4xl font-black text-gray-900 mt-6 mb-12 leading-tight tracking-tight">
            {currentQuestion.text}
          </h3>

          <div className="grid grid-cols-1 gap-4">
            {currentQuestion.options.map((option, idx) => (
              <button
                key={idx}
                onClick={() => handleAnswer(option)}
                className="w-full p-6 text-left border-4 border-gray-100 rounded-[1.5rem] font-black text-xl text-gray-700 hover:border-vodafone-red hover:bg-red-50 transition-all duration-300 active:scale-95 flex justify-between items-center group/opt"
              >
                <span>{option}</span>
                <span className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-400 group-hover/opt:bg-vodafone-red group-hover/opt:text-white transition-colors">
                  {String.fromCharCode(65 + idx)}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="flex justify-center">
        <div className="bg-white px-8 py-3 rounded-full shadow-lg border border-gray-100 flex items-center gap-3">
          <span className="text-gray-400 font-black uppercase text-xs tracking-widest">War Score</span>
          <span className="text-3xl font-black text-vodafone-red">{score}</span>
        </div>
      </div>

      {reaction && <ReactionModal reaction={reaction} onClose={handleNext} />}
    </div>
  );
};
