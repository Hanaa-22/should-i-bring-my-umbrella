'use client';
import { Level2TrainingDay } from '@/lib/level2/types';
import DayStep from './DayStep';

interface NeuralNetworkMachineProps {
  dayData: Level2TrainingDay;
  hiddenWeights: [number, number, number][];
  outputWeights: [number, number, number];
  bias: number;
  onWeightsChange: (hiddenWeights: [number, number, number][], outputWeights: [number, number, number]) => void;
  onBiasChange: (bias: number) => void;
  onDayComplete: () => void;
}

export default function NeuralNetworkMachine({ 
  dayData, 
  hiddenWeights, 
  outputWeights, 
  bias, 
  onWeightsChange, 
  onBiasChange, 
  onDayComplete 
}: NeuralNetworkMachineProps) {

  const handleHiddenWeightsChange = (perceptronIndex: number, newWeights: [number, number, number]) => {
    const newHiddenWeights = [...hiddenWeights];
    newHiddenWeights[perceptronIndex] = newWeights;
    onWeightsChange(newHiddenWeights as [number, number, number][], outputWeights);
  };

  const handleOutputWeightsChange = (newWeights: [number, number, number]) => {
    onWeightsChange(hiddenWeights, newWeights);
  };

  return (
    <div className="w-full">
      <DayStep 
        dayData={dayData}
        hiddenWeights={hiddenWeights}
        outputWeights={outputWeights}
        bias={bias}
        onHiddenWeightsChange={handleHiddenWeightsChange}
        onOutputWeightsChange={handleOutputWeightsChange}
        onBiasChange={onBiasChange}
        onDayComplete={onDayComplete}
      />
    </div>
  );
}