'use client';
import { useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import UndertaleButton from '@/components/ui/UndertaleButton';
import AudioPlayer from '@/components/ui/AudioPlayer';

export default function Home() {
  const router = useRouter();
  const [hoverLevel1, setHoverLevel1] = useState(false);
  const [hoverLevel2, setHoverLevel2] = useState(false);
  const [pulse, setPulse] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setPulse(prev => !prev);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const handleClick = () => {
    setTimeout(() => {
      router.push('/game');
    }, 150);
  };

  return (
    <>
      <AudioPlayer src="/audio/background.mp3" loop={true} volume={0.1} play={true} />
      <div 
        className="min-h-screen bg-cover bg-center flex flex-col items-center justify-center p-4"
        style={{ backgroundImage: "url('/images/backgrounds/menu.png')" }}
      >
        <div className="flex justify-center mb-4">
          <div className="flex space-x-24">
            <div className={`w-16 h-16 rounded-full undertale-border flex items-center justify-center transition-all duration-500 interactive-emoji ${hoverLevel1 ? 'bg-green-200 scale-125 rotate-12' : 'bg-white/50'}`}
                 onMouseEnter={() => setHoverLevel1(true)}
                 onMouseLeave={() => setHoverLevel1(false)}>
              <span className="text-3xl">🧠</span>
            </div>
            <div className={`w-16 h-16 rounded-full undertale-border flex items-center justify-center transition-all duration-500 interactive-emoji ${hoverLevel2 ? 'bg-purple-200 scale-125 -rotate-12' : 'bg-white/50'}`}
                 onMouseEnter={() => setHoverLevel2(true)}
                 onMouseLeave={() => setHoverLevel2(false)}>
              <span className="text-3xl">🌐</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row items-stretch justify-center gap-4 max-w-6xl w-full mb-12">
          
          <div className="lg:w-1/6 w-full flex items-center">
            <div 
              className={`text-center p-5 undertale-border w-full transition-all duration-500 hover:scale-105 hover:-rotate-2 hover:shadow-xl interactive-card ${hoverLevel1 ? 'bg-green-200 scale-105 -rotate-2 shadow-xl' : 'bg-white/50'}`}
              onMouseEnter={() => setHoverLevel1(true)}
              onMouseLeave={() => setHoverLevel1(false)}
            >
              <p className="font-bold text-blue-800 text-lg mb-1">LEVEL 1</p>
              <p className="text-gray-800 text-sm">Perceptron</p>
              {hoverLevel1 && <div className="mt-2 text-xs text-blue-600 animate-pulse">click START to <br /> play it</div>}
            </div>
          </div>

          <div className="lg:w-4/6 w-full">
            <div className={`undertale-card p-8 w-full h-full transform transition-all duration-500 ease-out ${pulse ? 'scale-103' : 'scale-100'}`}>
              <div className="flex flex-col items-center">
                <div className="flex justify-center items-center mb-6">
                  <img src="/images/characters/rio/happy.png" alt="Rio" className="w-24 h-24 mr-6 animate-float" />
                  <h1 className="text-5xl font-bold text-blue-800 animate-bounce-undertale text-center">
                    Should I Bring My Umbrella?
                  </h1>
                  <img src="/images/characters/dr-neuron/excited.png" alt="Dr. Neuron" className="w-24 h-24 ml-6 animate-float" style={{ animationDelay: '0.5s' }} />
                </div>
                
                <div className="text-center mb-8">
                  <p className="text-2xl mb-2 text-gray-800">
                    Help <span className="font-bold text-purple-600 animate-pulse">Rio</span> predict the weather
                  </p>
                  <p className="text-2xl text-gray-800">
                    & Learn AI with <span className="font-bold text-purple-600 animate-pulse">Dr. Neuron</span> !
                  </p>
                </div>
                
                <div className={`transform transition-transform duration-500 hover:scale-105 ${pulse ? 'animate-bounce-slow' : ''}`}>
                  <UndertaleButton 
                    variant="blue" 
                    onClick={handleClick}
                    style={{ padding: '1rem 3rem', fontSize: '1.5rem' }}
                  >
                    🚀 START ADVENTURE
                  </UndertaleButton>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:w-1/6 w-full flex items-center">
            <div 
              className={`text-center p-5 undertale-border w-full transition-all duration-500 hover:scale-105 hover:rotate-2 hover:shadow-xl interactive-card ${hoverLevel2 ? 'bg-purple-200 scale-105 rotate-2 shadow-xl' : 'bg-white/50'}`}
              onMouseEnter={() => setHoverLevel2(true)}
              onMouseLeave={() => setHoverLevel2(false)}
            >
              <p className="font-bold text-purple-800 text-lg mb-1">LEVEL 2</p>
              <p className="text-gray-800 text-sm">Neural Network</p>
              {hoverLevel2 && <div className="mt-2 text-xs text-purple-600 animate-pulse">unlock after <br /> LEVEL 1</div>}
            </div>
          </div>

        </div>

        <div className="undertale-card p-4 mt-8 max-w-md">
          <p className="text-sm text-gray-700 text-center">
            An educational story-based game developed <br /> by <span className="font-bold text-purple-600">"Hanaa B."</span>
          </p>
        </div>
      </div>
    </>
  );
}