'use client';
import { useState } from 'react';
import { TrainingDay } from '@/lib/types';
import DayStep from './DayStep';

interface PerceptronMachineProps {
  dayData: TrainingDay;
  initialWeights: [number, number, number];
  initialBias: number;
  onWeightsChange: (weights: [number, number, number]) => void;
  onBiasChange: (bias: number) => void;
  onDayComplete: () => void;
}

export default function PerceptronMachine({ 
  dayData, 
  initialWeights, 
  initialBias, 
  onWeightsChange,
  onBiasChange,
  onDayComplete 
}: PerceptronMachineProps) {
  const [weights, setWeights] = useState<[number, number, number]>(initialWeights);
  const [bias, setBias] = useState(initialBias);

  const handleWeightsChange = (newWeights: [number, number, number]) => {
    setWeights(newWeights);
    onWeightsChange(newWeights);
  };

  const handleBiasChange = (newBias: number) => {
    setBias(newBias);
    onBiasChange(newBias);
  };

  return (
    <div className="w-full">
      <DayStep 
        dayData={dayData}
        weights={weights}
        bias={bias}
        onWeightsChange={handleWeightsChange}
        onBiasChange={handleBiasChange}
        onDayComplete={onDayComplete}
      />
    </div>
  );
}