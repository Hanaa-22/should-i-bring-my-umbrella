'use client';
import { useState, useEffect } from 'react';

interface DialogBoxProps {
  text: string;
  character?: string;
  onComplete?: () => void;
}

export default function DialogBox({ text, character, onComplete }: DialogBoxProps) {
  const [displayText, setDisplayText] = useState('');
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    setDisplayText('');
    setIsComplete(false);
    
    let currentIndex = 0;
    const interval = setInterval(() => {
      if (currentIndex < text.length) {
        setDisplayText(text.slice(0, currentIndex + 1));
        currentIndex++;
      } else {
        clearInterval(interval);
        setIsComplete(true);
        onComplete?.();
      }
    }, 50);

    return () => {
      clearInterval(interval);
    };
  }, [text]);

  return (
    <div className="undertale-border bg-gradient-to-br from-blue-50 to-cyan-50 undertale-shadow max-w-2xl transform hover:scale-105 transition-transform duration-300">
      {character && (
        <div className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-4 py-1 undertale-border border-b-0 font-bold">
          {character}
        </div>
      )}
      <div className="p-4 min-h-[80px]">
        <p className="text-lg leading-relaxed text-gray-800 whitespace-pre-line">{displayText}</p>
        {isComplete && (
          <div className="text-center mt-2 animate-bounce-undertale text-blue-600">▼</div>
        )}
      </div>
    </div>
  );
}