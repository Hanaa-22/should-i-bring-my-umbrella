import { TrainingDay } from '@/lib/types';
import { useEffect, useState } from 'react';

interface DaySelectorProps {
  days: TrainingDay[];
  currentDay: number;
  weights: [number, number, number];
  bias: number;
  onDaySelect: (dayIndex: number) => void;
}

export default function DaySelector({ days, currentDay, weights, bias, onDaySelect }: DaySelectorProps) {
  const [results, setResults] = useState<boolean[]>([]);

  useEffect(() => {
    console.log('DaySelector L1 recalculating...');
    const newResults = days.map(day => {
      const result = day.inputs[0] * weights[0] + 
                    day.inputs[1] * weights[1] + 
                    day.inputs[2] * weights[2] + 
                    bias;
      const prediction = result > 0 ? 'RAIN' : 'SUNNY';
      return prediction === day.expected;
    });
    console.log('DaySelector L1 results:', newResults);
    setResults(newResults);
  }, [days, weights, bias]);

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
              key={`${index}-${weights.join(',')}-${bias}`}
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