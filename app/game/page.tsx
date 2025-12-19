'use client';
import { useState } from 'react';
import { GameState } from '@/lib/types';
import { TRAINING_DAYS, INITIAL_WEIGHTS, INITIAL_BIAS } from '@/utils/constants';
import PerceptronMachine from '@/components/game/PerceptronMachine';
import DialogBox from '@/components/ui/DialogBox';
import UndertaleButton from '@/components/ui/UndertaleButton';
import DaySelector from '@/components/ui/DaySelector';
import CharacterSprite from '@/components/ui/CharacterSprite';
import AudioPlayer from '@/components/ui/AudioPlayer';

export default function GamePage() {
  const [gameState, setGameState] = useState<GameState>({
    currentStep: 'introduction',
    currentDay: 0,
    weights: INITIAL_WEIGHTS,
    bias: INITIAL_BIAS,
    completedDays: [false, false, false, false, false]
  });

  const [showDialog, setShowDialog] = useState(true);
  const [showButton, setShowButton] = useState(false);
  const [showLevel1Image, setShowLevel1Image] = useState(false);
  const [progress, setProgress] = useState(0);

  const introductionDialog = "Hello ! I'm Dr.Neuron this is my PERCEPTRON machine... \n It can predict weather using temperature, clouds and wind. But it needs calibration ! \n Can you help me adjust the weights ?";
  const explanationDialog = "The Perceptron calculates : \n (Temp × W1) + (Clouds × W2) + (Wind × W3) + Bias \n If result > 0 → RAIN ☔ - If < 0 → SUNNY 🌞 \n Your job is to find the right weights !";

  const handleDayComplete = () => {
    const nextDay = gameState.currentDay + 1;
    if (nextDay < TRAINING_DAYS.length) {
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

  const showLevel1Transition = () => {
    setShowLevel1Image(true);
    setProgress(0);
    
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setShowLevel1Image(false);
          setShowDialog(true);
          setGameState(prevState => ({ ...prevState, currentStep: 'day-0' }));
          return 100;
        }
        return prev + (100 / 70); 
      });
    }, 100);
  };

  const renderCurrentStep = () => {
    if (showLevel1Image) {
      return (
        <div className="fixed inset-0 z-50">
          <div 
            className="min-h-screen bg-cover bg-center bg-no-repeat flex flex-col items-center justify-center p-4"
            style={{  backgroundImage: "url('/images/backgrounds/level1.png')",
                      backgroundPosition: 'center 30%' 
              }}
          >
            <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 w-80">
              <div className="mb-2 text-center">
                <h2 className="text-2xl font-bold text-b drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)]">
                  LOADING LEVEL 1
                </h2>
                <p className="text-black/80 text-sm">Initializing Perceptron...</p>
              </div>
              
              <div className="undertale-border bg-gray-900 p-1">
                <div className="relative h-8 bg-gray-800">
                  <div 
                    className="h-full bg-gradient-to-r from-green-500 via-yellow-500 to-red-500 transition-all duration-100 ease-linear"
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
                How does it work ?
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
              <UndertaleButton onClick={showLevel1Transition}>
                Let's try it !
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
                Day {dayIndex + 1}: {TRAINING_DAYS[dayIndex].name}
              </h1>
            </div>
            <PerceptronMachine
              dayData={TRAINING_DAYS[dayIndex]}
              initialWeights={gameState.weights}
              initialBias={gameState.bias}
              onWeightsChange={(newWeights) => setGameState(prev => ({ ...prev, weights: newWeights }))}
              onBiasChange={(newBias) => setGameState(prev => ({ ...prev, bias: newBias }))}
              onDayComplete={handleDayComplete}
            />
            <DaySelector 
              days={TRAINING_DAYS}
              currentDay={dayIndex}
              weights={gameState.weights}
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
              text={`CONGRATULATIONS 🎉 You mastered the Perceptron !!
                Your weights work for all 5 days !
                But wait... there are some cases where it still fails.
                Want to see the limitations ?
                  `}
              character="DR. NEURON"
              onComplete={() => setShowButton(true)}
            />
            {showButton && (
              <UndertaleButton onClick={() => {
                setShowButton(false);
                setGameState(prev => ({ ...prev, currentStep: 'limitations' }));
              }}>
                Show me the limitations...
              </UndertaleButton>
            )}
          </div>
        );

      case 'limitations':
        return (
          <div className="text-center space-y-6">
            <div className="flex justify-center space-x-8 mb-6">
              <CharacterSprite character="rio" expression="confused" className="w-32 h-32" />
              <CharacterSprite character="dr-neuron" expression="thinking" className="w-32 h-32" />
            </div>
            <DialogBox 
              text={`Sometimes even with perfect weights, the Perceptron fails.
                That's because it can only learn simple cases. 
                For complex weather, we need NEURAL NETWORKS with
                multiple Perceptrons !`}
              character="DR. NEURON"
              onComplete={() => setShowButton(true)}
            />
            {showButton && (
              <UndertaleButton onClick={() => {
                setShowButton(false);
                setGameState(prev => ({ ...prev, currentStep: 'teaser' }));
              }}>
                Tell me about Neural Networks !
              </UndertaleButton>
            )}
          </div>
        );

      case 'teaser':
        return (
          <div className="text-center space-y-6">
            <div className="flex justify-center space-x-8 mb-6">
              <CharacterSprite character="rio" expression="normal" className="w-32 h-32" />
              <CharacterSprite character="dr-neuron" expression="excited" className="w-32 h-32" />
            </div>
            <DialogBox 
              text={`Neural Networks combine multiple Perceptrons
                to learn complex cases;
                Each one looks at the data differently ...
                Together they can predict any weather ! 
                Ready for Level 2 ??`}
              character="DR. NEURON"
              onComplete={() => setShowButton(true)}
            />
            {showButton && (
              <div className="space-y-4">
                <UndertaleButton onClick={() => window.location.href = '/game/level2'}>
                  UNLOCK LEVEL-2 "NEURAL NETWORK"
                </UndertaleButton>
                <UndertaleButton 
                  variant="blue" 
                  onClick={() => window.location.reload()}
                >
                  REPLAY LEVEL-1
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
      <div className="min-h-screen bg-cover bg-center" style={{ backgroundImage: "url('/images/backgrounds/lab1.png')" }}>
        <div className="container mx-auto px-4 py-8 relative z-10">
          <div className="max-w-6xl mx-auto">
            {renderCurrentStep()}
          </div>
        </div>
      </div>
    </>
  );
}