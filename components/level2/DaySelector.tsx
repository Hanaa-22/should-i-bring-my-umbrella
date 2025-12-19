import { Level2TrainingDay } from '@/lib/level2/types';
import { NeuralNetwork } from '@/utils/level2/neuralNetwork';
import { useEffect, useState } from 'react';

interface DaySelectorProps {
  days: Level2TrainingDay[];
  currentDay: number;
  hiddenWeights: [number, number, number][];
  outputWeights: [number, number, number];
  bias: number;
  onDaySelect: (dayIndex: number) => void;
}

export default function DaySelector({ days, currentDay, hiddenWeights, outputWeights, bias, onDaySelect }: DaySelectorProps) {
  const [results, setResults] = useState<boolean[]>([]);

  useEffect(() => {
    console.log('DaySelector L2 recalculating...');
    const newResults = days.map(day => {
      const network = new NeuralNetwork(hiddenWeights, outputWeights, bias);
      const prediction = network.predict(day.inputs).finalPrediction;
      return prediction === day.expected;
    });
    console.log('DaySelector L2 results:', newResults);
    setResults(newResults);
  }, [days, hiddenWeights, outputWeights, bias]);

  const weightsKey = hiddenWeights.flat().join(',') + '|' + outputWeights.join(',') + '|' + bias;

  return (
    <div className="undertale-border bg-gradient-to-br from-blue-600 to-cyan-600 p-4 undertale-shadow">
      <h3 className="text-center text-white text-xl font-bold mb-4">"WEEK SCHEDULE RESULTS"</h3>
      <div className="grid grid-cols-5 gap-2">
        {days.map((day, index) => {
          const isCorrect = results[index] || false;
          const isCurrent = currentDay === index;
          const dayInitial = day.name.toUpperCase();
          
          return (
            <button
              key={`${index}-${weightsKey}`}
              onClick={() => onDaySelect(index)}
              className={`
                p-3 undertale-border text-center transition-all
                ${isCurrent ? 'bg-yellow-400' : 'bg-gray-100'}
                ${isCorrect ? 'border-green-500' : 'border-red-500'}
                undertale-shadow hover:undertale-shadow-hover
              `}
            >
              <div className="font-bold text-sm">{dayInitial}</div>
              <div className="text-2xl">{isCorrect ? '✅' : '❌'}</div>
            </button>
          );
        })}
      </div>
    </div>
  );
}