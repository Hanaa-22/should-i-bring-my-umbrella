'use client';
import { useState, useEffect } from 'react';
import { Level2GameState } from '@/lib/level2/types';
import { LEVEL2_TRAINING_DAYS, INITIAL_HIDDEN_WEIGHTS, INITIAL_OUTPUT_WEIGHTS, INITIAL_BIAS } from '@/utils/level2/constants';
import NeuralNetworkMachine from '@/components/level2/NeuralNetworkMachine';
import DialogBox from '@/components/ui/DialogBox';
import UndertaleButton from '@/components/ui/UndertaleButton';
import DaySelector from '@/components/level2/DaySelector';
import CharacterSprite from '@/components/ui/CharacterSprite';
import AudioPlayer from '@/components/ui/AudioPlayer';

export default function Level2Page() {
  const [gameState, setGameState] = useState<Level2GameState>({
    currentStep: 'introduction',
    currentDay: 0,
    hiddenWeights: INITIAL_HIDDEN_WEIGHTS,
    outputWeights: INITIAL_OUTPUT_WEIGHTS,
    bias: INITIAL_BIAS,
    completedDays: [false, false, false, false, false]
  });

  const [showDialog, setShowDialog] = useState(true);
  const [showButton, setShowButton] = useState(false);
  const [showLevel2Loading, setShowLevel2Loading] = useState(true);
  const [showEndingImage, setShowEndingImage] = useState(false);
  const [progress, setProgress] = useState(0);

  const introductionDialog = "Welcome to NEURAL NETWORKS ! Instead of one Perceptron, \n we now have a TEAM of : \n Three Specialist Perceptrons work together to predict complex weather cases !";
  const explanationDialog = "Our team : \n Perceptron A (Temperature expert), \n Perceptron B (Cloud expert), \n Perceptron C (Wind expert), \n and the CHIEF who combines all Expert's opinions.";

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setShowLevel2Loading(false);
          setShowDialog(true);
          return 100;
        }
        return prev + (100 / 70);
      });
    }, 100);

    return () => clearInterval(interval);
  }, []);

  const handleDayComplete = () => {
    const nextDay = gameState.currentDay + 1;
    if (nextDay < LEVEL2_TRAINING_DAYS.length) {
      setGameState(prev => ({
        ...prev,
        currentDay: nextDay,
        currentStep: `day-${nextDay}`,
        completedDays: prev.completedDays.map((completed, i) => i === gameState.currentDay ? true : completed)
      }));
      setShowDialog(true);
    } else {
      setGameState(prev => ({
        ...prev,
        currentStep: 'victory',
        completedDays: prev.completedDays.map((completed, i) => i === gameState.currentDay ? true : completed)
      }));
      setShowButton(false);
    }
  };

  const renderCurrentStep = () => {
    if (showLevel2Loading) {
      return (
        <div className="fixed inset-0 z-50">
          <div 
            className="min-h-screen bg-cover bg-center bg-no-repeat flex flex-col items-center justify-center p-4"
            style={{  
              backgroundImage: "url('/images/backgrounds/level2.png')",
              backgroundPosition: 'center 30%' 
            }}
          >
            <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 w-80">
              <div className="mb-2 text-center">
                <h2 className="text-2xl font-bold text-white drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)]">
                  LOADING LEVEL 2
                </h2>
                <p className="text-white/80 text-sm">Initializing Neural Network...</p>
              </div>
              
              <div className="undertale-border bg-gray-900 p-1">
                <div className="relative h-8 bg-gray-800">
                  <div 
                    className="h-full bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 transition-all duration-100 ease-linear"
                    style={{ width: `${progress}%` }}
                  />
                  
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="font-bold text-white drop-shadow-[0_1px_1px_rgba(0,0,0,0.8)]">
                      {Math.round(progress)}%
                    </span>
                  </div>
                </div>
              </div>
              
              <div className="flex justify-center space-x-1 mt-3">
                {[...Array(3)].map((_, i) => (
                  <div 
                    key={i}
                    className={`w-2 h-2 rounded-full bg-black ${
                      Math.floor(progress / 33) > i ? 'opacity-100' : 'opacity-30'
                    } transition-opacity duration-300`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      );
    }

    if (showEndingImage) {
      return (
        <div className="fixed inset-0 z-50">
          <div 
            className="min-h-screen bg-cover bg-center bg-no-repeat flex flex-col items-center justify-center p-4"
            style={{  
              backgroundImage: "url('/images/backgrounds/ending.jpg')",
              backgroundPosition: 'center' 
            }}
          >
            <div className="absolute bottom-30 left-1/2 transform -translate-x-1/2">
              <UndertaleButton 
                variant="blue" 
                onClick={() => window.location.href = '/'}
                style={{ padding: '1rem 3rem', fontSize: '1.5rem' }}
              >
                -BACK TO HOME-
              </UndertaleButton>
            </div>
          </div>
        </div>
      );
    }

    switch (gameState.currentStep) {
      case 'introduction':
        return (
          <div className="text-center space-y-6">
            <div className="flex justify-center space-x-8 mb-6">
              <CharacterSprite character="rio" expression="normal" className="w-32 h-32" />
              <CharacterSprite character="dr-neuron" expression="excited" className="w-32 h-32" />
            </div>
            <DialogBox 
              text={introductionDialog}
              character="DR. NEURON"
              onComplete={() => setShowDialog(false)}
            />
            {!showDialog && (
              <UndertaleButton onClick={() => {
                setShowDialog(true);
                setGameState(prev => ({ ...prev, currentStep: 'explanation' }));
              }}>
                How does the team work ?
              </UndertaleButton>
            )}
          </div>
        );

      case 'explanation':
        return (
          <div className="text-center space-y-6">
            <div className="flex justify-center space-x-8 mb-6">
              <CharacterSprite character="rio" expression="confused" className="w-32 h-32" />
              <CharacterSprite character="dr-neuron" expression="thinking" className="w-32 h-32" />
            </div>
            <DialogBox 
              text={explanationDialog}
              character="DR. NEURON"
              onComplete={() => setShowDialog(false)}
            />
            {!showDialog && (
              <UndertaleButton onClick={() => {
                setShowDialog(true);
                setGameState(prev => ({ ...prev, currentStep: 'day-0' }));
              }}>
                Let's train the team!
              </UndertaleButton>
            )}
          </div>
        );

      case 'day-0':
      case 'day-1':
      case 'day-2':
      case 'day-3':
      case 'day-4':
        const dayIndex = parseInt(gameState.currentStep.split('-')[1]);
        return (
          <div className="space-y-6">
            <div className="text-center">
              <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 text-white py-3 px-6 undertale-border undertale-shadow">
                Day {dayIndex + 1}: {LEVEL2_TRAINING_DAYS[dayIndex].name}
              </h1>
            </div>
            <NeuralNetworkMachine
              dayData={LEVEL2_TRAINING_DAYS[dayIndex]}
              hiddenWeights={gameState.hiddenWeights}
              outputWeights={gameState.outputWeights}
              bias={gameState.bias}
              onWeightsChange={(hiddenWeights, outputWeights) => setGameState(prev => ({ ...prev, hiddenWeights, outputWeights }))}
              onBiasChange={(bias) => setGameState(prev => ({ ...prev, bias }))}
              onDayComplete={handleDayComplete}
            />
            <DaySelector 
              days={LEVEL2_TRAINING_DAYS}
              currentDay={dayIndex}
              hiddenWeights={gameState.hiddenWeights}
              outputWeights={gameState.outputWeights}
              bias={gameState.bias}
              onDaySelect={(day) => setGameState(prev => ({ ...prev, currentDay: day, currentStep: `day-${day}` }))}
            />
          </div>
        );

      case 'victory':
        return (
          <div className="text-center space-y-6">
            <div className="flex justify-center space-x-8 mb-6">
              <CharacterSprite character="rio" expression="happy" className="w-32 h-32" />
              <CharacterSprite character="dr-neuron" expression="excited" className="w-32 h-32" />
            </div>
            <DialogBox 
              text={`CONGRATULATIONS 🎉 You've mastered NEURAL NETWORKS !! 
                    Your team of Perceptrons can predict ANY weather cases ! 
                    This is how REAL AI works 🤖
                  `}
              character="DR. NEURON"
              onComplete={() => setShowButton(true)}
            />
            {showButton && (
              <div className="space-y-4">
                <UndertaleButton onClick={() => window.location.reload()}>
                  REPLAY LEVEL-2
                </UndertaleButton>
                <UndertaleButton 
                  variant="blue" 
                  onClick={() => window.location.href = '/game'}
                >
                  BACK TO LEVEL-1
                </UndertaleButton>
                <UndertaleButton 
                  variant="yellow" 
                  onClick={() => setShowEndingImage(true)}
                >
                  GET YOUR REWARD 🎖️
                </UndertaleButton>
              </div>
            )}
          </div>
        );

      default:
        return <div>Loading...</div>;
    }
  };

  return (
    <>
      <AudioPlayer src="/audio/background.mp3" loop={true} volume={0.1} play={true} />
      <div className="min-h-screen bg-cover bg-center" style={{ backgroundImage: "url('/images/backgrounds/lab2.png')" }}>
        <div className="container mx-auto px-4 py-8 relative z-10">
          <div className="max-w-6xl mx-auto">
            {renderCurrentStep()}
          </div>
        </div>
      </div>
    </>
  );
}