
import React, { useState, useEffect } from 'react';
import { Reaction } from '../types';

interface ReactionModalProps {
  reaction: Reaction;
  onClose: () => void;
}

export const ReactionModal: React.FC<ReactionModalProps> = ({ reaction, onClose }) => {
  const [imgSrc, setImgSrc] = useState(reaction.imageUrl);
  const [errorDetails, setErrorDetails] = useState<string | null>(null);

  useEffect(() => {
    setImgSrc(reaction.imageUrl);
    setErrorDetails(null);
  }, [reaction]);

  const handleImageError = () => {
    if (!errorDetails) {
      const msg = `Failed to load: ${reaction.imageUrl}`;
      console.error(msg);
      setErrorDetails(msg);
      
      // Still attempt a fallback for better UX, but the error message will be visible
      const randomSeed = Math.floor(Math.random() * 5000);
      setImgSrc(`https://loremflickr.com/400/500/singer,popstar,music,concert?lock=${randomSeed}`);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 backdrop-blur-xl p-4 animate-in fade-in duration-300">
      <div className="bg-white rounded-[3rem] overflow-hidden shadow-2xl max-w-sm w-full transform animate-in zoom-in slide-in-from-bottom-20 duration-500 border-4 border-white">
        <div className="relative aspect-[4/5] bg-gray-200 overflow-hidden">
          <img 
            src={imgSrc} 
            alt={reaction.singer} 
            className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
            onError={handleImageError}
          />
          
          {/* Debug Error Message Overlay */}
          {errorDetails && (
            <div className="absolute top-4 left-4 right-4 bg-red-600/90 text-white p-3 rounded-xl text-[10px] font-mono break-all z-20 shadow-lg border border-white/20">
              <p className="font-black uppercase mb-1">⚠️ Image Load Error</p>
              {errorDetails}
            </div>
          )}

          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent"></div>
          <div className="absolute bottom-0 left-0 right-0 p-8">
            <p className="text-5xl font-black uppercase tracking-tighter text-white italic drop-shadow-2xl animate-pulse leading-none">
              {reaction.singer}
            </p>
          </div>
        </div>
        
        <div className="p-8 text-center space-y-6 bg-white">
          <div className="space-y-4">
            <p className="text-3xl font-black text-vodafone-red leading-none tracking-tight italic">
               "{reaction.messages.el}"
            </p>
            <p className="text-xl font-bold text-gray-700 italic opacity-80">
              {reaction.messages.ro}
            </p>
            <p className="text-sm font-black text-gray-400 uppercase tracking-[0.2em] pt-2">
              {reaction.messages.en}
            </p>
          </div>
          
          <button 
            onClick={onClose}
            className="w-full py-5 vodafone-red text-white rounded-[1.5rem] font-black text-2xl shadow-xl shadow-red-500/30 hover:scale-105 active:scale-95 transition-all btn-fun"
          >
            NEXT ROUND ➜
          </button>
        </div>
      </div>
    </div>
  );
};
